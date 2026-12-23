# Production Deployment, Monitoring & Backup Plan (Task 11)

## 1. Environment Isolation
- **Hosting:** Vercel (`apps/storefront` Root Directory, Next.js App Router, automatic HTTPS).
- **Database:** Provision a dedicated **production** Supabase project separate from local development. Apply migrations in order:
  1. `supabase/migrations/202612230001_initial_schema.sql`
  2. `supabase/migrations/202612230002_rls_policies.sql`
  3. `supabase/migrations/202612230003_email_and_campaigns.sql`

## 2. Required Production Environment Variables (Vercel Project Settings)
Configure via Vercel Dashboard (never commit to Git):
- `NEXT_PUBLIC_APP_URL` — Live HTTPS URL (e.g. `https://<project>.vercel.app` or custom domain)
- `NEXT_PUBLIC_SITE_NAME` — `StudyFlow Lab`
- `NEXT_PUBLIC_SUPABASE_URL` — Production Supabase URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Production Supabase anon key
- `SUPABASE_SERVICE_ROLE_KEY` — Server-only production service role key
- `NEXT_PUBLIC_GUMROAD_CHECKOUT_BASE_URL` — `https://gumroad.com/l`
- `GUMROAD_SELLER_ID` — Server-only Gumroad Seller ID
- `GUMROAD_ACCESS_TOKEN` — Server-only Gumroad OAuth token (`view_sales` scope)
- `EMAIL_PROVIDER_API_KEY` — Server-only Resend API key
- `EMAIL_FROM_ADDRESS` — Verified sender address
- `ADMIN_NOTIFICATION_EMAIL` — Owner alert email
- `ADMIN_ALLOWED_EMAILS` — Owner admin email allowlist (secondary to `public.admin_users`)

## 3. Gumroad Notification Endpoint Setup
1. Upload `StudyFlow-Student-Success-Kit.zip` to the approved Gumroad product draft.
2. In Gumroad **Settings → Advanced → Ping**, set URL to `https://<live-domain>/api/webhooks/gumroad`.
3. Subscribe to `sale`, `refund`, `dispute`, and `dispute_won` resource subscriptions.
4. Test with Gumroad's "Send test ping" before public announcement.

## 4. Production Monitoring & Backup Plan
- **Uptime & Logs:** Configure Vercel runtime logs + external HTTP uptime monitor (e.g. Better Stack / UptimeRobot) checking `/` and `/products/the-ultimate-student-success-kit` every 5 minutes.
- **Database Backups:** Enable Supabase automated daily backups and export periodic schema/table snapshots before major migrations.
- **Guardrail:** Never rely solely on scheduled AI agents for production monitoring.
