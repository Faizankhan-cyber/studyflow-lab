export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-2xl rounded-2xl border border-[#BFDBFE] bg-white p-8 shadow-sm sm:p-12">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#BFDBFE]/40 px-3 py-1 text-xs font-semibold tracking-wide text-[#172554]">
          <span
            className="h-2 w-2 rounded-full bg-[#16A34A]"
            aria-hidden="true"
          />
          TASK 01 — PROJECT SKELETON READY
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl">
          StudyFlow Lab
        </h1>
        <p className="mt-2 text-lg font-medium text-[#475569]">
          Plan Smarter. Study Better. Achieve More.
        </p>

        <p className="mt-6 text-base leading-relaxed text-[#475569]">
          Local development environment for the StudyFlow Lab storefront and
          flagship product{" "}
          <strong className="font-semibold text-[#172554]">
            SFL-SSK-001 — The Ultimate Student Success Kit
          </strong>{" "}
          (Printable PDF, Google Sheets, and Notion editions).
        </p>

        <div className="mt-8 grid gap-4 border-t border-[#BFDBFE]/60 pt-6 sm:grid-cols-3">
          <div className="rounded-xl bg-[#FAFAF7] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
              Next Task
            </p>
            <p className="mt-1 text-sm font-semibold text-[#172554]">
              Task 02: Product Content
            </p>
          </div>
          <div className="rounded-xl bg-[#FAFAF7] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
              Storefront UI
            </p>
            <p className="mt-1 text-sm font-semibold text-[#172554]">
              Task 03: Design System
            </p>
          </div>
          <div className="rounded-xl bg-[#FAFAF7] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
              Backend &amp; Checkout
            </p>
            <p className="mt-1 text-sm font-semibold text-[#172554]">
              Tasks 04–05 (Not Started)
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
