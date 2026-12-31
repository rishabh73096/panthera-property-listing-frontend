'use client';

import { useState } from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/common/BrandLogo';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Featured', href: '/#featured' },
  { label: 'Properties', href: '/properties' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact' },
];

interface HeaderProps {
  overlay?: boolean;
}

export default function Header({ overlay = false }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const headerClass = overlay
    ? 'relative z-20 border-b border-white/20'
    : 'sticky top-0 z-40 border-b border-[#e6e2da] bg-[#faf9f6]/95 backdrop-blur-md';

  const navLinkClass = overlay
    ? 'text-xs font-medium tracking-wide text-white/90 transition hover:text-white'
    : 'text-xs font-medium tracking-wide text-[#4a4945] transition hover:text-[#b56b45]';

  const ctaClass = overlay
    ? 'hidden items-center gap-2 rounded-md border border-white/30 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/95 backdrop-blur-xs transition hover:bg-white/20 sm:inline-flex'
    : 'hidden items-center gap-2 rounded-md bg-[#b56b45] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#9f5b38] md:inline-flex';

  const mobileButtonClass = overlay
    ? 'inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/30 bg-white/10 text-white md:hidden'
    : 'inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#dedad0] bg-white text-[#1a1a18] md:hidden';

  const mobileDrawerClass = overlay
    ? 'border-t border-white/15 bg-black/80 px-4 py-3.5 backdrop-blur-md md:hidden'
    : 'border-t border-[#e6e2da] bg-[#faf9f6] px-4 py-3.5 md:hidden';

  const mobileLinkClass = overlay
    ? 'rounded-md px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/10 hover:text-white'
    : 'rounded-md px-3 py-2 text-sm font-medium text-[#2f2e2a] hover:bg-[#f0ece3] hover:text-[#b56b45]';

  return (
    <header className={headerClass}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <BrandLogo variant={overlay ? 'light' : 'dark'} compact={overlay} />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className={navLinkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link href="/properties" className={ctaClass}>
            Browse All
          </Link>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={mobileButtonClass}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-5 w-5"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className={mobileDrawerClass}>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={mobileLinkClass}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/properties"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 rounded-md bg-[#b56b45] px-3 py-2 text-center text-sm font-semibold text-white"
            >
              Browse All
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
