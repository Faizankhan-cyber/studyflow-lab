-- StudyFlow Lab — Row Level Security (RLS) Policies (Task 04)
-- Principle: Default-deny on all tables; least-privilege explicit grants.
-- Note: Server-side webhook & reconciliation writes use the service-role client
-- strictly inside server-only routes (never exposed to the browser).

-- Helper function: checks whether the current authenticated user is an admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

-- Enable RLS on ALL public tables
alter table public.profiles enable row level security;
alter table public.admin_users enable row level security;
alter table public.products enable row level security;
alter table public.product_files enable row level security;
alter table public.product_versions enable row level security;
alter table public.orders enable row level security;
alter table public.order_events enable row level security;
alter table public.webhook_events enable row level security;
alter table public.download_events enable row level security;
alter table public.reviews enable row level security;
alter table public.email_subscriptions enable row level security;
alter table public.support_tickets enable row level security;

-- ============================================================================
-- 1. profiles: customers read/update only their own row; admins read all
-- ============================================================================
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ============================================================================
-- 2. admin_users: readable only by the admin themselves or other admins
-- ============================================================================
create policy "admin_users_select_self_or_admin"
  on public.admin_users for select
  using (auth.uid() = user_id or public.is_admin());

-- ============================================================================
-- 3. products: public reads ONLY published products; admins manage all
-- ============================================================================
create policy "products_select_published_public"
  on public.products for select
  using (status = 'published' or public.is_admin());

create policy "products_admin_insert"
  on public.products for insert
  with check (public.is_admin());

create policy "products_admin_update"
  on public.products for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "products_admin_delete"
  on public.products for delete
  using (public.is_admin());

-- ============================================================================
-- 4. product_files & 5. product_versions: admin-managed; versions visible for published products
-- ============================================================================
create policy "product_files_admin_all"
  on public.product_files for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "product_versions_select_published_or_admin"
  on public.product_versions for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.products p
      where p.id = product_versions.product_id
        and p.status = 'published'
    )
  );

create policy "product_versions_admin_write"
  on public.product_versions for all
  using (public.is_admin())
  with check (public.is_admin());

-- ============================================================================
-- 6. orders: customers read ONLY their own orders (by profile_id, never unverified email)
-- ============================================================================
create policy "orders_select_own_or_admin"
  on public.orders for select
  using (
    (auth.uid() is not null and profile_id = auth.uid())
    or public.is_admin()
  );

-- ============================================================================
-- 7. order_events, 8. webhook_events, 9. download_events: admin/server-only
-- NEVER publicly readable.
-- ============================================================================
create policy "order_events_admin_select"
  on public.order_events for select
  using (public.is_admin());

create policy "webhook_events_admin_select"
  on public.webhook_events for select
  using (public.is_admin());

create policy "download_events_admin_select"
  on public.download_events for select
  using (public.is_admin());

-- ============================================================================
-- 10. reviews: public reads published reviews; customers manage their own
-- ============================================================================
create policy "reviews_select_published_or_own_or_admin"
  on public.reviews for select
  using (is_published = true or profile_id = auth.uid() or public.is_admin());

create policy "reviews_insert_own"
  on public.reviews for insert
  with check (auth.uid() is not null and profile_id = auth.uid());

create policy "reviews_update_own_or_admin"
  on public.reviews for update
  using (profile_id = auth.uid() or public.is_admin())
  with check (profile_id = auth.uid() or public.is_admin());

-- ============================================================================
-- 11. email_subscriptions: admin-only read; writes go through validated server routes
-- ============================================================================
create policy "email_subscriptions_admin_all"
  on public.email_subscriptions for all
  using (public.is_admin())
  with check (public.is_admin());

-- ============================================================================
-- 12. support_tickets: customers read their own; admins manage all
-- ============================================================================
create policy "support_tickets_select_own_or_admin"
  on public.support_tickets for select
  using (
    (auth.uid() is not null and profile_id = auth.uid())
    or public.is_admin()
  );

create policy "support_tickets_admin_update"
  on public.support_tickets for update
  using (public.is_admin())
  with check (public.is_admin());
