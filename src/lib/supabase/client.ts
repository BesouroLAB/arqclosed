import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "https://gebzftenhvwzvgizdzde.supabase.co"
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || "dummy-key"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
