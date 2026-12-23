import { NextResponse } from "next/server";
import {
  parseFormUrlEncoded,
  parseGumroadPingParams,
  resolveOrderPaymentStatus,
  type OrderPaymentStatus,
} from "@/lib/gumroad/ping";
import {
  normalizePermalinkSlug,
  verifyGumroadSaleViaApi,
  verifyGumroadSellerId,
} from "@/lib/gumroad/verify";
import { createSupabaseServiceClient } from "@/lib/supabase/server";

/**
 * POST /api/webhooks/gumroad
 *
 * Official Gumroad Ping & Resource Subscription handler.
 * - Accepts `application/x-www-form-urlencoded` (Gumroad standard) or JSON.
 * - Rejects seller_id mismatches (HTTP 401).
 * - Deduplicates idempotently on `(source='gumroad', event_key='${resource_name}:${sale_id}')`.
 * - NEVER treats an unverified ping as authoritative: calls Gumroad's
 *   `GET /v2/sales/{id}` API to verify and obtain authoritative state.
 * - Handles sales, refunds, disputes, and dispute_won accurately without
 *   allowing stale pings to regress terminal statuses.
 */
export async function POST(request: Request) {
  const contentType = (request.headers.get("content-type") ?? "").toLowerCase();
  let rawParams: Record<string, string> = {};

  try {
    if (contentType.includes("application/json")) {
      const jsonBody = (await request.json()) as Record<string, unknown>;
      for (const [k, v] of Object.entries(jsonBody ?? {})) {
        if (v !== null && v !== undefined) {
          rawParams[k] = String(v);
        }
      }
    } else {
      const textBody = await request.text();
      rawParams = parseFormUrlEncoded(textBody);
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed request payload" },
      { status: 400 }
    );
  }

  const parsed = parseGumroadPingParams(rawParams);
  if (!parsed) {
    return NextResponse.json(
      { ok: false, error: "Missing required Gumroad Ping fields (sale_id, seller_id)" },
      { status: 400 }
    );
  }

  // 1. Constant-time seller_id verification
  if (!verifyGumroadSellerId(parsed.sellerId)) {
    return NextResponse.json(
      { ok: false, error: "Seller verification failed" },
      { status: 401 }
    );
  }

  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: "Database service client is not configured" },
      { status: 503 }
    );
  }

  // 2. Idempotent webhook_events insert keyed on (source, event_key)
  const { data: insertedEvent, error: insertErr } = await supabase
    .from("webhook_events")
    .insert({
      source: "gumroad",
      event_key: parsed.eventKey,
      processing_status: "received",
      payload: {
        resource_name: parsed.resourceName,
        sale_id: parsed.saleId,
        permalink: parsed.permalink,
        is_test: parsed.isTest,
        received_price_minor: parsed.priceMinor,
        currency: parsed.currency,
      },
    })
    .select("id")
    .single();

  let webhookEventId: string;

  if (insertErr) {
    // PostgreSQL unique_violation (23505) => check if already processed or retryable
    if (insertErr.code === "23505") {
      const { data: existingEvent } = await supabase
        .from("webhook_events")
        .select("id, processing_status")
        .eq("source", "gumroad")
        .eq("event_key", parsed.eventKey)
        .maybeSingle();

      if (!existingEvent || existingEvent.processing_status === "processed") {
        return NextResponse.json(
          { ok: true, status: "duplicate", event_key: parsed.eventKey },
          { status: 200 }
        );
      }

      // Allow safe retry of previously failed / unverified deliveries
      webhookEventId = existingEvent.id as string;
    } else {
      return NextResponse.json(
        { ok: false, error: "Failed to record webhook event" },
        { status: 500 }
      );
    }
  } else {
    webhookEventId = insertedEvent.id as string;
  }

  // 3. Independent authoritative verification via Gumroad v2 Sales API
  const verification = await verifyGumroadSaleViaApi(parsed.saleId);
  if (!verification.verified || !verification.sale) {
    await supabase
      .from("webhook_events")
      .update({
        processing_status: "unverified",
        processed_at: new Date().toISOString(),
      })
      .eq("id", webhookEventId);

    return NextResponse.json(
      {
        ok: false,
        status: "unverified",
        reason: verification.reason ?? "Could not verify sale with Gumroad API",
      },
      { status: 202 }
    );
  }

  const verifiedSale = verification.sale;

  // 4. Match product against any normalized candidate permalink (handles full URLs & short IDs)
  const candidateSet = new Set<string>(verifiedSale.candidatePermalinks);
  for (const rawP of [
    parsed.permalink,
    parsed.raw.product_permalink,
    parsed.raw.permalink,
    parsed.raw.short_product_id,
  ]) {
    const slug = normalizePermalinkSlug(rawP);
    if (slug) candidateSet.add(slug);
  }
  const candidates = Array.from(candidateSet);

  if (candidates.length === 0) {
    await supabase
      .from("webhook_events")
      .update({
        processing_status: "failed",
        processed_at: new Date().toISOString(),
      })
      .eq("id", webhookEventId);

    return NextResponse.json(
      { ok: false, error: "Verified sale did not include a product permalink" },
      { status: 422 }
    );
  }

  const { data: productRows, error: prodErr } = await supabase
    .from("products")
    .select("id")
    .in("gumroad_permalink", candidates)
    .limit(1);

  const productRow = productRows?.[0] ?? null;

  if (prodErr || !productRow) {
    await supabase
      .from("webhook_events")
      .update({
        processing_status: "failed",
        processed_at: new Date().toISOString(),
      })
      .eq("id", webhookEventId);

    return NextResponse.json(
      {
        ok: false,
        error: "No local product matches gumroad_permalink",
        candidates,
      },
      { status: 422 }
    );
  }

  // 5. Upsert authoritative order record
  const { data: existingOrder } = await supabase
    .from("orders")
    .select("id, payment_status")
    .eq("gumroad_sale_id", verifiedSale.saleId)
    .maybeSingle();

  const nextStatus = resolveOrderPaymentStatus(
    (existingOrder?.payment_status as OrderPaymentStatus | undefined) ?? null,
    verifiedSale.paymentStatus,
    true
  );

  const { data: upsertedOrder, error: orderErr } = await supabase
    .from("orders")
    .upsert(
      {
        product_id: productRow.id,
        gumroad_sale_id: verifiedSale.saleId,
        buyer_email: verifiedSale.buyerEmail,
        payment_status: nextStatus,
        amount_minor: verifiedSale.priceMinor,
        currency: verifiedSale.currency,
        purchased_at: verifiedSale.purchasedAt ?? new Date().toISOString(),
      },
      { onConflict: "gumroad_sale_id" }
    )
    .select("id")
    .single();

  if (orderErr || !upsertedOrder) {
    await supabase
      .from("webhook_events")
      .update({
        processing_status: "failed",
        processed_at: new Date().toISOString(),
      })
      .eq("id", webhookEventId);

    return NextResponse.json(
      { ok: false, error: "Failed to persist verified order" },
      { status: 500 }
    );
  }

  // 6. Append immutable order_events audit record
  await supabase.from("order_events").insert({
    order_id: upsertedOrder.id,
    event_type: `gumroad.${parsed.resourceName}`,
    event_data: {
      gumroad_sale_id: verifiedSale.saleId,
      payment_status: nextStatus,
      refunded: verifiedSale.refunded,
      disputed: verifiedSale.disputed,
      dispute_won: verifiedSale.disputeWon,
      is_test: parsed.isTest,
      verified_via_api: true,
    },
  });

  // 7. Mark webhook_events processed
  await supabase
    .from("webhook_events")
    .update({
      processing_status: "processed",
      processed_at: new Date().toISOString(),
    })
    .eq("id", webhookEventId);

  return NextResponse.json(
    {
      ok: true,
      status: "processed",
      order_id: upsertedOrder.id,
      payment_status: nextStatus,
    },
    { status: 200 }
  );
}
