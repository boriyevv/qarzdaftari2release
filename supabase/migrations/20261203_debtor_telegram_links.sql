-- Migration: Create debtor_telegram_links table for automatic debtor Telegram notifications
-- Run this in Supabase SQL Editor

CREATE TABLE IF NOT EXISTS public.debtor_telegram_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone TEXT NOT NULL UNIQUE,
  telegram_chat_id TEXT NOT NULL,
  telegram_username TEXT,
  full_name TEXT,
  notifications_enabled BOOLEAN NOT NULL DEFAULT true,
  linked_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_debtor_telegram_links_phone
  ON public.debtor_telegram_links (phone);

CREATE INDEX IF NOT EXISTS idx_debtor_telegram_links_chat_id
  ON public.debtor_telegram_links (telegram_chat_id);

-- Enable Row Level Security (service_role / admin client bypasses RLS)
ALTER TABLE public.debtor_telegram_links ENABLE ROW LEVEL SECURITY;

-- Optional: Allow authenticated users to check if a phone is linked (read-only status)
DROP POLICY IF EXISTS "Authenticated users can read debtor_telegram_links" ON public.debtor_telegram_links;
CREATE POLICY "Authenticated users can read debtor_telegram_links"
  ON public.debtor_telegram_links
  FOR SELECT
  TO authenticated
  USING (true);
