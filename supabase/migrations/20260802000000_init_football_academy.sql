-- Football Academy Database Migration
-- Target: Supabase PostgreSQL
-- Migration: 20260802000000_init_football_academy.sql

-- 1. Create Registration Status Enum / Type (idempotent)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'registration_status') THEN
    CREATE TYPE registration_status AS ENUM (
      'new',
      'contacted',
      'trial_scheduled',
      'registered',
      'rejected',
      'closed'
    );
  END IF;
END $$;

-- 2. Create Enquiry Status Enum / Type (idempotent)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'enquiry_status') THEN
    CREATE TYPE enquiry_status AS ENUM (
      'new',
      'in_progress',
      'responded',
      'closed'
    );
  END IF;
END $$;

-- 3. Create Registrations Table
CREATE TABLE IF NOT EXISTS public.registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_name TEXT NOT NULL,
  date_of_birth DATE NOT NULL,
  age INTEGER NOT NULL CHECK (age >= 4 AND age <= 30),
  gender TEXT NOT NULL,
  guardian_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  email TEXT NOT NULL,
  address TEXT NOT NULL,
  program TEXT NOT NULL,
  experience TEXT NOT NULL,
  preferred_location TEXT NOT NULL,
  preferred_time TEXT NOT NULL,
  medical_notes TEXT,
  source TEXT,
  message TEXT,
  status registration_status NOT NULL DEFAULT 'new',
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Create Enquiries Table
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status enquiry_status NOT NULL DEFAULT 'new',
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Performance Indexes
CREATE INDEX IF NOT EXISTS idx_registrations_status ON public.registrations(status);
CREATE INDEX IF NOT EXISTS idx_registrations_created_at ON public.registrations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_registrations_program ON public.registrations(program);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON public.enquiries(status);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON public.enquiries(created_at DESC);

-- 6. Automatically Update updated_at Timestamp Function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_registrations_updated_at
  BEFORE UPDATE ON public.registrations
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_enquiries_updated_at
  BEFORE UPDATE ON public.enquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- Enable RLS on both tables
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Registration Policies:
-- Anon (public) users can submit registrations
CREATE POLICY "Public users can submit registrations"
  ON public.registrations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Authenticated users can read registrations
CREATE POLICY "Authenticated users can view registrations"
  ON public.registrations
  FOR SELECT
  TO authenticated
  USING (auth.uid() IS NOT NULL);

-- Authenticated users can update registrations
CREATE POLICY "Authenticated users can update registrations"
  ON public.registrations
  FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- Authenticated users can delete registrations
CREATE POLICY "Authenticated users can delete registrations"
  ON public.registrations
  FOR DELETE
  TO authenticated
  USING (auth.uid() IS NOT NULL);

-- Enquiry Policies:
-- Anon (public) users can submit enquiries
CREATE POLICY "Public users can submit enquiries"
  ON public.enquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Authenticated users can read enquiries
CREATE POLICY "Authenticated users can view enquiries"
  ON public.enquiries
  FOR SELECT
  TO authenticated
  USING (auth.uid() IS NOT NULL);

-- Authenticated users can update enquiries
CREATE POLICY "Authenticated users can update enquiries"
  ON public.enquiries
  FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- Authenticated users can delete enquiries
CREATE POLICY "Authenticated users can delete enquiries"
  ON public.enquiries
  FOR DELETE
  TO authenticated
  USING (auth.uid() IS NOT NULL);
