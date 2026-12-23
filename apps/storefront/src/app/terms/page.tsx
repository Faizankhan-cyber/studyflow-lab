import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms of use and personal-use licensing terms for StudyFlow Lab digital products.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
        Legal &amp; Licensing
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-dm-sans)] text-3xl font-bold text-[#172554]">
        Terms and Conditions
      </h1>
      <p className="mt-2 text-xs text-[#475569]">
        Effective date: December 23, 2026 · StudyFlow Lab (India)
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#475569]">
        <section>
          <h2 className="text-base font-bold text-[#172554]">
            1. Personal-Use Licence
          </h2>
          <p className="mt-2">
            Each purchase of a StudyFlow Lab digital product grants one
            individual buyer a non-exclusive, non-transferable personal-use
            licence. You may download, print, duplicate, and customise the
            resources solely for your own academic planning.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#172554]">
            2. Prohibited Uses
          </h2>
          <p className="mt-2">
            You may not redistribute, share publicly, resell, sublicense, or
            commercially repackage StudyFlow Lab files, templates, or links, nor
            remove copyright or brand notices.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#172554]">
            3. Third-Party Platforms &amp; Compatibility
          </h2>
          <p className="mt-2">
            Using the Google Sheets edition requires a Google account, and using
            the Notion edition requires a Notion account. Checkout and initial
            digital delivery are handled by Gumroad. Third-party platform plans
            and features are governed by those providers&apos; own terms.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#172554]">
            4. No Academic Outcome Guarantees &amp; Contact
          </h2>
          <p className="mt-2">
            StudyFlow Lab provides organisational and study-planning tools. We
            do not guarantee specific grades, examination results, admissions,
            or employment outcomes. For questions regarding these terms, contact{" "}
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
