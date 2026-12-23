import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Support",
  description:
    "Get help with StudyFlow Lab templates, downloads, orders, or product feedback.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
          Support &amp; Inquiries
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-dm-sans)] text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl">
          Contact StudyFlow Lab
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#475569]">
          Have a question about system requirements, template duplication, or an
          order? Send us a message below or check our{" "}
          <Link href="/faq" className="font-semibold text-[#172554] underline">
            FAQ page
          </Link>{" "}
          first.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ContactForm />
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-[#BFDBFE] bg-white p-5">
            <h2 className="text-sm font-bold text-[#172554]">Direct Email</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#475569]">
              You can also email StudyFlow Lab support directly at{" "}
              <a
                href="mailto:faizankhanex@gmail.com"
                className="font-semibold text-[#172554] underline"
              >
                faizankhanex@gmail.com
              </a>
              .
            </p>
          </div>
          <div className="rounded-2xl border border-[#BFDBFE] bg-white p-5">
            <h2 className="text-sm font-bold text-[#172554]">
              Before You Message
            </h2>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#475569]">
              <li>
                • For Gumroad download issues, include the email address used at
                checkout and your Gumroad receipt reference.
              </li>
              <li>
                • For Google Sheets access, remember to click{" "}
                <strong className="text-[#172554]">File &rarr; Make a copy</strong>{" "}
                from the view-only master link.
              </li>
              <li>
                • Review our{" "}
                <Link href="/refund-policy" className="font-semibold text-[#172554] underline">
                  Refund Policy
                </Link>{" "}
                for digital order terms.
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
