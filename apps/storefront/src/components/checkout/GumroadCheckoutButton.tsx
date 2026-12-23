import { buildGumroadCheckoutUrl } from "@/lib/gumroad/checkout";

interface GumroadCheckoutButtonProps {
  permalink: string | null;
  productName: string;
}

export function GumroadCheckoutButton({
  permalink,
  productName,
}: GumroadCheckoutButtonProps) {
  const checkoutUrl = buildGumroadCheckoutUrl(permalink);

  if (!checkoutUrl) {
    return (
      <div className="space-y-3">
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="w-full cursor-not-allowed rounded-xl bg-[#172554]/80 px-5 py-3.5 text-sm font-semibold text-white"
        >
          Gumroad Checkout (Pending Owner Approval)
        </button>
        <p className="rounded-lg bg-[#FAFAF7] p-3 text-xs leading-relaxed text-[#475569] ring-1 ring-[#BFDBFE]/70">
          <strong className="font-semibold text-[#172554]">
            Pre-launch notice:
          </strong>{" "}
          Checkout URLs remain placeholders until the product package and
          Gumroad permalink are approved by the owner.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <a
        href={checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Buy ${productName} via Gumroad Checkout`}
        className="block w-full rounded-xl bg-[#172554] px-5 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] focus-visible:ring-offset-2"
      >
        Buy Complete Edition on Gumroad &rarr;
      </a>
      <p className="text-center text-[11px] text-[#475569]">
        Secure checkout &amp; instant ZIP delivery handled by Gumroad.
      </p>
    </div>
  );
}
