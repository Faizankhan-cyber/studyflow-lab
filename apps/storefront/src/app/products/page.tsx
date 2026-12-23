import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Product Catalogue",
  description:
    "Explore practical digital academic productivity tools from StudyFlow Lab for college and university students.",
};

export default function ProductsCataloguePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
          StudyFlow Lab Catalogue
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-dm-sans)] text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl">
          Practical Digital Tools for Students
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#475569]">
          We start with one focused, high-quality flagship system rather than
          dozens of bloated templates. Every resource is built for real semester
          workflows.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {PRODUCTS.map((product) => (
          <article
            key={product.id}
            className="flex flex-col justify-between rounded-2xl border border-[#BFDBFE] bg-white p-6 shadow-sm sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md bg-[#FAFAF7] px-2.5 py-1 text-xs font-semibold text-[#172554] ring-1 ring-[#BFDBFE]">
                  {product.id}
                </span>
                <span className="rounded-full bg-[#C4B5FD]/35 px-3 py-1 text-xs font-semibold text-[#172554]">
                  Flagship Release
                </span>
              </div>

              <h2 className="mt-4 font-[family-name:var(--font-dm-sans)] text-2xl font-bold text-[#172554]">
                {product.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#475569]">
                {product.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                {product.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {["Printable PDF (A4 & Letter)", "Google Sheets (8 Tabs)", "Notion (6 Databases)"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-[#FAFAF7] px-2.5 py-1 text-xs font-medium text-[#172554] ring-1 ring-[#BFDBFE]/80"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#BFDBFE]/60 pt-5">
              <div>
                <p className="text-xs text-[#475569]">Complete Edition (Indicative)</p>
                <p className="text-xl font-bold text-[#172554]">
                  {product.priceInr}{" "}
                  <span className="text-sm font-normal text-[#475569]">
                    / {product.priceUsd}
                  </span>
                </p>
              </div>
              <Link
                href={`/products/${product.slug}`}
                className="rounded-xl bg-[#172554] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554]"
              >
                View Product Details
              </Link>
            </div>
          </article>
        ))}

        {/* Honest Free Resource Card */}
        <article className="flex flex-col justify-between rounded-2xl border border-dashed border-[#BFDBFE] bg-[#FAFAF7] p-6 sm:p-8">
          <div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#172554] ring-1 ring-[#BFDBFE]">
              Free Starter Resource
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-dm-sans)] text-2xl font-bold text-[#172554]">
              The 7-Day Student Productivity Challenge
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              A focused 7-day academic reset with daily study goals, a simple
              timetable, distraction tracker, daily reflection sheet, and weekly
              progress review.
            </p>
          </div>
          <div className="mt-8 flex items-center justify-between border-t border-[#BFDBFE]/60 pt-5">
            <span className="text-lg font-bold text-[#16A34A]">Free</span>
            <Link
              href="/#free-challenge"
              className="rounded-xl border border-[#172554]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#172554] transition-colors hover:bg-[#BFDBFE]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554]"
            >
              Get Free Challenge
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
