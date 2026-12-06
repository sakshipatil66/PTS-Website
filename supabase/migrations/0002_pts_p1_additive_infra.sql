-- ============================================================================
-- Pawar Technology Services (PTS) — Phase 3 / P1 Additive Infrastructure SQL
-- REVIEW-ONLY ARTIFACT: Do not auto-execute against production without review.
-- Preserves all 17 existing normalized tables and their constraints/RLS rules.
-- Adds ONLY the two approved infrastructure tables:
--   1. public.upload_records
--   2. public.rate_limit_buckets
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.upload_records (
  stored_name TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('resume', 'salary_slip')),
  original_file_name TEXT NOT NULL,
  mime_type TEXT NOT NULL DEFAULT '',
  object_key TEXT NOT NULL,
  size_bytes INTEGER NOT NULL CHECK (size_bytes > 0 AND size_bytes <= 5242880),
  storage_provider TEXT NOT NULL CHECK (storage_provider IN ('r2', 'local')),
  status TEXT NOT NULL CHECK (status IN ('pending', 'verified')),
  created_at TIMESTAMPTZ NOT NULL,
  verified_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_upload_records_status_created
  ON public.upload_records (status, created_at DESC);

CREATE TABLE IF NOT EXISTS public.rate_limit_buckets (
  bucket_key TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 1,
  reset_at BIGINT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_rate_limit_buckets_reset_at
  ON public.rate_limit_buckets (reset_at);

ALTER TABLE public.upload_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rate_limit_buckets ENABLE ROW LEVEL SECURITY;
