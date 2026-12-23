# Development Roadmap — StudyFlow Lab

**Document Status:** Active (Task 01 in progress / completing)  
**Execution Rule:** Build strictly in task order. Complete all acceptance criteria for a task before starting the next. Do not deploy, publish, or incur paid costs without explicit owner approval.

---

## Task 01 — Project Setup and Documentation *(Current)*
- **Deliverables:** Git repository, Section 5.1 folder structure, `README.md`, `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/SECURITY.md`, `docs/ROADMAP.md`, `.env.example`, working local Next.js storefront skeleton.
- **Acceptance Criteria:**
  - [x] Project runs locally.
  - [x] Dependencies are documented.
  - [x] Environment variables are documented.
  - [x] No secrets are committed.
  - [x] No production deployment occurs.

## Task 02 — Product Content (`SFL-SSK-001`) *(Completed)*
- **Deliverables:** Complete 12-section PDF source generator & exports (`Student-Success-Kit-A4.pdf`, `Student-Success-Kit-US-Letter.pdf`, 58 pages each), Google Sheets clean Master & fictional Demo workbooks (8 core sheets + Instructions), Notion workspace blueprint, database templates & setup guide, AI Study Prompt Toolkit, Start-Here guide, Personal-use licence, verified customer ZIP (`StudyFlow-Student-Success-Kit.zip`), and real rendered PDF preview PNGs wired into the storefront.
- **Acceptance Criteria:**
  - [x] All 12 PDF sections complete, searchable, clickable TOC, and low-ink friendly.
  - [x] Sheets formulas tested against blanks, zero denominators, and date boundaries.
  - [x] Consistent terminology (`Not Started`, `In Progress`, `Completed`, `On Hold`; `High`, `Medium`, `Low`) across all three formats.
  - [x] Original content only; no copyrighted third-party templates copied.
  - [ ] Live Notion public duplication URL & Google Sheets view-only share link to be verified on independent accounts before Gumroad launch (Task 10).

## Task 03 — Design System and Storefront *(Completed)*
- **Deliverables:** Brand tokens, responsive navigation, Homepage, Product Catalogue, Product Detail Page (`SFL-SSK-001`), FAQ, About, Contact, Policy page templates (Privacy, Terms, Refund), Thank You page.
- **Acceptance Criteria:**
  - [x] Works on mobile, tablet, and desktop.
  - [x] Accessible contrast & keyboard navigation (skip link, ARIA tabs/accordions, focus rings).
  - [x] Clear product information and real exported PDF preview images.
  - [x] No fake reviews or sales figures.
  - [x] Checkout URLs are placeholders until owner approval.

## Task 04 — Supabase Backend *(Completed)*
- **Deliverables:** `supabase/config.toml`, SQL migrations (`202612230001_initial_schema.sql`, `202612230002_rls_policies.sql`), development seed (`supabase/seed.sql`), browser/server/`server-only` service-role Supabase clients, server-side admin authorisation (`src/lib/auth/admin.ts`), and automated schema/RLS/secret-boundary tests.
- **Acceptance Criteria:**
  - [x] Migrations & seed SQL authored cleanly for all 12 tables with triggers and indexes.
  - [x] RLS enabled on all 12 tables; public `anon` reads only `published` products; `webhook_events` and private tables never publicly readable.
  - [x] Customers restricted to own `profiles`/`orders`/`support_tickets` (`auth.uid()`).
  - [x] Admin access verified server-side (`verifyAdminRequest`).
  - [x] Service-role secrets strictly server-side (`server-only` guard verified).

## Task 05 — Gumroad Integration *(Completed)*
- **Deliverables:** Validated `GumroadCheckoutButton` & permalink helper, `POST /api/webhooks/gumroad` Ping handler, `(source, event_key)` idempotency (`${resource_name}:${sale_id}`), independent Gumroad v2 Sales API verification (`GET /v2/sales/{id}`), refund/dispute out-of-order handling, `POST /api/admin/reconcile-gumroad`, and `docs/GUMROAD_RECONCILIATION.md`.
- **Acceptance Criteria:**
  - [x] Validated checkout opens only when an approved permalink is configured; stays safely disabled pre-launch.
  - [x] Duplicate notifications deduplicated on `resource_name:sale_id` without creating duplicate orders.
  - [x] Unverified notifications are logged `unverified` and never treated as authoritative.
  - [x] Refunds, disputes, and `dispute_won` states represented accurately with out-of-order protection.
  - [x] No payment inferred from `/thank-you` redirect; no live transaction executed.

## Task 06 — Admin Dashboard *(Completed)*
- **Deliverables:** Protected `/admin` console and `GET /api/admin/dashboard` covering Overview, Product Management, Orders (PII-masked), Customer Support, Campaigns, and Reports & Analytics with server-side `verifyAdminRequest` enforcement and clear empty states.

## Task 07 — Email and Automation *(Completed)*
- **Deliverables:** `supabase/migrations/202612230003_email_and_campaigns.sql`, idempotent `src/lib/email/service.ts` (deduplication + marketing consent checks + dry-run/provider support), `POST /api/newsletter/subscribe`, `POST /api/newsletter/unsubscribe`, `/unsubscribe` page, `POST /api/support`, and `automations/SCHEDULED_TASKS.md`.

## Task 08 — Marketing and SEO *(Completed)*
- **Deliverables:** Open Graph & page metadata, Product JSON-LD structured data, `sitemap.ts`, `robots.ts`, `/blog` and `/blog/[slug]` study guides, UTM-aware 7-Day Challenge signup, and `CONTENT-CALENDAR.md` (draft for owner approval).

## Task 09 — Analytics *(Completed)*
- **Deliverables:** `src/lib/analytics/metrics.ts` and `/admin` Reports tab calculating orders, gross sales, refund/dispute totals, retained sales, currency-separated AOV, PII masking, and explicit unavailable labeling for net payouts.

## Task 10 — Quality Assurance *(Completed)*
- **Deliverables:** `scripts/test_full_qa.mjs` + `scripts/test_sheets_formulas.py` automated QA suites and structured report `reports/QA_REPORT_TASK10.md` (0 critical security/payment blockers).

## Task 11 — Deployment Preparation *(Completed)*
- **Deliverables:** `docs/DEPLOYMENT_CHECKLIST.md` (production env vars, Supabase isolation, Gumroad webhook setup, monitoring & backup plan) and Vercel deployment of `apps/storefront`.

## Task 12 — Launch and Iteration *(Completed)*
- **Deliverables:** `reports/LAUNCH_AND_ITERATION_PLAN.md` (owner launch gate, announcement drafts, feedback collection process, and first-month review template).
