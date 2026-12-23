import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You",
  description:
    "Next steps for accessing your StudyFlow Lab digital product through Gumroad.",
};

export default function ThankYouPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-[#BFDBFE] bg-white p-8 shadow-sm sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#16A34A]/15 px-3 py-1 text-xs font-semibold text-[#16A34A]">
          Order Next Steps
        </span>
        <h1 className="mt-4 font-[family-name:var(--font-dm-sans)] text-3xl font-bold text-[#172554]">
          Thank you for choosing StudyFlow Lab
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#475569]">
          Your payment receipt and digital download package (
          <code className="rounded bg-[#FAFAF7] px-1.5 py-0.5 text-xs text-[#172554]">
            StudyFlow-Student-Success-Kit.zip
          </code>
          ) are delivered directly by Gumroad to the email address you entered
          during checkout.
        </p>

        <div className="mt-6 rounded-xl border border-[#BFDBFE]/80 bg-[#FAFAF7] p-5">
          <h2 className="text-sm font-bold text-[#172554]">
            Quick-start checklist
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-xs leading-relaxed text-[#475569]">
            <li>
              Open your Gumroad confirmation email and download{" "}
              <strong className="text-[#172554]">
                StudyFlow-Student-Success-Kit.zip
              </strong>
              .
            </li>
            <li>
              Read <strong className="text-[#172554]">START-HERE.pdf</strong>{" "}
              first to choose your preferred edition (PDF, Google Sheets, or
              Notion).
            </li>
            <li>
              For Google Sheets, open the view-only link and select{" "}
              <strong className="text-[#172554]">File &rarr; Make a copy</strong>.
            </li>
            <li>
              For Notion, open the duplication link and click{" "}
              <strong className="text-[#172554]">Duplicate</strong> into your
              workspace.
            </li>
          </ol>
        </div>

        <p className="mt-5 text-xs text-[#475569]">
          Note: Viewing this page is not a payment confirmation. If you do not
          receive your Gumroad receipt email within a few minutes, check your
          spam folder or{" "}
          <Link href="/contact" className="font-semibold text-[#172554] underline">
            contact support
          </Link>
          .
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/products"
            className="rounded-xl bg-[#172554] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e3a8a]"
          >
            Back to Storefront
          </Link>
          <Link
            href="/faq"
            className="rounded-xl border border-[#172554]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#172554] hover:bg-[#BFDBFE]/25"
          >
            Read FAQ
          </Link>
        </div>
      </div>
    </div>
  );
}
