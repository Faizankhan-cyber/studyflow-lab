import Link from "next/link";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { ChallengeSignupForm } from "@/components/forms/ChallengeSignupForm";
import { KitPreviewTabs } from "@/components/previews/KitPreviewTabs";
import { FAQ_ITEMS, FLAGSHIP_PRODUCT } from "@/lib/products";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#BFDBFE]/70 bg-gradient-to-b from-[#FAFAF7] to-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#C4B5FD]/35 px-3.5 py-1 text-xs font-semibold text-[#172554]">
              Built for college &amp; university students
            </span>
            <h1 className="mt-5 font-[family-name:var(--font-dm-sans)] text-4xl font-bold tracking-tight text-[#172554] sm:text-5xl">
              Plan Smarter. Study Better. Achieve More.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#475569]">
              StudyFlow Lab creates practical academic productivity systems that
              help you organise your semester, stay ahead of assignment
              deadlines, prepare for exams, and review your progress—available
              in{" "}
              <strong className="font-semibold text-[#172554]">
                Printable PDF, Google Sheets, and Notion
              </strong>
              .
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={`/products/${FLAGSHIP_PRODUCT.slug}`}
                className="rounded-xl bg-[#172554] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] focus-visible:ring-offset-2"
              >
                Explore the Student Success Kit
              </Link>
              <Link
                href="#free-challenge"
                className="rounded-xl border border-[#172554]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#172554] transition-colors hover:bg-[#BFDBFE]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] focus-visible:ring-offset-2"
              >
                Start the Free 7-Day Challenge
              </Link>
            </div>
            <p className="mt-4 text-xs text-[#475569]">
              One-time purchase · No subscription required · Works with free
              Google &amp; Notion accounts
            </p>
          </div>
        </div>
      </section>

      {/* Featured Product Card */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
              Flagship Product · {FLAGSHIP_PRODUCT.id}
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-dm-sans)] text-2xl font-bold text-[#172554] sm:text-3xl">
              {FLAGSHIP_PRODUCT.name}
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-[#172554] underline decoration-[#C4B5FD] decoration-2 underline-offset-4 hover:text-[#1e3a8a]"
          >
            View full catalogue &rarr;
          </Link>
        </div>

        <div className="mt-8 grid gap-6 rounded-2xl border border-[#BFDBFE] bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <span className="inline-flex rounded-full bg-[#BFDBFE]/50 px-3 py-1 text-xs font-semibold text-[#172554]">
              Complete Edition — PDF + Google Sheets + Notion + AI Prompt Toolkit
            </span>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              {FLAGSHIP_PRODUCT.description}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Plan your academic year, semester, month, week & day",
                "Track every subject syllabus, chapter & difficult topic",
                "Manage assignment deadlines with clear status & priorities",
                "Prepare for exams with revision trackers & mock analysis",
                "Record marks, build daily study habits & run weekly resets",
                "Consistent terminology across PDF, Sheets, and Notion",
              ].map((benefit) => (
                <div key={benefit} className="flex items-start gap-2.5 text-sm text-[#172554]">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#16A34A]"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#BFDBFE]/80 bg-[#FAFAF7] p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Indicative Launch Price
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-[#172554]">
                  {FLAGSHIP_PRODUCT.priceInr}
                </span>
                <span className="text-sm font-medium text-[#475569]">
                  / {FLAGSHIP_PRODUCT.priceUsd}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                One-time personal-use licence. Instant digital delivery via
                Gumroad once launched.
              </p>
            </div>
            <div className="mt-6 space-y-2.5">
              <Link
                href={`/products/${FLAGSHIP_PRODUCT.slug}`}
                className="block w-full rounded-xl bg-[#172554] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554]"
              >
                See Full Details &amp; Pricing
              </Link>
              <p className="text-center text-[11px] text-[#475569]">
                Secure checkout &amp; instant ZIP delivery via Gumroad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Three Formats Explained */}
      <section className="border-y border-[#BFDBFE]/70 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
              Choose How You Work
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-dm-sans)] text-2xl font-bold text-[#172554] sm:text-3xl">
              Three complementary editions, one clear system
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Use whichever edition fits your study style—or combine them across
              the semester without re-learning different labels or workflows.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#BFDBFE] bg-[#FAFAF7] p-6">
              <span className="inline-flex rounded-lg bg-[#172554] px-2.5 py-1 text-xs font-semibold text-white">
                Edition A · Printable PDF
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#172554]">
                Paper &amp; Tablet Planning
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Approximately 55–70 structured pages in both A4 and US Letter,
                searchable with clickable section navigation and a low-ink
                printing option.
              </p>
            </div>

            <div className="rounded-2xl border border-[#BFDBFE] bg-[#FAFAF7] p-6">
              <span className="inline-flex rounded-lg bg-[#172554] px-2.5 py-1 text-xs font-semibold text-white">
                Edition B · Google Sheets
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#172554]">
                Automated Trackers &amp; Dashboard
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Eight connected worksheets with dropdowns, protected formulas,
                overdue conditional formatting, a clean master template, and a
                fictional demo copy.
              </p>
            </div>

            <div className="rounded-2xl border border-[#BFDBFE] bg-[#FAFAF7] p-6">
              <span className="inline-flex rounded-lg bg-[#172554] px-2.5 py-1 text-xs font-semibold text-white">
                Edition C · Notion
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#172554]">
                Academic Command Centre
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Six relational databases (Subjects, Tasks, Study Sessions,
                Exams, Grades, Habits) arranged in a calm, beginner-friendly
                dashboard with reusable templates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Product Previews */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
            Transparent Previews
          </p>
          <h2 className="mt-1 font-[family-name:var(--font-dm-sans)] text-2xl font-bold text-[#172554] sm:text-3xl">
            Inspect every section, tab, and database before you buy
          </h2>
        </div>
        <KitPreviewTabs />
      </section>

      {/* Free 7-Day Student Productivity Challenge */}
      <section
        id="free-challenge"
        className="border-y border-[#BFDBFE]/70 bg-[#BFDBFE]/20"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#172554] ring-1 ring-[#BFDBFE]">
                Free Resource
              </span>
              <h2 className="mt-4 font-[family-name:var(--font-dm-sans)] text-2xl font-bold text-[#172554] sm:text-3xl">
                The 7-Day Student Productivity Challenge
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Want to test our study framework before buying the full kit?
                Start with a focused 7-day reset designed for busy college
                weeks.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[#172554]">
                {[
                  "Daily study goals sheet",
                  "Simple weekly timetable",
                  "Distraction tracker & audit",
                  "Daily reflection prompt sheet",
                  "End-of-week progress review",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span
                      className="h-2 w-2 rounded-full bg-[#16A34A]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#BFDBFE] bg-white p-6 shadow-sm sm:p-8">
              <ChallengeSignupForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
            Questions &amp; Answers
          </p>
          <h2 className="mt-1 font-[family-name:var(--font-dm-sans)] text-2xl font-bold text-[#172554] sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>
        <FaqAccordion items={FAQ_ITEMS} />
        <div className="mt-6 text-center">
          <Link
            href="/faq"
            className="text-sm font-semibold text-[#172554] underline decoration-[#C4B5FD] decoration-2 underline-offset-4 hover:text-[#1e3a8a]"
          >
            Read full FAQ &amp; support details &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
