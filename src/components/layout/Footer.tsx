import Link from 'next/link';
import { LogoMark } from '@/components/common/BrandLogo';

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-[#e6e2da] bg-[#1d1c19] text-[#d6d2c9]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-9">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-8 w-8" />
              <span className="font-display text-xl leading-none font-semibold tracking-[0.16em] text-white uppercase">
                PANTHERA
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#aba79d]">
              Verified residential apartments, villas, independent homes, and
              plots across India&apos;s prime growth corridors.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-[#d98b63] uppercase">
              Navigation
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#featured" className="transition hover:text-white">
                  Featured Properties
                </Link>
              </li>
              <li>
                <Link href="/properties" className="transition hover:text-white">
                  All Listings
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-white">
                  About Panthera
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="transition hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-white"
                >
                  Contact Advisory
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-[#d98b63] uppercase">
              Contact &amp; Advisory
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#aba79d]">
              <li>Civil Lines, Nagpur, Maharashtra 440001</li>
              <li>advisory.panthera@yopmail.com</li>
              <li>+91 98765 43210 (Mon–Sat, 9:30 AM – 6:30 PM IST)</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#8f8b82] sm:flex-row sm:items-center">
          <p>&copy; 2026 Panthera Property Listing. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto max-w-[1440px] overflow-hidden px-4 pt-2 pb-4 select-none sm:px-6 lg:px-9"
      >
        <p className="font-display w-full text-center text-[15.5vw] leading-[0.82] font-normal tracking-[0.04em] text-white/10 uppercase sm:text-[16vw] 2xl:text-[256px]">
          PANTHERA
        </p>
      </div>
    </footer>
  );
}
