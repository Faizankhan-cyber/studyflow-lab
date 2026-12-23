import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Refund and support terms for StudyFlow Lab digital products delivered via Gumroad.",
};

export default function RefundPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
        Orders &amp; Support
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-dm-sans)] text-3xl font-bold text-[#172554]">
        Refund Policy
      </h1>
      <p className="mt-2 text-xs text-[#475569]">
        Effective date: December 23, 2026 · StudyFlow Lab (India)
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#475569]">
        <section>
          <h2 className="text-base font-bold text-[#172554]">
            1. Digital Product Nature
          </h2>
          <p className="mt-2">
            Because StudyFlow Lab products are delivered digitally immediately
            upon purchase through Gumroad, please review the full product
            description, previews, and system requirements before completing
            checkout.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#172554]">
            2. Technical Issues &amp; Support First
          </h2>
          <p className="mt-2">
            If you encounter a broken download, corrupted file, or difficulty
            duplicating the Google Sheets or Notion templates, please email{" "}
            <a
              href="mailto:faizankhanex@gmail.com"
              className="font-semibold text-[#172554] underline"
            >
              faizankhanex@gmail.com
            </a>{" "}
            or use our{" "}
            <Link href="/contact" className="font-semibold text-[#172554] underline">
              Contact Support
            </Link>{" "}
            form with your Gumroad receipt reference so we can resolve the issue
            promptly.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#172554]">
            3. Refund Review Process
          </h2>
          <p className="mt-2">
            Refund requests (such as duplicate purchases or unresolved technical
            delivery defects) are verified against the authoritative Gumroad
            transaction record and processed in accordance with applicable law
            and Gumroad&apos;s refund procedures.
          </p>
        </section>
      </div>
    </article>
  );
}
