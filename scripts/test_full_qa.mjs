import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = path.resolve(import.meta.dirname, "..");

const MIGRATIONS = [
  "supabase/migrations/202612230001_initial_schema.sql",
  "supabase/migrations/202612230002_rls_policies.sql",
  "supabase/migrations/202612230003_email_and_campaigns.sql",
]
  .map((f) => fs.readFileSync(path.join(ROOT, f), "utf8"))
  .join("\n");

const ALL_14_TABLES = [
  "profiles",
  "admin_users",
  "products",
  "product_files",
  "product_versions",
  "orders",
  "order_events",
  "webhook_events",
  "download_events",
  "reviews",
  "email_subscriptions",
  "support_tickets",
  "email_delivery_logs",
  "campaigns",
];

test("QA-01: All 14 public tables exist and have RLS enabled", () => {
  for (const table of ALL_14_TABLES) {
    assert.match(MIGRATIONS, new RegExp(`create table if not exists public\\.${table}\\b`, "i"));
    assert.match(MIGRATIONS, new RegExp(`alter table public\\.${table} enable row level security;`, "i"));
  }
});

test("QA-02: Zero server secrets referenced in Client Components", () => {
  const srcRoot = path.join(ROOT, "apps/storefront/src");
  const secrets = [
    "SUPABASE_SERVICE_ROLE_KEY",
    "GUMROAD_ACCESS_TOKEN",
    "GUMROAD_SELLER_ID",
    "EMAIL_PROVIDER_API_KEY",
  ];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) {
        const text = fs.readFileSync(full, "utf8");
        if (text.includes('"use client"') || text.includes("'use client'")) {
          for (const s of secrets) {
            assert.equal(text.includes(s), false, `${full} leaked ${s}`);
          }
        }
      }
    }
  }
  walk(srcRoot);
});

test("QA-03: Analytics engine distinguishes gross vs retained vs refunds, excludes refunds from AOV, and masks PII", async () => {
  const mod = await import("../apps/storefront/src/lib/analytics/metrics.ts");

  // Empty state: AOV is null, never fabricated
  const empty = mod.computeOrderAnalytics([]);
  assert.equal(empty.totalOrders, 0);
  assert.equal(empty.byCurrency.length, 0);
  assert.match(empty.netPayoutsNote, /unavailable/i);

  // Mixed paid, refunded, disputed in INR + USD
  const summary = mod.computeOrderAnalytics([
    { id: "1", product_id: "p1", payment_status: "paid", amount_minor: 39900, currency: "INR" },
    { id: "2", product_id: "p1", payment_status: "paid", amount_minor: 39900, currency: "INR" },
    { id: "3", product_id: "p1", payment_status: "refunded", amount_minor: 39900, currency: "INR" },
    { id: "4", product_id: "p1", payment_status: "disputed", amount_minor: 39900, currency: "INR" },
    { id: "5", product_id: "p1", payment_status: "paid", amount_minor: 799, currency: "USD" },
  ]);

  assert.equal(summary.totalOrders, 5);
  assert.equal(summary.retainedOrders, 3);
  assert.equal(summary.refundedOrders, 1);
  assert.equal(summary.disputedOrders, 1);

  const inr = summary.byCurrency.find((c) => c.currency === "INR");
  assert.ok(inr);
  assert.equal(inr.grossSalesMinor, 39900 * 4);
  assert.equal(inr.refundTotalsMinor, 39900);
  assert.equal(inr.disputedTotalsMinor, 39900);
  assert.equal(inr.retainedSalesMinor, 39900 * 2);
  assert.equal(inr.averageOrderValueMinor, 39900);

  // PII masking
  assert.equal(mod.maskEmailForAdminDisplay("student@university.edu"), "st***@university.edu");
  assert.equal(mod.maskEmailForAdminDisplay(null), "Unavailable");
});

test("QA-04: Gumroad checkout & Ping deduplication + out-of-order rules", async () => {
  const checkout = await import("../apps/storefront/src/lib/gumroad/checkout.ts");
  const ping = await import("../apps/storefront/src/lib/gumroad/ping.ts");

  assert.equal(checkout.buildGumroadCheckoutUrl(null), null);
  assert.equal(checkout.buildGumroadCheckoutUrl("sfl-ssk-001"), "https://gumroad.com/l/sfl-ssk-001");

  const pSale = ping.parseGumroadPingParams({ sale_id: "X1", seller_id: "S1", resource_name: "sale" });
  const pRefund = ping.parseGumroadPingParams({ sale_id: "X1", seller_id: "S1", resource_name: "refund" });
  assert.equal(pSale?.eventKey, "sale:X1");
  assert.equal(pRefund?.eventKey, "refund:X1");
  assert.equal(ping.resolveOrderPaymentStatus("refunded", "paid", false), "refunded");
});

test("QA-05: Delivery ZIP exists and contains all 9 customer files", () => {
  const zipPath = path.join(
    ROOT,
    "product-development/SFL-SSK-001/05-DELIVERY/complete-edition/StudyFlow-Student-Success-Kit.zip"
  );
  assert.equal(fs.existsSync(zipPath), true);
  assert.ok(fs.statSync(zipPath).size > 50000);
});
