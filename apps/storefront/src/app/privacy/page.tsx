import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How StudyFlow Lab collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
        Legal &amp; Privacy
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-dm-sans)] text-3xl font-bold text-[#172554]">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-[#475569]">
        Effective date: December 23, 2026 · StudyFlow Lab (India)
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#475569]">
        <section>
          <h2 className="text-base font-bold text-[#172554]">
            1. Data Minimisation
          </h2>
          <p className="mt-2">
            StudyFlow Lab (operated by Faizan Khan, India) collects only the
            minimum personal information needed to deliver digital products,
            provide customer support, maintain transaction records, and send
            marketing emails when you explicitly opt in.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#172554]">
            2. Checkout &amp; Payment Data
          </h2>
          <p className="mt-2">
            Payments and initial digital file delivery are processed by Gumroad.
            StudyFlow Lab does not store your payment card numbers. We receive
            only the transaction metadata required for order accounting,
            refunds, and customer support.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#172554]">
            3. Marketing Consent &amp; Unsubscribing
          </h2>
          <p className="mt-2">
            Purchasing a product does not automatically subscribe you to
            promotional emails. Marketing emails (such as the Free 7-Day Student
            Productivity Challenge and study tips) are sent only with your
            explicit, recorded consent. Every marketing email includes a direct
            unsubscribe option, and you may opt out anytime at{" "}
            <a
              href="/unsubscribe"
              className="font-semibold text-[#172554] underline"
            >
              /unsubscribe
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#172554]">
            4. Data Protection, Retention &amp; Contact
          </h2>
          <p className="mt-2">
            Customer records are protected with access controls and Row Level
            Security. To request access to or deletion of your non-mandatory
            personal records, email us at{" "}
            <a
              href="mailto:faizankhanex@gmail.com"
              className="font-semibold text-[#172554] underline"
            >
              faizankhanex@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
