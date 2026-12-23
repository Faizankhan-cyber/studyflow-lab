import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KitPreviewTabs } from "@/components/previews/KitPreviewTabs";
import { getProductBySlug, PRODUCTS } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${product.name} (${product.id})`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#475569]">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[#172554] hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/products" className="hover:text-[#172554] hover:underline">
              Products
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-[#172554]" aria-current="page">
            {product.id}
          </li>
        </ol>
      </nav>

      {/* Product Header & Checkout Box */}
      <section className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <span className="inline-flex rounded-md bg-[#BFDBFE]/50 px-2.5 py-1 text-xs font-semibold text-[#172554]">
            Product ID: {product.id}
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-dm-sans)] text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-[#475569]">
            {product.subtitle}
          </p>
          <p className="mt-5 text-base leading-relaxed text-[#475569]">
            {product.description}
          </p>

          <div className="mt-6 rounded-xl border border-[#BFDBFE]/80 bg-white p-5">
            <h2 className="text-sm font-bold text-[#172554]">
              Who this kit is built for
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#475569]">
              {product.targetAudience.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#16A34A]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Purchase / Gumroad Placeholder Box */}
        <aside className="flex flex-col justify-between rounded-2xl border border-[#BFDBFE] bg-white p-6 shadow-sm">
          <div>
            <span className="inline-flex rounded-full bg-[#C4B5FD]/40 px-3 py-1 text-xs font-semibold text-[#172554]">
              Complete Edition (Launch Focus)
            </span>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-[#172554]">
                {product.priceInr}
              </span>
              <span className="text-sm font-medium text-[#475569]">
                / {product.priceUsd} indicative
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#475569]">
              Includes Printable PDF (A4 &amp; US Letter), Google Sheets
              template, Notion Academic Command Centre, AI Study Prompt Toolkit,
              and Start-Here Guide.
            </p>

            <div className="mt-6 space-y-3">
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
                Gumroad listing are approved in Task 05.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2 border-t border-[#BFDBFE]/60 pt-4 text-xs text-[#475569]">
            <p>
              <strong className="text-[#172554]">Delivery:</strong> Instant ZIP
              download via Gumroad after payment.
            </p>
            <p>
              <strong className="text-[#172554]">Licence:</strong> Single-user
              personal-use licence (no resale or redistribution).
            </p>
            <p>
              <strong className="text-[#172554]">Support &amp; Refunds:</strong>{" "}
              See our{" "}
              <Link href="/refund-policy" className="font-semibold text-[#172554] underline">
                Refund Policy
              </Link>{" "}
              or{" "}
              <Link href="/contact" className="font-semibold text-[#172554] underline">
                Contact Support
              </Link>
              .
            </p>
          </div>
        </aside>
      </section>

      {/* Previews */}
      <section className="mt-14">
        <h2 className="mb-5 font-[family-name:var(--font-dm-sans)] text-2xl font-bold text-[#172554]">
          What&apos;s Inside the Complete Package
        </h2>
        <KitPreviewTabs />
      </section>

      {/* Indicative Pricing Tiers */}
      <section className="mt-14">
        <h2 className="font-[family-name:var(--font-dm-sans)] text-2xl font-bold text-[#172554]">
          Proposed Editions &amp; Indicative Pricing
        </h2>
        <p className="mt-2 text-sm text-[#475569]">
          International prices are indicative and subject to Gumroad platform
          fees, taxes, and buyer payment options. Launch validation focuses on
          the Complete Edition first.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {product.pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 ${
                tier.highlighted
                  ? "border-[#172554] bg-white shadow-sm ring-1 ring-[#172554]/15"
                  : "border-[#BFDBFE] bg-[#FAFAF7]"
              }`}
            >
              <div>
                {tier.badge && (
                  <span className="mb-3 inline-flex rounded-full bg-[#C4B5FD]/40 px-3 py-1 text-xs font-semibold text-[#172554]">
                    {tier.badge}
                  </span>
                )}
                <h3 className="text-lg font-bold text-[#172554]">{tier.name}</h3>
                <p className="mt-1 text-xs text-[#475569]">{tier.summary}</p>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-[#172554]">
                    {tier.priceInr}
                  </span>
                  <span className="text-xs text-[#475569]">/ {tier.priceUsd}</span>
                </div>
                <ul className="mt-5 space-y-2 text-xs text-[#475569]">
                  {tier.included.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span
                        className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#16A34A]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* System Requirements & Licence Summary */}
      <section className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#BFDBFE] bg-white p-6">
          <h2 className="text-lg font-bold text-[#172554]">
            System Requirements
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            {product.systemRequirements.map((req) => (
              <div key={req.format}>
                <dt className="font-semibold text-[#172554]">{req.format}</dt>
                <dd className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                  {req.requirement}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-2xl border border-[#BFDBFE] bg-white p-6">
          <h2 className="text-lg font-bold text-[#172554]">
            Personal-Use Licence Summary
          </h2>
          <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#475569]">
            <li>• One purchase grants one individual a personal-use licence.</li>
            <li>• You may print, duplicate, and customise files for your own study use.</li>
            <li>• Redistribution, sharing templates publicly, resale, or commercial repackaging is prohibited.</li>
            <li>• Copyright and StudyFlow Lab brand notices must remain intact.</li>
            <li>• This product helps organise academic work; it does not guarantee grades or exam outcomes.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
