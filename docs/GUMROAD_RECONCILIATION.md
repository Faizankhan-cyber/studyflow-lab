# Gumroad Verification & Reconciliation Procedure — StudyFlow Lab

**Task:** Task 05 — Gumroad Integration  
**Endpoints:**
- `POST /api/webhooks/gumroad` (Gumroad Ping & Resource Subscriptions receiver)
- `POST /api/admin/reconcile-gumroad` (Admin-only manual/scheduled reconciliation)

---

## 1. Security & Authenticity Model

Per official Gumroad Ping documentation (`https://gumroad.com/ping`) and Section 7.3 of the Master Plan:

1. **Browser redirects are never proof of payment:** Viewing `/thank-you` never writes to `public.orders`.
2. **Seller check:** Incoming Pings must match `GUMROAD_SELLER_ID` using constant-time comparison (`crypto.timingSafeEqual`). Mismatches return `HTTP 401`.
3. **Deduplication key:** Gumroad delivers at-least-once and reuses `sale_id` for `refund`, `dispute`, and `dispute_won` events. Every event is deduplicated in `public.webhook_events` on `(source='gumroad', event_key='${resource_name}:${sale_id}')`.
4. **Independent API verification:** Pings are treated as triggers, not the source of truth. The server calls `GET https://api.gumroad.com/v2/sales/{sale_id}` with `Authorization: Bearer <GUMROAD_ACCESS_TOKEN>` (`view_sales` scope).
5. **Unverified payload handling:** If `GUMROAD_ACCESS_TOKEN` is missing or Gumroad's API does not confirm the sale, the event is logged in `webhook_events` with `processing_status = 'unverified'` and **no order is created or modified**.

---

## 2. Out-of-Order & Refund / Dispute Handling

- Gumroad does not guarantee delivery order (a `refund` Ping can arrive before the `sale` Ping).
- `resolveOrderPaymentStatus()` ensures terminal states (`refunded`, `disputed`) are never regressed to `paid` by delayed non-authoritative pings.
- Authoritative state from `GET /v2/sales/{sale_id}` maps:
  - `refunded === true` → `payment_status = 'refunded'`
  - `disputed === true && dispute_won === false` → `payment_status = 'disputed'`
  - Otherwise → `payment_status = 'paid'`

---

## 3. Manual / Periodic Reconciliation Procedure

If a Gumroad Ping is dropped after retries or logged as `unverified` (e.g. during temporary API downtime or credential rotation):

1. Inspect `public.webhook_events` where `processing_status in ('unverified', 'failed')` (admin-only).
2. Call `POST /api/admin/reconcile-gumroad` with an authenticated admin Bearer JWT and `{ "sale_id": "<gumroad_sale_id>" }`.
3. The server fetches authoritative state directly from Gumroad's v2 Sales API, upserts `public.orders`, and logs `gumroad.admin_reconcile` in `public.order_events`.
4. Never create live test charges without explicit owner approval; use Gumroad's documented "Send test ping" / resource subscription `test_event` endpoint for non-monetary verification.
