import { after, NextResponse } from "next/server";
import {
  parseFormUrlEncoded,
  parseGumroadPingParams,
  resolveOrderPaymentStatus,
  type OrderPaymentStatus,
  type ParsedGumroadPing,
} from "@/lib/gumroad/ping";
import {
  normalizePermalinkSlug,
  verifyGumroadSaleViaApi,
  verifyGumroadSellerId,
} from "@/lib/gumroad/verify";
import { createSupabaseServiceClient } from "@/lib/supabase/server";

async function processVerifiedGumroadPing(parsed: ParsedGumroadPing) {
  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    console.error("[gumroad-webhook] Supabase service client not configured");
    return;
  }

  // 1. Idempotent webhook_events insert keyed on (source, event_key)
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
    if (insertErr.code === "23505") {
      const { data: existingEvent } = await supabase
        .from("webhook_events")
        .select("id, processing_status")
        .eq("source", "gumroad")
        .eq("event_key", parsed.eventKey)
        .maybeSingle();

      if (!existingEvent || existingEvent.processing_status === "processed") {
        console.info(`[gumroad-webhook] Duplicate event ignored: ${parsed.eventKey}`);
        return;
      }
      webhookEventId = existingEvent.id as string;
    } else {
      console.error("[gumroad-webhook] Failed to insert webhook_events:", insertErr.code);
      return;
    }
  } else {
    webhookEventId = insertedEvent.id as string;
  }

  // 2. Independent authoritative verification via Gumroad v2 Sales API
  const verification = await verifyGumroadSaleViaApi(parsed.saleId);
  if (!verification.verified || !verification.sale) {
    await supabase
      .from("webhook_events")
      .update({
        processing_status: "unverified",
        processed_at: new Date().toISOString(),
      })
      .eq("id", webhookEventId);
    console.warn(
      `[gumroad-webhook] Unverified sale ${parsed.saleId}: ${verification.reason ?? "unknown"}`
    );
    return;
  }

  const verifiedSale = verification.sale;

  // 3. Match local product against all normalized candidate permalinks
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
    console.error(`[gumroad-webhook] No product permalink found for sale ${parsed.saleId}`);
    return;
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
    console.error(
      `[gumroad-webhook] No matching product for candidates: ${candidates.join(", ")}`
    );
    return;
  }

  // 4. Upsert authoritative order record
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
    console.error("[gumroad-webhook] Failed to upsert order:", orderErr?.code);
    return;
  }

  // 5. Append immutable order_events audit record & mark webhook processed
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

  await supabase
    .from("webhook_events")
    .update({
      processing_status: "processed",
      processed_at: new Date().toISOString(),
    })
    .eq("id", webhookEventId);

  console.info(
    `[gumroad-webhook] Processed ${parsed.eventKey} -> order ${upsertedOrder.id} (${nextStatus})`
  );
}

/**
 * POST /api/webhooks/gumroad
 *
 * Official Gumroad Ping & Resource Subscription handler.
 * Per Gumroad Ping docs ("Your endpoint has 5 seconds to respond. Acknowledge
 * first and do your work afterwards"):
 * - Validates payload & constant-time `seller_id` immediately (<50ms).
 * - Schedules idempotent Supabase persistence + Gumroad v2 Sales API
 *   verification in Next.js `after()` so Gumroad never times out.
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

  // Constant-time seller_id verification before acknowledging
  if (!verifyGumroadSellerId(parsed.sellerId)) {
    return NextResponse.json(
      { ok: false, error: "Seller verification failed" },
      { status: 401 }
    );
  }

  // Acknowledge immediately (<5s Gumroad SLA) and run API verification + DB writes in after()
  after(async () => {
    try {
      await processVerifiedGumroadPing(parsed);
    } catch (err) {
      console.error(
        "[gumroad-webhook] Unhandled error in after():",
        err instanceof Error ? err.message : "unknown"
      );
    }
  });

  return NextResponse.json(
    { ok: true, status: "accepted", event_key: parsed.eventKey },
    { status: 200 }
  );
}
