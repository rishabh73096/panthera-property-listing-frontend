import Link from 'next/link';

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-[#e6e2da] bg-[#1d1c19] text-[#d6d2c9]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#b56b45] text-xs font-bold text-white">
                PP
              </span>
              <span className="text-sm font-semibold tracking-[0.18em] text-white uppercase">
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
                <Link href="/#about" className="transition hover:text-white">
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
                  href="/#contact-form"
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
              <li>Sector 150, Noida, Uttar Pradesh 201310</li>
              <li>advisory@pantheraproperties.example</li>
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
        className="mx-auto max-w-7xl overflow-hidden px-4 pt-2 pb-4 select-none sm:px-6 lg:px-8"
      >
        <p className="font-display text-center text-[18vw] leading-[0.82] font-normal tracking-[0.06em] text-white/10 uppercase sm:text-[14vw]">
          PRATHAM
        </p>
      </div>
    </footer>
  );
}
