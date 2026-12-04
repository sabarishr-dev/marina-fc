-- Migration: Create admins table
-- Target: Supabase PostgreSQL
CREATE TABLE IF NOT EXISTS public.admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL CHECK (email = lower(email)),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;

-- Seed default admin
INSERT INTO public.admins (email)
VALUES 
  ('admin@marinafootballclub.com'),
  ('praveendbcs@gmail.com'),
  ('praveeendbcs@gmail.com')
ON CONFLICT (email) DO NOTHING;
