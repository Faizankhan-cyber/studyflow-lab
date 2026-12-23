import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About StudyFlow Lab",
  description:
    "Learn about StudyFlow Lab's mission to build calm, practical academic productivity systems for college and university students.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
        About StudyFlow Lab
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-dm-sans)] text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl">
        Practical academic systems built for real semesters
      </h1>
      <p className="mt-5 text-base leading-relaxed text-[#475569]">
        StudyFlow Lab creates practical digital tools that help college and
        university students organise academic responsibilities, study
        consistently, and manage their learning journey—without overwhelming
        dashboards or unnecessary subscriptions.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#BFDBFE] bg-white p-6">
          <h2 className="text-lg font-bold text-[#172554]">Our Principles</h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#475569]">
            <li>• Product usefulness comes before website complexity.</li>
            <li>• Consistent terminology across Printable PDF, Google Sheets, and Notion.</li>
            <li>• Honest previews and zero exaggerated grade guarantees.</li>
            <li>• Respect for student privacy and consent-based communication.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-[#BFDBFE] bg-white p-6">
          <h2 className="text-lg font-bold text-[#172554]">Who We Serve</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569]">
            Undergraduate and university students (ages 17–25) in India and
            internationally—including BCA, BBA, BCom, engineering, and other
            programmes—who balance multiple subjects, projects, deadlines, and
            examinations every semester.
          </p>
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-[#BFDBFE] bg-[#FAFAF7] p-6 sm:p-8">
        <h2 className="text-lg font-bold text-[#172554]">
          Start with our flagship system
        </h2>
        <p className="mt-2 text-sm text-[#475569]">
          Inspect every section of The Ultimate Student Success Kit or try our
          free 7-Day Student Productivity Challenge first.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/products/the-ultimate-student-success-kit"
            className="rounded-xl bg-[#172554] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e3a8a]"
          >
            View Student Success Kit
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-[#172554]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#172554] hover:bg-[#BFDBFE]/25"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
