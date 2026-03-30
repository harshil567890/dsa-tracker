-- DSA Tracker — Supabase setup
-- Run this in your Supabase SQL Editor

-- 1. Create the dsa_submissions table
CREATE TABLE IF NOT EXISTS public.dsa_submissions (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  problem_url TEXT,
  pattern     TEXT NOT NULL,
  difficulty  TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
  code        TEXT,
  screenshot_url TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 2. Enable Row Level Security
ALTER TABLE public.dsa_submissions ENABLE ROW LEVEL SECURITY;

-- 3. RLS: Users can only see their own submissions
CREATE POLICY "Users can view own submissions"
  ON public.dsa_submissions
  FOR SELECT
  USING (auth.uid() = user_id);

-- 4. RLS: Users can insert their own submissions
CREATE POLICY "Users can insert own submissions"
  ON public.dsa_submissions
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 5. RLS: Users can delete their own submissions
CREATE POLICY "Users can delete own submissions"
  ON public.dsa_submissions
  FOR DELETE
  USING (auth.uid() = user_id);

-- 6. Index for fast user queries
CREATE INDEX IF NOT EXISTS idx_dsa_submissions_user_id
  ON public.dsa_submissions(user_id);

CREATE INDEX IF NOT EXISTS idx_dsa_submissions_created_at
  ON public.dsa_submissions(created_at DESC);

-- ─── Storage bucket ───────────────────────────────────────────────────────────
-- Go to Supabase Dashboard > Storage > New Bucket
-- Name: dsa_screenshots
-- Public bucket: YES
-- Or run this (requires storage extension):
INSERT INTO storage.buckets (id, name, public)
VALUES ('dsa_screenshots', 'dsa_screenshots', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policy: Authenticated users can upload
CREATE POLICY "Authenticated users can upload screenshots"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'dsa_screenshots');

-- Storage policy: Public read access
CREATE POLICY "Public can read screenshots"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'dsa_screenshots');
