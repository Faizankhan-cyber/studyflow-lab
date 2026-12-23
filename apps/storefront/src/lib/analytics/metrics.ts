export interface AnalyticsOrderInput {
  id: string;
  product_id: string;
  payment_status: "paid" | "refunded" | "disputed" | "pending";
  amount_minor: number;
  currency: string;
}

export interface CurrencyMetrics {
  currency: string;
  totalOrders: number;
  retainedOrders: number;
  refundedOrders: number;
  disputedOrders: number;
  grossSalesMinor: number;
  refundTotalsMinor: number;
  disputedTotalsMinor: number;
  retainedSalesMinor: number;
  averageOrderValueMinor: number | null;
}

export interface AnalyticsSummary {
  totalOrders: number;
  retainedOrders: number;
  refundedOrders: number;
  disputedOrders: number;
  byCurrency: CurrencyMetrics[];
  netPayoutsNote: string;
}

/**
 * Computes Task 09 analytics strictly from real order records:
 * - Separates metrics by currency (never mixes INR and USD).
 * - Distinguishes gross sales from retained sales (excludes refunded & disputed).
 * - Explicitly notes that net payouts (after Gumroad fees & taxes) are unavailable
 *   until Gumroad payout records are synced — never fabricates net payouts.
 * - Returns `averageOrderValueMinor: null` when there are 0 retained orders.
 */
export function computeOrderAnalytics(
  orders: AnalyticsOrderInput[]
): AnalyticsSummary {
  const buckets = new Map<string, CurrencyMetrics>();

  let totalOrders = 0;
  let retainedOrders = 0;
  let refundedOrders = 0;
  let disputedOrders = 0;

  for (const order of orders) {
    const currency = (order.currency || "INR").toUpperCase();
    const amount = Number.isFinite(order.amount_minor) ? order.amount_minor : 0;

    let bucket = buckets.get(currency);
    if (!bucket) {
      bucket = {
        currency,
        totalOrders: 0,
        retainedOrders: 0,
        refundedOrders: 0,
        disputedOrders: 0,
        grossSalesMinor: 0,
        refundTotalsMinor: 0,
        disputedTotalsMinor: 0,
        retainedSalesMinor: 0,
        averageOrderValueMinor: null,
      };
      buckets.set(currency, bucket);
    }

    totalOrders += 1;
    bucket.totalOrders += 1;
    bucket.grossSalesMinor += amount;

    if (order.payment_status === "paid") {
      retainedOrders += 1;
      bucket.retainedOrders += 1;
      bucket.retainedSalesMinor += amount;
    } else if (order.payment_status === "refunded") {
      refundedOrders += 1;
      bucket.refundedOrders += 1;
      bucket.refundTotalsMinor += amount;
    } else if (order.payment_status === "disputed") {
      disputedOrders += 1;
      bucket.disputedOrders += 1;
      bucket.disputedTotalsMinor += amount;
    }
  }

  for (const bucket of buckets.values()) {
    bucket.averageOrderValueMinor =
      bucket.retainedOrders > 0
        ? Math.round(bucket.retainedSalesMinor / bucket.retainedOrders)
        : null;
  }

  return {
    totalOrders,
    retainedOrders,
    refundedOrders,
    disputedOrders,
    byCurrency: Array.from(buckets.values()),
    netPayoutsNote:
      "Gross sales shown are before Gumroad platform fees, payment costs, taxes, and adjustments. Net payouts are unavailable until Gumroad payout reconciliation is enabled.",
  };
}

export function maskEmailForAdminDisplay(email: string | null): string {
  if (!email) return "Unavailable";
  const parts = email.split("@");
  if (parts.length !== 2) return "***";
  const [local, domain] = parts;
  const visible = local.slice(0, 2);
  return `${visible}***@${domain}`;
}
