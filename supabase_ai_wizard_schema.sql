-- ArqClose AI Wizard Database Schema

-- Enable UUID extension if not already enabled
create extension if not exists "uuid-ossp";

-- 1. Table: office_settings
DROP TABLE IF EXISTS public.office_settings CASCADE;

-- Stores architect's default configuration for the AI Wizard context
CREATE TABLE public.office_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    office_name TEXT,
    architect_name TEXT,
    cau_number TEXT,
    office_address TEXT,
    logo_url TEXT,
    default_presentation_style TEXT DEFAULT 'Moderno Minimalista',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_user_settings UNIQUE (user_id)
);

-- RLS Policies for office_settings
ALTER TABLE public.office_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own office settings"
    ON public.office_settings FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own office settings"
    ON public.office_settings FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own office settings"
    ON public.office_settings FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own office settings"
    ON public.office_settings FOR DELETE
    USING (auth.uid() = user_id);


-- 2. Table: proposals
DROP TABLE IF EXISTS public.proposals CASCADE;

-- Stores the generated proposals from the AI Wizard
CREATE TABLE public.proposals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    client_name TEXT NOT NULL,
    project_type TEXT NOT NULL,
    location TEXT,
    area_sqm NUMERIC,
    status TEXT NOT NULL DEFAULT 'draft', -- draft, sent, approved, rejected
    content JSONB NOT NULL DEFAULT '{}'::jsonb, -- dynamic structure from Llama 3.1
    images TEXT[] DEFAULT '{}',
    total_value NUMERIC(12,2) DEFAULT 0.00,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Add database triggers to auto-update 'updated_at' column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_office_settings_updated_at
BEFORE UPDATE ON public.office_settings
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_proposals_updated_at
BEFORE UPDATE ON public.proposals
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- RLS Policies for proposals
ALTER TABLE public.proposals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own proposals"
    ON public.proposals FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own proposals"
    ON public.proposals FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own proposals"
    ON public.proposals FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own proposals"
    ON public.proposals FOR DELETE
    USING (auth.uid() = user_id);
