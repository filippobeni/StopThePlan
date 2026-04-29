-- ============================================================
-- StopThePlan — Supabase Schema
-- Run this in the Supabase SQL Editor (Settings > SQL Editor)
-- ============================================================

-- Submissions
create table if not exists submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  email text not null,
  first_name text,
  last_name text,
  address text,
  council_name text,
  application_ref text,
  application_url text,
  concerns text[],
  concern_details jsonb,
  additional_notes text,
  application_pdf_path text,
  local_plan_pdf_path text,
  generated_letter_pdf_path text,
  generated_letter_docx_path text,
  generated_letter_txt_path text,
  stripe_session_id text,
  stripe_payment_status text,
  is_free_user boolean default false,
  user_number integer,
  status text default 'pending',
  letter_ready_at timestamptz,
  letter_sent_at timestamptz,
  follow_up_sent_at timestamptz,
  review_requested boolean default false
);

-- Reviews
create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  submission_id uuid references submissions(id),
  rating integer check (rating between 1 and 5),
  review_text text,
  first_name text,
  council_name text,
  stage text,
  approved boolean default true
);

-- Error logs
create table if not exists error_logs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  submission_id uuid,
  stage text,
  error_message text,
  stack_trace text,
  resolved boolean default false
);

-- Councils
create table if not exists councils (
  id serial primary key,
  name text not null,
  region text,
  planning_portal_url text,
  local_plan_url text,
  submission_email text,
  submission_portal_url text
);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table submissions enable row level security;
alter table reviews enable row level security;

-- Submissions: only service role can read/write
create policy "Service role only" on submissions
  for all using (auth.role() = 'service_role');

-- Reviews: public can read approved reviews; service role can do all
create policy "Public can read approved reviews" on reviews
  for select using (approved = true);

create policy "Service role full access to reviews" on reviews
  for all using (auth.role() = 'service_role');

-- ============================================================
-- Indexes
-- ============================================================

create index if not exists idx_submissions_status on submissions(status);
create index if not exists idx_submissions_letter_ready_at on submissions(letter_ready_at);
create index if not exists idx_submissions_letter_sent_at on submissions(letter_sent_at);
create index if not exists idx_submissions_email on submissions(email);
create index if not exists idx_reviews_approved on reviews(approved);

-- ============================================================
-- Storage Buckets (run separately or via Supabase dashboard)
-- ============================================================
-- insert into storage.buckets (id, name, public)
--   values ('uploads', 'uploads', false)
--   on conflict do nothing;
-- insert into storage.buckets (id, name, public)
--   values ('letters', 'letters', false)
--   on conflict do nothing;
