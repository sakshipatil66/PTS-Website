-- ============================================================================
-- Pawar Technology Services (PTS) — Historical v1 Schema Draft (Superseded)
--
-- IMPORTANT:
-- Live Supabase already runs the 17-table normalized PTS schema:
--   admin_auth, clients, projects, project_milestones, project_documents,
--   project_timeline_entries, tickets, ticket_messages, leads, lead_comm_logs,
--   lead_ai_analyses, appointments, newsletter_subscribers, blog_comments,
--   client_notifications, audit_logs, revoked_tokens
--
-- DO NOT run this historical v1 file against the live normalized database.
-- Apply ONLY the additive P1 infrastructure SQL (public.upload_records and
-- public.rate_limit_buckets) manually in Supabase SQL Editor after review.
-- ============================================================================

-- 1. Leads & Inbound Enquiries (CRM)
CREATE TABLE IF NOT EXISTS public.leads (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (
    type IN (
      'contact',
      'demo',
      'booking',
      'appointment',
      'solution_finder',
      'roi_calculator',
      'product_configurator',
      'readiness_assessment',
      'career'
    )
  ),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  company TEXT NOT NULL DEFAULT '',
  service TEXT NOT NULL DEFAULT '',
  budget_range TEXT NOT NULL DEFAULT '',
  preferred_date TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT 'website',
  meta JSONB,
  received_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (
    status IN ('new', 'contacted', 'qualified', 'proposal', 'won', 'lost', 'archived')
  ),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  assignee TEXT NOT NULL DEFAULT '',
  follow_up_date TEXT NOT NULL DEFAULT '',
  internal_notes TEXT NOT NULL DEFAULT '',
  comm_log JSONB NOT NULL DEFAULT '[]'::jsonb,
  ai_analysis JSONB,
  updated_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_leads_received_at ON public.leads (received_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status_type ON public.leads (status, type);

-- 2. Consultation Appointments (with atomic slot & same-day email uniqueness)
CREATE TABLE IF NOT EXISTS public.appointments (
  id TEXT PRIMARY KEY,
  booking_ref TEXT NOT NULL UNIQUE,
  date TEXT NOT NULL,
  time_slot TEXT NOT NULL,
  timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata',
  visitor_timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata',
  consultation_type TEXT NOT NULL CHECK (consultation_type IN ('video', 'in_person', 'phone')),
  service TEXT NOT NULL,
  department TEXT NOT NULL DEFAULT 'General Inquiry',
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  company TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (
    status IN ('pending', 'confirmed', 'completed', 'cancelled', 'rescheduled')
  ),
  assignee TEXT NOT NULL DEFAULT '',
  meeting_notes TEXT NOT NULL DEFAULT '',
  lead_id TEXT REFERENCES public.leads(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_appointments_active_slot
  ON public.appointments (date, time_slot)
  WHERE status <> 'cancelled';

CREATE UNIQUE INDEX IF NOT EXISTS idx_appointments_active_email
  ON public.appointments (date, lower(email))
  WHERE status <> 'cancelled';

CREATE INDEX IF NOT EXISTS idx_appointments_date_created
  ON public.appointments (date DESC, created_at DESC);

-- 3. Newsletter Subscribers
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'footer',
  subscribed_at TIMESTAMPTZ NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_newsletter_email_lower
  ON public.newsletter_subscribers (lower(email));

-- 4. Blog Article Comments
CREATE TABLE IF NOT EXISTS public.blog_comments (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  comment TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_blog_comments_slug_created
  ON public.blog_comments (slug, created_at DESC);

-- 5. Admin Credentials (Single-row workspace bootstrap fallback when ADMIN_PASSCODE unset)
CREATE TABLE IF NOT EXISTS public.admin_credentials (
  id TEXT PRIMARY KEY CHECK (id = 'pts-admin'),
  admin_salt TEXT NOT NULL,
  admin_hash TEXT NOT NULL,
  admin_claimed_at TIMESTAMPTZ NOT NULL
);

-- 6. Client Portal Accounts
CREATE TABLE IF NOT EXISTS public.client_accounts (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  passcode_salt TEXT NOT NULL,
  passcode_hash TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_client_accounts_email_lower
  ON public.client_accounts (lower(email));

-- 7. Client Portal Projects
CREATE TABLE IF NOT EXISTS public.client_projects (
  id TEXT PRIMARY KEY,
  client_id TEXT NOT NULL REFERENCES public.client_accounts(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  service_category TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'onboarding' CHECK (
    status IN ('onboarding', 'in_progress', 'review', 'completed')
  ),
  progress INTEGER NOT NULL DEFAULT 15 CHECK (progress >= 0 AND progress <= 100),
  lead_name TEXT NOT NULL DEFAULT 'Rahul Pawar',
  start_date TEXT NOT NULL DEFAULT '',
  target_date TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  milestones JSONB NOT NULL DEFAULT '[]'::jsonb,
  documents JSONB NOT NULL DEFAULT '[]'::jsonb,
  timeline JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_client_projects_client_id
  ON public.client_projects (client_id, updated_at DESC);

-- 8. Client Portal Support Tickets
CREATE TABLE IF NOT EXISTS public.client_tickets (
  id TEXT PRIMARY KEY,
  client_id TEXT NOT NULL REFERENCES public.client_accounts(id) ON DELETE CASCADE,
  project_id TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL,
  priority TEXT NOT NULL DEFAULT 'normal' CHECK (priority IN ('normal', 'high', 'urgent')),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved')),
  created_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL,
  messages JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_client_tickets_client_updated
  ON public.client_tickets (client_id, updated_at DESC);

-- 9. Client Portal Notifications
CREATE TABLE IF NOT EXISTS public.client_notifications (
  id TEXT PRIMARY KEY,
  client_id TEXT NOT NULL REFERENCES public.client_accounts(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  detail TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_client_notifications_client_created
  ON public.client_notifications (client_id, created_at DESC);

-- 10. Security Audit Trail
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id TEXT PRIMARY KEY,
  timestamp TIMESTAMPTZ NOT NULL,
  actor_role TEXT NOT NULL CHECK (actor_role IN ('public', 'admin', 'client')),
  actor_label TEXT NOT NULL,
  action TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id TEXT NOT NULL,
  detail TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_timestamp
  ON public.audit_logs (timestamp DESC);

-- 11. Shared Serverless Session Revocation Registry
CREATE TABLE IF NOT EXISTS public.revoked_tokens (
  jti TEXT PRIMARY KEY,
  exp BIGINT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_revoked_tokens_exp
  ON public.revoked_tokens (exp);

-- 12. Resume & Career Upload Verification Registry (R2 / Storage Metadata)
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

-- 13. Database-Backed Rate Limiting Buckets (Serverless Safe, No Redis Required)
CREATE TABLE IF NOT EXISTS public.rate_limit_buckets (
  bucket_key TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 1,
  reset_at BIGINT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_rate_limit_buckets_reset_at
  ON public.rate_limit_buckets (reset_at);

-- ============================================================================
-- Enable Row Level Security (RLS) on all tables.
-- Express backend connects directly via pooled PostgreSQL role (DATABASE_URL).
-- No public/anon PostgREST policies are added, blocking unauthenticated Supabase REST reads.
-- ============================================================================
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.revoked_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.upload_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rate_limit_buckets ENABLE ROW LEVEL SECURITY;
