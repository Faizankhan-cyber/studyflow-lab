"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/products/the-ultimate-student-success-kit", label: "Student Success Kit" },
  { href: "/blog", label: "Guides" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#BFDBFE]/80 bg-[#FAFAF7]/95 backdrop-blur">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#172554] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-[#C4B5FD]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] focus-visible:ring-offset-2"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#172554] text-sm font-bold text-white"
            aria-hidden="true"
          >
            SF
          </span>
          <span className="flex flex-col">
            <span className="text-base font-bold leading-tight tracking-tight text-[#172554]">
              StudyFlow Lab
            </span>
            <span className="text-[11px] font-medium leading-tight text-[#475569]">
              Academic Productivity
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname?.startsWith(link.href + "/"));
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] ${
                  isActive
                    ? "bg-[#BFDBFE]/50 text-[#172554] font-semibold"
                    : "text-[#475569] hover:bg-[#BFDBFE]/25 hover:text-[#172554]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/#free-challenge"
            className="ml-3 rounded-xl bg-[#172554] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] focus-visible:ring-offset-2"
          >
            Free 7-Day Challenge
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-[#BFDBFE] bg-white p-2 text-[#172554] hover:bg-[#BFDBFE]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#BFDBFE]/80 bg-[#FAFAF7] px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] ${
                    isActive
                      ? "bg-[#BFDBFE]/50 font-semibold text-[#172554]"
                      : "text-[#475569] hover:bg-[#BFDBFE]/25 hover:text-[#172554]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/#free-challenge"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-xl bg-[#172554] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#1e3a8a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554]"
            >
              Free 7-Day Challenge
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
