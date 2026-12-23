import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#BFDBFE]/80 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554]"
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#172554] text-xs font-bold text-white"
                aria-hidden="true"
              >
                SF
              </span>
              <span className="text-base font-bold text-[#172554]">
                StudyFlow Lab
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Plan Smarter. Study Better. Achieve More. Practical academic
              productivity tools for college and university students.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#172554]">
              Storefront
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#475569]">
              <li>
                <Link href="/products" className="hover:text-[#172554] focus:outline-none focus-visible:underline">
                  Product Catalogue
                </Link>
              </li>
              <li>
                <Link
                  href="/products/the-ultimate-student-success-kit"
                  className="hover:text-[#172554] focus:outline-none focus-visible:underline"
                >
                  The Ultimate Student Success Kit
                </Link>
              </li>
              <li>
                <Link href="/#free-challenge" className="hover:text-[#172554] focus:outline-none focus-visible:underline">
                  Free 7-Day Challenge
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#172554] focus:outline-none focus-visible:underline">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#172554]">
              Company
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#475569]">
              <li>
                <Link href="/about" className="hover:text-[#172554] focus:outline-none focus-visible:underline">
                  About StudyFlow Lab
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#172554] focus:outline-none focus-visible:underline">
                  Contact &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#172554]">
              Policies
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#475569]">
              <li>
                <Link href="/privacy" className="hover:text-[#172554] focus:outline-none focus-visible:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#172554] focus:outline-none focus-visible:underline">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-[#172554] focus:outline-none focus-visible:underline">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#BFDBFE]/60 pt-6 text-xs text-[#475569] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 StudyFlow Lab. All rights reserved.</p>
          <p>
            Checkout &amp; digital delivery powered by Gumroad (pre-launch storefront preview).
          </p>
        </div>
      </div>
    </footer>
  );
}
