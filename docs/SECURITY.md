# Security, Privacy & Compliance Specification — StudyFlow Lab

**Document Status:** Draft v1.0 (Task 01)  
**Applies to:** Storefront, Supabase backend, Gumroad integration, Admin dashboard, Product packaging, and Operations.

---

## 1. Secrets & Credential Hygiene

- **Zero secrets in source control:** `.env`, `.env.local`, private keys, and API tokens are excluded via `.gitignore` and must never be committed.
- **Strict client/server boundary:**
  - Only explicitly safe values use the `NEXT_PUBLIC_` prefix.
  - `SUPABASE_SERVICE_ROLE_KEY`, `GUMROAD_ACCESS_TOKEN`, `GUMROAD_SELLER_ID`, and `EMAIL_PROVIDER_API_KEY` must **never** be imported into client components or exposed to the browser.
- **Separate environments:** Development and production must use isolated Supabase projects, API keys, and hosting variables.

---

## 2. Database & Access Control (Supabase RLS)

- Enable **Row Level Security (RLS)** on every table in `public`.
- **Public (`anon`) role:** May only `SELECT` rows from `public.products` where `status = 'published'`. All other tables are denied by default.
- **Authenticated customer role:** May only read/update their own `profiles` row and read their own permitted `orders` / `support_tickets`. Never trust a user-supplied email address alone as proof of purchase.
- **Webhook payloads:** `public.webhook_events` must **never** be publicly readable.
- **Administrator access:** Enforced strictly server-side using verified session identity and server-side authorisation checks—never solely via client-side route hiding.
- **Verification:** RLS policies must be tested with separate database/user roles (`anon`, customer A, customer B, admin) in Task 04 and Task 10.

---

## 3. Payment & Webhook Security (Gumroad)

- **No redirect-based confirmation:** Never treat a browser redirect to `/thank-you` as proof of payment.
- **Authentic notification handling:** Review current official Gumroad documentation before writing Task 05 code. Do not assume Gumroad Ping includes a cryptographic signature; verify payloads using Gumroad's documented checks and/or server-side reconciliation. Unverified payloads must never be treated as authoritative.
- **Idempotency:** Deduplicate all notifications via `webhook_events(source, event_key)` so retried or replayed requests cannot create duplicate orders or duplicate emails.
- **No custom public download endpoint in v1:** Gumroad handles initial file delivery; do not expose custom file-download routes unless explicitly justified later.

---

## 4. Application Input Validation & Abuse Prevention

- Validate and sanitise all server-side API inputs (email signup, support forms, webhook payloads, admin actions).
- Apply rate limiting or spam protection on public form endpoints where appropriate before launch.
- Return clear, non-leaky error responses (never expose stack traces, SQL errors, or internal keys to clients).

---

## 5. Product Packaging & Intellectual Property Protection

- Customer delivery packages (`StudyFlow-Student-Success-Kit.zip`) must **never** include:
  - Private editable master Google Sheets URLs (use view-only master with "Make a copy" instructions).
  - Private Notion editing links (use verified public duplication links).
  - Internal working files, secrets, or personal/customer data.
- All product content must be original or properly licensed; never copy copyrighted third-party templates.

---

## 6. Privacy, Consent & Legal Pre-Launch Checks

- **Data minimisation:** Store only data necessary for business operations. Define retention and deletion procedures before launch.
- **Consent-based marketing:** Marketing email signups require explicit, auditable consent (`consented_at`), stored separately from purchase records, with a working unsubscribe mechanism (`unsubscribed_at`).
- **Owner pre-launch legal/tax review:** Before public launch, the owner must confirm Gumroad creator eligibility and payout requirements from India, applicable Indian income-tax and GST obligations, domain/trademark availability, and finalised Privacy, Terms, and Refund policies.
