import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { FAQ_ITEMS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about StudyFlow Lab formats, Gumroad delivery, personal-use licensing, and refunds.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
          Help Centre
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-dm-sans)] text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#475569]">
          Clear answers about what is included, how digital delivery works, and
          what accounts you need.
        </p>
      </div>

      <div className="mt-8">
        <FaqAccordion items={FAQ_ITEMS} />
      </div>

      <div className="mt-10 rounded-2xl border border-[#BFDBFE] bg-white p-6 text-center">
        <p className="text-sm font-semibold text-[#172554]">
          Still have a question?
        </p>
        <p className="mt-1 text-xs text-[#475569]">
          Reach out to us directly and we&apos;ll be glad to help.
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-flex rounded-xl bg-[#172554] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e3a8a]"
        >
          Contact Support
        </Link>
      </div>
    </div>
  );
}
