# Database Design — StudyFlow Lab

**Document Status:** Draft v1.0 (Task 01)  
**Engine:** PostgreSQL (via Supabase)  
**Migration Implementation:** Scheduled for Task 04 (`supabase/migrations/`)

---

## 1. Core Tables Overview

| Table | Purpose | Public Access (RLS) |
| --- | --- | --- |
| `public.profiles` | Optional customer account details linked to `auth.users` | Owner-only (`auth.uid() = id`) |
| `public.products` | Product catalogue, pricing (in minor units), and Gumroad permalink | Read-only for `status = 'published'` |
| `public.product_files` | File metadata and version tracking per product | Admin-only (v1 delivery is via Gumroad) |
| `public.product_versions` | Product release history and release notes | Admin / published metadata as defined in Task 04 |
| `public.orders` | Authoritative purchase records keyed by `gumroad_sale_id` | Owner-only (`profile_id = auth.uid()`) |
| `public.order_events` | Immutable payment, refund, and dispute event history | Server-side / Admin-only |
| `public.webhook_events` | Idempotency log for incoming Gumroad/external notifications | Server-side / Admin-only (NEVER public) |
| `public.download_events` | Download tracking if StudyFlow later hosts files directly | Server-side / Admin-only |
| `public.reviews` | Verified customer feedback (rating 1–5) | Controlled read/write policies in Task 04 |
| `public.email_subscriptions` | Marketing consent (`consented_at`) and opt-out (`unsubscribed_at`) | Server-side insert/update; never publicly readable |
| `public.support_tickets` | Customer support requests and resolution status | Owner-only / Admin-only |

---

## 2. Entity Relationships

- `auth.users (1) ── (0..1) public.profiles` (cascading delete)
- `public.profiles (1) ── (0..*) public.orders`
- `public.products (1) ── (0..*) public.orders`
- `public.products (1) ── (0..*) public.product_files`
- `public.products (1) ── (0..*) public.product_versions` (unique on `product_id, version_number`)
- `public.orders (1) ── (0..*) public.order_events`
- `public.orders (1) ── (0..*) public.download_events`
- `public.profiles (1) ── (0..*) public.reviews` and `public.products (1) ── (0..*) public.reviews`
- `public.webhook_events` enforces uniqueness on `(source, event_key)` to prevent duplicate processing.
- `public.email_subscriptions` is intentionally decoupled from `public.orders` so transactional buyers are never auto-subscribed to marketing without explicit consent.

---

## 3. Planned Initial Schema (Reference for Task 04)

> **Note:** Review column types, constraints, `updated_at` triggers, indexes, and RLS policies carefully before applying in Task 04.

```sql
create extension if not exists pgcrypto;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  country text,
  created_at timestamptz default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  status text not null default 'draft'
    check (status in ('draft','published','archived')),
  gumroad_permalink text unique,
  price_minor integer not null,
  currency text not null default 'INR',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.product_files (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id),
  file_name text not null,
  format text not null,
  storage_key text,
  version_number text not null default '1.0',
  created_at timestamptz default now()
);

create table public.product_versions (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id),
  version_name text not null,
  version_number text not null,
  release_notes text,
  created_at timestamptz default now(),
  unique(product_id, version_number)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id),
  product_id uuid not null references public.products(id),
  gumroad_sale_id text unique not null,
  buyer_email text,
  payment_status text not null default 'paid'
    check (payment_status in ('paid','refunded','disputed','pending')),
  amount_minor integer not null,
  currency text not null,
  purchased_at timestamptz,
  created_at timestamptz default now()
);

create table public.order_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id),
  event_type text not null,
  event_data jsonb,
  created_at timestamptz default now()
);

create table public.webhook_events (
  id uuid primary key default gen_random_uuid(),
  source text not null,
  event_key text not null,
  processing_status text not null default 'received',
  payload jsonb,
  received_at timestamptz default now(),
  processed_at timestamptz,
  unique(source, event_key)
);

create table public.download_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id),
  downloaded_at timestamptz default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id),
  product_id uuid references public.products(id),
  rating integer check (rating between 1 and 5),
  review text,
  created_at timestamptz default now()
);

create table public.email_subscriptions (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text,
  consented_at timestamptz,
  unsubscribed_at timestamptz,
  created_at timestamptz default now()
);

create table public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id),
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'open'
    check (status in ('open','in_progress','resolved','closed')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index orders_product_idx on public.orders(product_id);
create index orders_purchased_idx on public.orders(purchased_at);
create index orders_email_idx on public.orders(buyer_email);
create index webhook_status_idx on public.webhook_events(processing_status);
```

---

## 4. Data Integrity & Reporting Rules

- **Monetary amounts:** Always store prices and order totals in minor currency units (`price_minor`, `amount_minor` — e.g., paise for INR, cents for USD) alongside an explicit ISO `currency` code.
- **Gross vs. Net:** Analytics queries must distinguish gross sales from net payouts and exclude `refunded` / `disputed` orders from retained sales counts.
- **Test data:** Use strictly synthetic/test records in development environments.
