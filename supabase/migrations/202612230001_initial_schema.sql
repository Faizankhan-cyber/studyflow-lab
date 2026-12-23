-- StudyFlow Lab — Initial Database Schema Migration (Task 04)
-- Aligned with StudyFlow_Lab_Full_Plan.md Section 8.3

create extension if not exists pgcrypto;

-- Shared updated_at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Customer profiles (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  country text,
  created_at timestamptz not null default now()
);

-- 2. Authorised administrators (server-side & RLS source of truth)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  role text not null default 'admin' check (role in ('admin', 'owner')),
  created_at timestamptz not null default now()
);

-- 3. Product catalogue
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  product_code text unique not null,
  slug text unique not null,
  name text not null,
  description text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  gumroad_permalink text unique,
  price_minor integer not null check (price_minor >= 0),
  currency text not null default 'INR',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- 4. Product files metadata
create table if not exists public.product_files (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  file_name text not null,
  format text not null,
  storage_key text,
  version_number text not null default '1.0',
  created_at timestamptz not null default now()
);

-- 5. Product release history
create table if not exists public.product_versions (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  version_name text not null,
  version_number text not null,
  release_notes text,
  created_at timestamptz not null default now(),
  unique(product_id, version_number)
);

-- 6. Authoritative purchase records (Gumroad-backed)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete set null,
  product_id uuid not null references public.products(id) on delete restrict,
  gumroad_sale_id text unique not null,
  buyer_email text,
  payment_status text not null default 'paid'
    check (payment_status in ('paid', 'refunded', 'disputed', 'pending')),
  amount_minor integer not null check (amount_minor >= 0),
  currency text not null,
  purchased_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

-- 7. Payment / refund / dispute event history
create table if not exists public.order_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id) on delete cascade,
  event_type text not null,
  event_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- 8. Idempotent webhook processing log (NEVER publicly readable)
create table if not exists public.webhook_events (
  id uuid primary key default gen_random_uuid(),
  source text not null,
  event_key text not null,
  processing_status text not null default 'received'
    check (processing_status in ('received', 'verified', 'processed', 'duplicate', 'unverified', 'failed')),
  payload jsonb not null default '{}'::jsonb,
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  unique(source, event_key)
);

-- 9. Download activity (reserved if StudyFlow later hosts files directly)
create table if not exists public.download_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id) on delete cascade,
  downloaded_at timestamptz not null default now()
);

-- 10. Customer reviews
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete set null,
  product_id uuid not null references public.products(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  review text,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

-- 11. Consent-based marketing email subscriptions (separate from orders)
create table if not exists public.email_subscriptions (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text,
  consented_at timestamptz not null,
  unsubscribed_at timestamptz,
  created_at timestamptz not null default now()
);

create unique index if not exists email_subscriptions_email_lower_idx
  on public.email_subscriptions (lower(email));

-- 12. Customer support tickets
create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete set null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'open'
    check (status in ('open', 'in_progress', 'resolved', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_support_tickets_updated_at
  before update on public.support_tickets
  for each row execute function public.set_updated_at();

-- Performance indexes
create index if not exists orders_product_idx on public.orders(product_id);
create index if not exists orders_purchased_idx on public.orders(purchased_at);
create index if not exists orders_email_idx on public.orders(buyer_email);
create index if not exists orders_profile_idx on public.orders(profile_id);
create index if not exists order_events_order_idx on public.order_events(order_id);
create index if not exists webhook_status_idx on public.webhook_events(processing_status);
create index if not exists support_tickets_status_idx on public.support_tickets(status);
