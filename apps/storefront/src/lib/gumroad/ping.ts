export type GumroadResourceName =
  | "sale"
  | "refund"
  | "dispute"
  | "dispute_won"
  | "unknown";

export type OrderPaymentStatus = "paid" | "refunded" | "disputed" | "pending";

export interface ParsedGumroadPing {
  saleId: string;
  sellerId: string;
  resourceName: GumroadResourceName;
  eventKey: string;
  permalink: string | null;
  buyerEmail: string | null;
  priceMinor: number;
  currency: string;
  purchasedAt: string | null;
  isTest: boolean;
  refunded: boolean;
  disputed: boolean;
  disputeWon: boolean;
  raw: Record<string, string>;
}

const KNOWN_RESOURCES = new Set<GumroadResourceName>([
  "sale",
  "refund",
  "dispute",
  "dispute_won",
]);

function parseBool(value: string | undefined): boolean {
  if (!value) return false;
  const v = value.trim().toLowerCase();
  return v === "true" || v === "1" || v === "yes";
}

function normalizeCurrency(raw: string | undefined): string {
  if (!raw) return "USD";
  const cleaned = raw.trim().toUpperCase();
  if (cleaned === "₹" || cleaned === "INR") return "INR";
  if (cleaned === "$" || cleaned === "USD") return "USD";
  if (cleaned === "€" || cleaned === "EUR") return "EUR";
  if (cleaned === "£" || cleaned === "GBP") return "GBP";
  return cleaned.slice(0, 8);
}

/**
 * Parses an incoming Gumroad Ping body (application/x-www-form-urlencoded or JSON)
 * into a structured payload.
 *
 * Per official Gumroad Ping docs (https://gumroad.com/ping):
 * - Deduplicate on `sale_id` + `resource_name`, never `sale_id` alone,
 *   because refund/dispute notifications reuse the original `sale_id`.
 */
export function parseGumroadPingParams(
  params: Record<string, string>
): ParsedGumroadPing | null {
  const saleId = (params.sale_id ?? "").trim();
  const sellerId = (params.seller_id ?? "").trim();

  if (!saleId || !sellerId) {
    return null;
  }

  const rawResource = (params.resource_name ?? "sale").trim().toLowerCase();
  const resourceName: GumroadResourceName = KNOWN_RESOURCES.has(
    rawResource as GumroadResourceName
  )
    ? (rawResource as GumroadResourceName)
    : "unknown";

  const priceNum = Number.parseInt(params.price ?? "0", 10);
  const priceMinor = Number.isFinite(priceNum) && priceNum >= 0 ? priceNum : 0;

  return {
    saleId,
    sellerId,
    resourceName,
    eventKey: `${resourceName}:${saleId}`,
    permalink: (params.permalink ?? params.short_product_id ?? "").trim() || null,
    buyerEmail: (params.email ?? "").trim().toLowerCase() || null,
    priceMinor,
    currency: normalizeCurrency(params.currency ?? params.currency_symbol),
    purchasedAt: (params.sale_timestamp ?? "").trim() || null,
    isTest: parseBool(params.test),
    refunded: parseBool(params.refunded) || resourceName === "refund",
    disputed: parseBool(params.disputed) || resourceName === "dispute",
    disputeWon: parseBool(params.dispute_won) || resourceName === "dispute_won",
    raw: params,
  };
}

export function parseFormUrlEncoded(body: string): Record<string, string> {
  const sp = new URLSearchParams(body);
  const result: Record<string, string> = {};
  for (const [key, value] of sp.entries()) {
    result[key] = value;
  }
  return result;
}

/**
 * Maps an authoritative Gumroad sale state to StudyFlow's `orders.payment_status`.
 */
export function deriveOrderPaymentStatus(input: {
  refunded: boolean;
  disputed: boolean;
  disputeWon: boolean;
  resourceName?: GumroadResourceName;
}): OrderPaymentStatus {
  if (input.refunded || input.resourceName === "refund") {
    return "refunded";
  }
  if ((input.disputed || input.resourceName === "dispute") && !input.disputeWon) {
    return "disputed";
  }
  return "paid";
}

/**
 * Protects against out-of-order Gumroad Ping delivery (e.g. a `refund` ping
 * arriving before a delayed `sale` ping). When `isAuthoritativeApi` is true,
 * the live Gumroad `/v2/sales/{id}` API response wins; otherwise terminal
 * states (`refunded`, `disputed`) are never regressed to `paid`.
 */
export function resolveOrderPaymentStatus(
  existingStatus: OrderPaymentStatus | null,
  incomingStatus: OrderPaymentStatus,
  isAuthoritativeApi: boolean
): OrderPaymentStatus {
  if (isAuthoritativeApi || !existingStatus) {
    return incomingStatus;
  }
  if (existingStatus === "refunded") {
    return "refunded";
  }
  if (existingStatus === "disputed" && incomingStatus === "paid") {
    return "disputed";
  }
  return incomingStatus;
}
