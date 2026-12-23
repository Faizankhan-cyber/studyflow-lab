-- StudyFlow Lab — Email Delivery Logs & Campaign Attribution (Tasks 07, 08, 09)

-- 1. Idempotent email delivery & retry log (never publicly readable)
create table if not exists public.email_delivery_logs (
  id uuid primary key default gen_random_uuid(),
  event_key text unique not null,
  email_type text not null
    check (email_type in ('purchase_ops', 'refund_alert', 'support_alert', 'weekly_report', 'marketing_challenge', 'marketing_newsletter')),
  recipient_email text not null,
  subject text not null,
  status text not null default 'queued'
    check (status in ('queued', 'sent', 'failed', 'skipped_unsubscribed', 'dry_run')),
  attempt_count integer not null default 0,
  last_error text,
  provider_message_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_email_delivery_logs_updated_at
  before update on public.email_delivery_logs
  for each row execute function public.set_updated_at();

-- 2. Marketing campaigns & UTM attribution records
create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  channel text not null check (channel in ('instagram', 'pinterest', 'youtube', 'email', 'blog', 'other')),
  utm_source text,
  utm_medium text,
  utm_campaign text,
  status text not null default 'draft' check (status in ('draft', 'active', 'paused', 'completed')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_campaigns_updated_at
  before update on public.campaigns
  for each row execute function public.set_updated_at();

create index if not exists email_delivery_logs_status_idx on public.email_delivery_logs(status);
create index if not exists campaigns_channel_idx on public.campaigns(channel);

-- Enable RLS (default-deny; admin-only reads/writes)
alter table public.email_delivery_logs enable row level security;
alter table public.campaigns enable row level security;

create policy "email_delivery_logs_admin_all"
  on public.email_delivery_logs for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "campaigns_admin_all"
  on public.campaigns for all
  using (public.is_admin())
  with check (public.is_admin());
