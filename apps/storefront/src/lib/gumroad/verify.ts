import "server-only";
import { timingSafeEqual } from "node:crypto";
import {
  deriveOrderPaymentStatus,
  type OrderPaymentStatus,
} from "@/lib/gumroad/ping";

export interface AuthoritativeGumroadSale {
  saleId: string;
  sellerId: string | null;
  permalink: string | null;
  buyerEmail: string | null;
  priceMinor: number;
  currency: string;
  purchasedAt: string | null;
  refunded: boolean;
  disputed: boolean;
  disputeWon: boolean;
  paymentStatus: OrderPaymentStatus;
  rawSale: Record<string, unknown>;
}

export interface GumroadVerificationResult {
  verified: boolean;
  sale?: AuthoritativeGumroadSale;
  reason?: string;
}

/**
 * Constant-time seller_id comparison against server-side GUMROAD_SELLER_ID.
 */
export function verifyGumroadSellerId(incomingSellerId: string): boolean {
  const expected = (process.env.GUMROAD_SELLER_ID ?? "").trim();
  const actual = incomingSellerId.trim();
  if (!expected || !actual) return false;

  const a = Buffer.from(actual, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

/**
 * Independently verifies a Gumroad sale via Gumroad's documented v2 Sales API:
 *   GET https://api.gumroad.com/v2/sales/{id}
 *   Authorization: Bearer <GUMROAD_ACCESS_TOKEN> (requires `view_sales` scope)
 *
 * Per Section 7.3 & official Gumroad Ping docs:
 * Treat a Ping as a trigger, not the source of truth. If the sale cannot be
 * verified via the API, return `verified: false` so unverified payloads are
 * NEVER treated as authoritative.
 */
export async function verifyGumroadSaleViaApi(
  saleId: string,
  fetchImpl: typeof fetch = fetch
): Promise<GumroadVerificationResult> {
  const accessToken = (process.env.GUMROAD_ACCESS_TOKEN ?? "").trim();
  if (!accessToken) {
    return {
      verified: false,
      reason: "GUMROAD_ACCESS_TOKEN is not configured on the server",
    };
  }

  const cleanId = saleId.trim();
  if (!cleanId) {
    return { verified: false, reason: "Missing sale_id" };
  }

  try {
    const res = await fetchImpl(
      `https://api.gumroad.com/v2/sales/${encodeURIComponent(cleanId)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/json",
        },
        cache: "no-store",
      }
    );

    if (!res.ok) {
      return {
        verified: false,
        reason: `Gumroad Sales API returned HTTP ${res.status}`,
      };
    }

    const data = (await res.json()) as {
      success?: boolean;
      sale?: Record<string, unknown>;
    };

    if (!data?.success || !data.sale) {
      return {
        verified: false,
        reason: "Gumroad Sales API did not confirm the sale",
      };
    }

    const s = data.sale;
    const refunded = Boolean(s.refunded);
    const disputed = Boolean(s.disputed);
    const disputeWon = Boolean(s.dispute_won);
    const rawPrice = Number(s.price ?? 0);
    const priceMinor =
      Number.isFinite(rawPrice) && rawPrice >= 0 ? Math.round(rawPrice) : 0;

    const currencyRaw = String(
      s.currency_symbol ?? s.currency ?? "USD"
    ).toUpperCase();
    const currency =
      currencyRaw === "₹"
        ? "INR"
        : currencyRaw === "$"
          ? "USD"
          : currencyRaw.slice(0, 8);

    return {
      verified: true,
      sale: {
        saleId: String(s.id ?? cleanId),
        sellerId: s.seller_id ? String(s.seller_id) : null,
        permalink: s.product_permalink ? String(s.product_permalink) : null,
        buyerEmail: s.email ? String(s.email).trim().toLowerCase() : null,
        priceMinor,
        currency,
        purchasedAt: s.created_at ? String(s.created_at) : null,
        refunded,
        disputed,
        disputeWon,
        paymentStatus: deriveOrderPaymentStatus({
          refunded,
          disputed,
          disputeWon,
        }),
        rawSale: s,
      },
    };
  } catch (err) {
    return {
      verified: false,
      reason:
        err instanceof Error
          ? `Gumroad verification error: ${err.message}`
          : "Unknown Gumroad verification error",
    };
  }
}
