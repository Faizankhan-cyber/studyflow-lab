import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = path.resolve(import.meta.dirname, "..");
const SCHEMA_SQL = fs.readFileSync(
  path.join(ROOT, "supabase/migrations/202612230001_initial_schema.sql"),
  "utf8"
);
const RLS_SQL = fs.readFileSync(
  path.join(ROOT, "supabase/migrations/202612230002_rls_policies.sql"),
  "utf8"
);

const ALL_TABLES = [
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
];

test("Task 04: all 12 tables exist in schema and have RLS enabled", () => {
  for (const table of ALL_TABLES) {
    assert.match(
      SCHEMA_SQL,
      new RegExp(`create table if not exists public\\.${table}\\b`, "i"),
      `Missing table public.${table} in initial schema`
    );
    assert.match(
      RLS_SQL,
      new RegExp(`alter table public\\.${table} enable row level security;`, "i"),
      `RLS not enabled on public.${table}`
    );
  }
});

test("Task 04: private tables have no public/anon select policy", () => {
  assert.match(RLS_SQL, /on public\.webhook_events for select\s+using \(public\.is_admin\(\)\)/i);
  assert.match(RLS_SQL, /on public\.order_events for select\s+using \(public\.is_admin\(\)\)/i);
  assert.match(RLS_SQL, /on public\.download_events for select\s+using \(public\.is_admin\(\)\)/i);
  assert.match(RLS_SQL, /on public\.products for select\s+using \(status = 'published' or public\.is_admin\(\)\)/i);
});

test("Task 04: server-only secrets never appear in Client Components", () => {
  const srcRoot = path.join(ROOT, "apps/storefront/src");
  const serverSecrets = [
    "SUPABASE_SERVICE_ROLE_KEY",
    "GUMROAD_ACCESS_TOKEN",
    "GUMROAD_SELLER_ID",
  ];

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) {
        const content = fs.readFileSync(full, "utf8");
        if (content.includes('"use client"') || content.includes("'use client'")) {
          for (const secret of serverSecrets) {
            assert.equal(
              content.includes(secret),
              false,
              `Client component ${full} must never reference ${secret}`
            );
          }
        }
      }
    }
  }
  walk(srcRoot);
});

test("Task 05: Gumroad checkout URL builder validates permalinks safely", async () => {
  const mod = await import("../apps/storefront/src/lib/gumroad/checkout.ts");
  assert.equal(mod.buildGumroadCheckoutUrl(null), null);
  assert.equal(mod.buildGumroadCheckoutUrl(""), null);
  assert.equal(mod.buildGumroadCheckoutUrl("../evil"), null);
  assert.equal(
    mod.buildGumroadCheckoutUrl("sfl-ssk-001", "https://gumroad.com/l/"),
    "https://gumroad.com/l/sfl-ssk-001"
  );
});

test("Task 05: Gumroad Ping parser deduplicates by resource_name:sale_id and protects out-of-order states", async () => {
  const mod = await import("../apps/storefront/src/lib/gumroad/ping.ts");

  const saleParams = mod.parseFormUrlEncoded(
    "sale_id=SALE_123&seller_id=SELLER_1&resource_name=sale&permalink=sfl-ssk-001&email=Student@Example.com&price=39900&currency=INR"
  );
  const sale = mod.parseGumroadPingParams(saleParams);
  assert.ok(sale);
  assert.equal(sale.eventKey, "sale:SALE_123");
  assert.equal(sale.buyerEmail, "student@example.com");
  assert.equal(sale.priceMinor, 39900);
  assert.equal(sale.currency, "INR");

  const refundParams = mod.parseFormUrlEncoded(
    "sale_id=SALE_123&seller_id=SELLER_1&resource_name=refund&refunded=true"
  );
  const refund = mod.parseGumroadPingParams(refundParams);
  assert.ok(refund);
  assert.equal(refund.eventKey, "refund:SALE_123");
  assert.notEqual(refund.eventKey, sale.eventKey);

  // Status derivation
  assert.equal(
    mod.deriveOrderPaymentStatus({ refunded: true, disputed: false, disputeWon: false }),
    "refunded"
  );
  assert.equal(
    mod.deriveOrderPaymentStatus({ refunded: false, disputed: true, disputeWon: false }),
    "disputed"
  );
  assert.equal(
    mod.deriveOrderPaymentStatus({ refunded: false, disputed: true, disputeWon: true }),
    "paid"
  );

  // Out-of-order protection: delayed non-authoritative 'sale' must not overwrite 'refunded' or 'disputed'
  assert.equal(mod.resolveOrderPaymentStatus("refunded", "paid", false), "refunded");
  assert.equal(mod.resolveOrderPaymentStatus("disputed", "paid", false), "disputed");
  // Authoritative API response wins
  assert.equal(mod.resolveOrderPaymentStatus("disputed", "paid", true), "paid");
});
