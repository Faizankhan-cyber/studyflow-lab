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

## Task 06 — Admin Dashboard
- **Deliverables:** Protected admin views for Overview, Product Management, Orders, Customer Support, Campaign Records, and Reports.
- **Acceptance Criteria:** Accessible only to authorised administrators; backed by real records; clear empty states; customer PII appropriately restricted.

## Task 07 — Email and Automation
- **Deliverables:** Operational purchase/refund/support notifications, weekly sales report workflow, consent-based marketing email workflow, unsubscribe handling, failure logs & safe retries.
- **Acceptance Criteria:** No duplicate messages for duplicate events; safe retries; marketing consent respected; unsubscribe requests honoured; no automatic public posting.

## Task 08 — Marketing and SEO
- **Deliverables:** SEO & Open Graph metadata, product structured data, blog framework, Free 7-Day Student Productivity Challenge, consent-based email signup, campaign tracking, initial content calendar.
- **Acceptance Criteria:** Accurate metadata; clear consent on signup; substantiated claims only; content prepared for owner approval before publishing.

## Task 09 — Analytics
- **Deliverables:** Reporting for orders, gross sales, refund totals, AOV, product performance, and available campaign attribution.
- **Acceptance Criteria:** Distinguishes gross sales from net payouts; records currency accurately; excludes refunds from retained sales; unavailable data shown as unavailable (never fabricated).

## Task 10 — Quality Assurance
- **Deliverables:** Full end-to-end test execution and structured QA report in `reports/` (test case, expected, actual, pass/fail, severity, required fix).
- **Acceptance Criteria:** All critical security, payment, delivery, RLS, PDF print, Sheets formula, and Notion duplication checks pass. Critical failures block launch.

## Task 11 — Deployment Preparation
- **Deliverables:** Production hosting, domain & HTTPS setup, separate production Supabase config, production env vars, Gumroad notification endpoint, email provider config, uptime monitoring, backup plan, deployment checklist.
- **Acceptance Criteria:** Production isolated from development; secrets configured securely; migrations applied; checkout & notifications tested; explicit owner approval obtained; no paid service purchased without approval.

## Task 12 — Launch and Iteration
- **Deliverables:** Published product, product announcement, free 7-Day Challenge live, initial marketing content, customer feedback process, first-month performance review.
- **Acceptance Criteria:** End-to-end buyer purchase & delivery verified; support contact and refund process visible; sales recorded accurately; beta/customer feedback reviewed.
