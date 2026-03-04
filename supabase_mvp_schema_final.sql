-- ==========================================
-- SUPER MVP SCHEMA - ARQCLOSE (VERSATILE)
-- ==========================================

-- 1. Office Settings (Configurações Gerais do Arquiteto)
CREATE TABLE public.office_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    office_name TEXT,
    architect_name TEXT,
    default_presentation_style TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id)
);

-- 2. Clients (CRM Simples)
CREATE TABLE public.clients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Proposals (As Propostas Vivas Padrão MVP)
CREATE TABLE public.proposals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    client_id UUID REFERENCES public.clients(id) ON DELETE SET NULL,
    client_name TEXT NOT NULL,
    project_type TEXT NOT NULL,
    location TEXT,
    area_sqm INTEGER,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'viewed', 'accepted', 'rejected', 'expired')),
    total_value NUMERIC(15,2) DEFAULT 0,
    cover_image TEXT,
    
    -- O 'content' guarda todo o payload dinâmico (manifesto, fases, condições comerciais) gerado pela IA/editado pelo usuário
    content JSONB NOT NULL DEFAULT '{}'::jsonb,
    images JSONB NOT NULL DEFAULT '[]'::jsonb,
    
    view_count INTEGER DEFAULT 0,
    expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Proposal Views (Tracking Simplificado)
CREATE TABLE public.proposal_views (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    proposal_id UUID NOT NULL REFERENCES public.proposals(id) ON DELETE CASCADE,
    viewed_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    ip_address TEXT,
    user_agent TEXT
);

-- ==========================================
-- SECURITY (Row Level Security - RLS)
-- ==========================================

ALTER TABLE public.office_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.proposal_views ENABLE ROW LEVEL SECURITY;

-- Office Settings Policies
CREATE POLICY "Users can view own office settings" ON public.office_settings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own office settings" ON public.office_settings FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own office settings" ON public.office_settings FOR UPDATE USING (auth.uid() = user_id);

-- Clients Policies
CREATE POLICY "Users can view own clients" ON public.clients FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own clients" ON public.clients FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own clients" ON public.clients FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own clients" ON public.clients FOR DELETE USING (auth.uid() = user_id);

-- Proposals Policies
CREATE POLICY "Users can view own proposals" ON public.proposals FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own proposals" ON public.proposals FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own proposals" ON public.proposals FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own proposals" ON public.proposals FOR DELETE USING (auth.uid() = user_id);

-- Allow PUBLIC to VIEW a proposal (for the client link)
CREATE POLICY "Public can view proposals" ON public.proposals FOR SELECT USING (true);
-- Allow PUBLIC to UPDATE a proposal (ONLY for tracking/analytics updates like view count or status change to accepted/viewed)
CREATE POLICY "Public can update proposal statuses/views" ON public.proposals FOR UPDATE USING (true);

-- Proposal Views Policies
CREATE POLICY "Users can view views for their proposals" ON public.proposal_views FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.proposals WHERE proposals.id = proposal_views.proposal_id AND proposals.user_id = auth.uid())
);
CREATE POLICY "Public can insert views" ON public.proposal_views FOR INSERT WITH CHECK (true);
