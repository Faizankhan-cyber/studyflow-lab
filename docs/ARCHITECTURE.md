# System Architecture — StudyFlow Lab

**Document Status:** Draft v1.0 (Task 01)  
**Scope:** Storefront, Gumroad checkout & delivery, Supabase data layer, Admin operations, and Automation.

---

## 1. High-Level System Overview

StudyFlow Lab uses a decoupled, low-maintenance architecture designed to keep v1 simple and reliable:

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                             Customer Browser                            │
└───────────────────┬─────────────────────────────────┬───────────────────┘
                    │ Browse, Preview, Subscribe      │ Checkout & Download
                    ▼                                 ▼
┌───────────────────────────────────────┐   ┌─────────────────────────────┐
│      StudyFlow Lab Storefront         │   │           Gumroad           │
│   (Next.js App Router + TypeScript)   │   │  - Checkout & Payments      │
│   - Marketing & Product Pages         │   │  - Initial ZIP Delivery     │
│   - Lead Capture API                  │   │  - Sale/Refund Notifications│
│   - Gumroad Notification Endpoint     │◄──┤    (Ping / supported hook)  │
│   - Protected Admin Dashboard         │   └─────────────────────────────┘
└───────────────────┬───────────────────┘
                    │ Server-side (Service Role) &
                    │ Public/User (Anon Key + RLS)
                    ▼
┌───────────────────────────────────────┐   ┌─────────────────────────────┐
│        Supabase (PostgreSQL)          │   │  Transactional Email Layer  │
│   - Product catalogue                 │   │  - Support & Refund Alerts  │
│   - Orders & order_events             │   │  - Consent-based Newsletters│
│   - webhook_events (idempotency)      │   │  - Weekly Sales Summaries   │
│   - email_subscriptions & tickets     │   └─────────────────────────────┘
└───────────────────────────────────────┘
```

---

## 2. Component Responsibilities

### 2.1 StudyFlow Lab Storefront (`apps/storefront`)
- **Framework:** Next.js (App Router), React, TypeScript, Tailwind CSS.
- **Owns:** Brand presentation, product catalogue, product detail pages, real product previews, educational content, free 7-Day Challenge lead capture, legal/policy pages, and server-side API route handlers.
- **Does NOT own in v1:** Payment card handling, tax checkout UI, or public digital file hosting/downloads.

### 2.2 Gumroad (Checkout & Initial Delivery)
- **Owns:** Checkout experience, supported buyer payment methods, payout handling, initial delivery of `StudyFlow-Student-Success-Kit.zip`, and authoritative sale/refund/dispute records.
- **Integration boundary:**
  - Storefront links buyers to the configured Gumroad product permalink (`products.gumroad_permalink`).
  - Browser redirects to the Thank You page are **never** treated as proof of payment.
  - Backend receives Gumroad sale/refund notifications, verifies authenticity against current official Gumroad documentation (without assuming undocumented cryptographic signatures), and reconciles via Gumroad's supported verification/API methods if needed.

### 2.3 Supabase (PostgreSQL + Auth + RLS)
- **Owns:** Structured persistence for products, versions, orders, order events, webhook idempotency logs, email subscriptions, support tickets, reviews, and optional customer profiles.
- **Access model:**
  - Browser/public requests use the anon key with strict Row Level Security (only `published` products readable publicly).
  - Webhook ingestion, order writes, and admin mutations execute strictly in server-side routes/functions using server-only credentials and server-side authorisation checks.

### 2.4 Transactional Email & Automation (Task 07)
- Handles operational alerts (support tickets, refund alerts, weekly sales reports) and consent-based marketing emails with mandatory unsubscribe handling.
- Includes failure logging and safe retry semantics without duplicating messages for duplicate events.

---

## 3. Core Data Flows

### 3.1 Purchase & Sale Recording Flow
1. Student browses `apps/storefront` and clicks the Gumroad checkout CTA on the `SFL-SSK-001` product page.
2. Student completes payment on Gumroad; Gumroad delivers `StudyFlow-Student-Success-Kit.zip`.
3. Gumroad sends a sale/refund/dispute notification to StudyFlow's server-side notification endpoint.
4. Endpoint validates payload structure and authenticity per current Gumroad documentation (using server-side verification/reconciliation where required; unverified payloads are **never** marked authoritative).
5. Endpoint inserts a record into `webhook_events` keyed on `(source, event_key)` to guarantee idempotency. Duplicate events return safely without creating duplicate orders or notifications.
6. Validated event upserts `orders` (by `gumroad_sale_id`) and appends an immutable entry to `order_events`.

### 3.2 Lead Capture & Consent Flow
1. Student submits email for the Free 7-Day Student Productivity Challenge with explicit consent.
2. Server-side handler validates input and writes to `email_subscriptions` with `source` and `consented_at`.
3. Unsubscribe actions set `unsubscribed_at` and immediately suppress marketing sends.

---

## 4. Repository Layout & Modularity

- `apps/storefront/`: Next.js application (App Router routes, layouts, API handlers).
- `components/`: Shared UI primitives and design-system components.
- `lib/`: Shared TypeScript types, validation schemas, formatting utilities, and server clients.
- `supabase/migrations/`: Versioned SQL migrations and RLS policies.
- `product-development/SFL-SSK-001/`: Source assets, exports, delivery ZIPs, and QA checklists for the flagship product.
- `scripts/`: Repeatable build, packaging, and QA scripts.
- `automations/`: Scheduled operational report and quality-check templates.
- `docs/` & `reports/`: Living documentation and generated business/QA reports.

---

## 5. Deployment & Environment Strategy (Task 11)

- **Local Development:** Runs locally with test data only; no live payments or production mutations.
- **Production:** Strictly separate Supabase project, environment variables, and hosting environment (Vercel or equivalent), provisioned only after explicit owner approval.
- **Monitoring:** Standard uptime monitoring, structured application logs, error tracking, and database backups (never relying solely on scheduled AI checks).
