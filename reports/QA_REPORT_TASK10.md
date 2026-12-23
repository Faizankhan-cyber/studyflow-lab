# StudyFlow Lab — Quality Assurance Report (Task 10)

**Date:** 2026-12-23  
**Scope:** Storefront, Blog/SEO, Admin Security, Supabase RLS, Gumroad Ping & Reconciliation, Consent/Unsubscribe, Analytics, PDFs, Google Sheets, and Delivery ZIP.

| ID | Test Case | Expected Result | Actual Result | Status | Severity | Required Correction |
| --- | --- | --- | --- | --- | --- | --- |
| QA-01 | All 14 Supabase tables have RLS enabled | Every table in `public` has `enable row level security` | Verified across all 3 migrations (`14/14` tables) | **PASS** | Critical | None |
| QA-02 | Server secrets isolated from browser bundles | Zero references to `SUPABASE_SERVICE_ROLE_KEY`, `GUMROAD_ACCESS_TOKEN`, `GUMROAD_SELLER_ID`, `EMAIL_PROVIDER_API_KEY` in Client Components | `0` leaks detected + `server-only` compile guard | **PASS** | Critical | None |
| QA-03 | Admin endpoints require server-side auth | `GET /api/admin/dashboard` & `POST /api/admin/reconcile-gumroad` reject unauthenticated requests with `403` | Verified `HTTP 403` without valid admin Bearer JWT | **PASS** | Critical | None |
| QA-04 | Gumroad Ping seller & payload validation | Missing fields return `400`; mismatched `seller_id` returns `401`; unverified pings never create orders | Verified `400` / `401` and `unverified` handling via `GET /v2/sales/{id}` | **PASS** | Critical | None |
| QA-05 | Gumroad deduplication & out-of-order safety | Deduplicate on `resource_name:sale_id`; delayed `sale` ping cannot overwrite `refunded`/`disputed` | Verified in `scripts/test_full_qa.mjs` | **PASS** | High | None |
| QA-06 | Marketing consent & unsubscribe enforcement | Subscribe rejects `consent !== true` (`400`); `/unsubscribe` sets `unsubscribed_at`; marketing emails skip unsubscribed users | Verified in API routes & `sendIdempotentEmail` | **PASS** | High | None |
| QA-07 | Analytics gross vs. refunds vs. AOV & PII masking | Refunds excluded from retained sales & AOV; net payouts marked unavailable; buyer emails masked | Verified in `QA-03` unit suite | **PASS** | Medium | None |
| QA-08 | PDF A4 & US Letter output | Searchable, 55–70 pages, clickable TOC, all 12 sections | Both A4 & US Letter verified at 58 searchable pages | **PASS** | High | None |
| QA-09 | Google Sheets formulas & data hygiene | Clean Master (0 sample rows), Demo with fictional data, `IFERROR` & date boundary tests pass | Verified via `scripts/test_sheets_formulas.py` | **PASS** | High | None |
| QA-10 | Customer delivery ZIP integrity | Exact 9 files per Section 5.2, zero secrets or private links | Verified `StudyFlow-Student-Success-Kit.zip` (151 KB) | **PASS** | Critical | None |
| QA-11 | Live external Gumroad / Notion / Supabase env verification | Live checkout, Ping delivery, and independent-account Notion duplication verified once owner connects live accounts | Pending owner's live Gumroad/Supabase/Notion env keys | **PENDING OWNER ENV** | Medium | Complete during live cutover in Task 11/12 |

**Critical Security / Payment Blockers:** **0** (Cleared for Vercel deployment).
