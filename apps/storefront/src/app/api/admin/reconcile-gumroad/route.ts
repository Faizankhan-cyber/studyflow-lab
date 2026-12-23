import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/auth/admin";
import { verifyGumroadSaleViaApi } from "@/lib/gumroad/verify";
import { createSupabaseServiceClient } from "@/lib/supabase/server";

/**
 * POST /api/admin/reconcile-gumroad
 *
 * Server-side admin-only reconciliation endpoint.
 * Re-fetches an authoritative sale directly from Gumroad's v2 Sales API
 * (`GET /v2/sales/{sale_id}`) and reconciles `public.orders` + `public.order_events`.
 * Use when a Ping delivery was dropped, unverified, or needs manual audit.
 */
export async function POST(request: Request) {
  const adminCheck = await verifyAdminRequest(
    request.headers.get("authorization")
  );
  if (!adminCheck.authorized) {
    return NextResponse.json(
      { ok: false, error: adminCheck.reason ?? "Unauthorized" },
      { status: 403 }
    );
  }

  let saleId = "";
  try {
    const body = (await request.json()) as { sale_id?: string };
    saleId = (body?.sale_id ?? "").trim();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body; expected { sale_id }" },
      { status: 400 }
    );
  }

  if (!saleId) {
    return NextResponse.json(
      { ok: false, error: "sale_id is required" },
      { status: 400 }
    );
  }

  const verification = await verifyGumroadSaleViaApi(saleId);
  if (!verification.verified || !verification.sale) {
    return NextResponse.json(
      {
        ok: false,
        error: verification.reason ?? "Sale could not be verified via Gumroad API",
      },
      { status: 502 }
    );
  }

  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: "Database service client is not configured" },
      { status: 503 }
    );
  }

  const sale = verification.sale;
  if (sale.candidatePermalinks.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Verified Gumroad sale has no product_permalink" },
      { status: 422 }
    );
  }

  const { data: productRows } = await supabase
    .from("products")
    .select("id")
    .in("gumroad_permalink", sale.candidatePermalinks)
    .limit(1);

  const productRow = productRows?.[0] ?? null;

  if (!productRow) {
    return NextResponse.json(
      {
        ok: false,
        error: `No local product matches gumroad_permalink (${sale.candidatePermalinks.join(", ")})`,
      },
      { status: 422 }
    );
  }

  const { data: orderRow, error: upsertErr } = await supabase
    .from("orders")
    .upsert(
      {
        product_id: productRow.id,
        gumroad_sale_id: sale.saleId,
        buyer_email: sale.buyerEmail,
        payment_status: sale.paymentStatus,
        amount_minor: sale.priceMinor,
        currency: sale.currency,
        purchased_at: sale.purchasedAt ?? new Date().toISOString(),
      },
      { onConflict: "gumroad_sale_id" }
    )
    .select("id, payment_status")
    .single();

  if (upsertErr || !orderRow) {
    return NextResponse.json(
      { ok: false, error: "Failed to reconcile order record" },
      { status: 500 }
    );
  }

  await supabase.from("order_events").insert({
    order_id: orderRow.id,
    event_type: "gumroad.admin_reconcile",
    event_data: {
      reconciled_by: adminCheck.email,
      gumroad_sale_id: sale.saleId,
      payment_status: sale.paymentStatus,
      refunded: sale.refunded,
      disputed: sale.disputed,
      dispute_won: sale.disputeWon,
    },
  });

  return NextResponse.json({
    ok: true,
    order_id: orderRow.id,
    gumroad_sale_id: sale.saleId,
    payment_status: orderRow.payment_status,
  });
}
