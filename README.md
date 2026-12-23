# StudyFlow Lab

**Plan Smarter. Study Better. Achieve More.**

StudyFlow Lab is a digital-products business serving college and university students in India and internationally. Its flagship product is **SFL-SSK-001 — The Ultimate Student Success Kit**, a connected academic productivity system delivered in three complementary formats: **Printable PDF (A4 & US Letter)**, **Google Sheets**, and **Notion**.

---

## Project Status

- **Current Phase:** Task 01 — Project Setup and Documentation
- **Production Deployment:** Not started (owner approval required before any deployment or paid service configuration)
- **Payment Integration:** Not started (scheduled for Task 05)

---

## Tech Stack & Dependencies

| Layer | Technology | Purpose |
| --- | --- | --- |
| Storefront | Next.js (App Router) + React + TypeScript | Brand website, product discovery, previews, lead capture |
| Styling | Tailwind CSS | Mobile-first responsive UI using StudyFlow Lab design tokens |
| Database & Auth | Supabase (PostgreSQL + RLS) | Product catalogue, orders, webhook idempotency, consent-based email subscriptions (Task 04) |
| Checkout & Delivery | Gumroad | Checkout, supported payment processing, initial digital delivery, sale notifications (Task 05) |
| Email | Transactional email provider (TBD in Task 07) | Operational notifications, support alerts, consent-based marketing |
| Hosting | Vercel or compatible host (owner approval in Task 11) | Production deployment |

### Local Prerequisites

- **Node.js:** `>= 22.0.0` (verified with `v22.23.5`)
- **pnpm:** `>= 10.0.0` (verified with `12.21.0`)
- **Git:** `>= 2.40`

---

## Repository Structure

```text
studyflow-lab/
├── product-development/
│   └── SFL-SSK-001/
│       ├── 01-PDF/                 # Source, assets, and A4 / US Letter PDF exports
│       ├── 02-GOOGLE-SHEETS/       # Master template, fictional demo copy, instructions
│       ├── 03-NOTION/              # Workspace blueprint, database templates, setup guide
│       ├── 04-MARKETING/           # Product mockups, social posts, descriptions
│       ├── 05-DELIVERY/            # Complete edition ZIP, free sample, readme
│       └── 06-QA/                  # Test cases, beta feedback, release checklist
├── apps/
│   └── storefront/                 # Next.js + TypeScript + Tailwind CSS storefront
├── components/                     # Shared UI components (cross-app / reusable)
├── lib/                            # Shared domain utilities, schemas, and helpers
├── supabase/
│   └── migrations/                 # PostgreSQL schema migrations and RLS policies
├── scripts/                        # Build, packaging, QA, and verification scripts
├── automations/                    # Operational automation and scheduled report templates
├── docs/                           # Engineering & product documentation
│   ├── PRD.md                      # Product Requirements Document
│   ├── ARCHITECTURE.md             # System & integration architecture
│   ├── DATABASE.md                 # PostgreSQL / Supabase schema & data model
│   ├── SECURITY.md                 # Security, RLS, privacy, and compliance controls
│   └── ROADMAP.md                  # 12-task development roadmap & acceptance criteria
└── reports/                        # Weekly business reports and QA test reports
```

---

## Getting Started Locally

1. **Install dependencies:**
   ```bash
   pnpm run install:storefront
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `apps/storefront/.env.local` and fill in local development values as later tasks require them. No secrets are required to run the Task 01 skeleton.
   ```bash
   cp .env.example apps/storefront/.env.local
   ```

3. **Start the local development server:**
   ```bash
   pnpm run dev
   ```
   The storefront runs locally at `http://localhost:3000`.

4. **Run verification checks:**
   ```bash
   pnpm run typecheck
   pnpm run lint
   pnpm run build
   ```

---

## Environment Variables

All environment variables are documented in [`.env.example`](.env.example).

- **Client-safe (`NEXT_PUBLIC_*`):** App URL, site name, public Supabase URL & anon key (guarded by RLS), public Gumroad checkout base URL.
- **Server-only (NEVER expose to browser or commit to Git):** `SUPABASE_SERVICE_ROLE_KEY`, `GUMROAD_SELLER_ID`, `GUMROAD_ACCESS_TOKEN`, `EMAIL_PROVIDER_API_KEY`, `ADMIN_ALLOWED_EMAILS`.

---

## Documentation Index

- [Product Requirements Document (PRD)](docs/PRD.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [Database Design](docs/DATABASE.md)
- [Security & Privacy Specification](docs/SECURITY.md)
- [Development Roadmap](docs/ROADMAP.md)

---

## Core Principles

1. **Product quality before website complexity.**
2. **Smallest reliable version first.**
3. **No invented testimonials, sales figures, or unsupported grade guarantees.**
4. **No production deployment, domain purchase, or paid service without explicit owner approval.**
5. **Secrets stay server-side and out of source control.**
