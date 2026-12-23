# StudyFlow Lab — Operational Automation Templates (Task 07 & Section 11)

> **Rule:** Automate repeatable preparation and reporting—never business accountability. Do not auto-publish marketing content or mutate production data without explicit owner approval. Production uptime monitoring must rely on dedicated monitoring tools, not solely on an AI agent.

---

## 1. Weekly Business Report (Every Monday, 9:00 AM IST)
- **Source:** `/api/admin/analytics` (real Supabase order/refund/support records only)
- **Output:** Saved to `reports/weekly-report-YYYY-MM-DD.md`
- **Sections:** Total sales, Gross revenue (distinguished from net payouts), Refunds & disputes, Best-selling products, Available conversion/campaign data, Customer feedback, Website issues, Recommended improvements. Unavailable metrics are explicitly marked `Unavailable`.

## 2. Weekly Marketing Content Preparation (Every Monday, 10:00 AM IST)
- **Output:** Drafts saved to `product-development/SFL-SSK-001/04-MARKETING/social-posts/` for owner approval (never auto-posted).
- **Contents:** 3 Instagram post concepts, 2 short video scripts, 2 Pinterest concepts, 1 student productivity article draft, 1 consent-based newsletter draft.

## 3. Daily Website Quality Review (Every Day, 8:00 AM IST)
- **Checks:** Homepage availability, Product detail page availability, Broken links, Gumroad checkout URLs, `/api/webhooks/gumroad` health, console errors where available.
- **Guardrail:** Read-only inspection; never makes production changes.
