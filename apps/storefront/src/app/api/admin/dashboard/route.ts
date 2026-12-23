import { NextResponse } from "next/server";
import {
  computeOrderAnalytics,
  maskEmailForAdminDisplay,
  type AnalyticsOrderInput,
} from "@/lib/analytics/metrics";
import { verifyAdminRequest } from "@/lib/auth/admin";
import { createSupabaseServiceClient } from "@/lib/supabase/server";

/**
 * GET /api/admin/dashboard
 *
 * Server-side admin-only data endpoint backing Task 06 (Admin Dashboard)
 * and Task 09 (Analytics).
 * - Requires verified admin Bearer JWT (`verifyAdminRequest`).
 * - Returns real Supabase records only (never fabricated numbers).
 * - Masks buyer emails by default to minimise PII exposure.
 */
export async function GET(request: Request) {
  const adminCheck = await verifyAdminRequest(
    request.headers.get("authorization")
  );
  if (!adminCheck.authorized) {
    return NextResponse.json(
      { ok: false, error: adminCheck.reason ?? "Unauthorized" },
      { status: 403 }
    );
  }

  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: "Supabase service client is not configured" },
      { status: 503 }
    );
  }

  const [
    productsRes,
    ordersRes,
    ticketsRes,
    campaignsRes,
    subsRes,
    webhooksRes,
  ] = await Promise.all([
    supabase
      .from("products")
      .select("id, product_code, slug, name, status, gumroad_permalink, price_minor, currency, updated_at")
      .order("created_at", { ascending: false }),
    supabase
      .from("orders")
      .select("id, product_id, gumroad_sale_id, buyer_email, payment_status, amount_minor, currency, purchased_at")
      .order("purchased_at", { ascending: false })
      .limit(100),
    supabase
      .from("support_tickets")
      .select("id, email, subject, status, created_at")
      .order("created_at", { ascending: false })
      .limit(50),
    supabase
      .from("campaigns")
      .select("id, slug, name, channel, utm_campaign, status, created_at")
      .order("created_at", { ascending: false }),
    supabase
      .from("email_subscriptions")
      .select("id, source, consented_at, unsubscribed_at"),
    supabase
      .from("webhook_events")
      .select("id, source, event_key, processing_status, received_at")
      .order("received_at", { ascending: false })
      .limit(25),
  ]);

  const rawOrders = (ordersRes.data ?? []) as Array<
    AnalyticsOrderInput & {
      gumroad_sale_id: string;
      buyer_email: string | null;
      purchased_at: string | null;
    }
  >;

  const analytics = computeOrderAnalytics(rawOrders);
  const subs = subsRes.data ?? [];
  const activeSubscribers = subs.filter(
    (s) => s.consented_at && !s.unsubscribed_at
  ).length;

  return NextResponse.json({
    ok: true,
    admin: { email: adminCheck.email, role: adminCheck.role },
    overview: {
      totalProducts: (productsRes.data ?? []).length,
      totalOrders: analytics.totalOrders,
      retainedOrders: analytics.retainedOrders,
      openSupportTickets: (ticketsRes.data ?? []).filter(
        (t) => t.status === "open" || t.status === "in_progress"
      ).length,
      activeSubscribers,
    },
    analytics,
    products: productsRes.data ?? [],
    orders: rawOrders.map((o) => ({
      id: o.id,
      gumroad_sale_id: o.gumroad_sale_id,
      buyer_email_masked: maskEmailForAdminDisplay(o.buyer_email),
      payment_status: o.payment_status,
      amount_minor: o.amount_minor,
      currency: o.currency,
      purchased_at: o.purchased_at,
    })),
    supportTickets: (ticketsRes.data ?? []).map((t) => ({
      id: t.id,
      email_masked: maskEmailForAdminDisplay(t.email as string | null),
      subject: t.subject,
      status: t.status,
      created_at: t.created_at,
    })),
    campaigns: campaignsRes.data ?? [],
    recentWebhooks: webhooksRes.data ?? [],
  });
}
