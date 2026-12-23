const PERMALINK_PATTERN = /^[a-zA-Z0-9_-]{1,120}$/;

/**
 * Builds a validated Gumroad checkout URL from a product permalink.
 * Returns null if the permalink is not configured/approved yet so the UI
 * keeps checkout safely disabled until owner approval.
 */
export function buildGumroadCheckoutUrl(
  permalink: string | null | undefined,
  baseUrl = process.env.NEXT_PUBLIC_GUMROAD_CHECKOUT_BASE_URL ??
    "https://gumroad.com/l"
): string | null {
  if (!permalink) return null;
  const trimmed = permalink.trim();
  if (!PERMALINK_PATTERN.test(trimmed)) return null;

  const cleanBase = baseUrl.replace(/\/+$/, "");
  return `${cleanBase}/${encodeURIComponent(trimmed)}`;
}
