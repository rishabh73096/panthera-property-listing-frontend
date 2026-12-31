import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SplitActionLink from '@/components/common/SplitActionLink';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';

export const metadata: Metadata = {
  title: 'About Panthera Properties',
  description:
    'Learn how Panthera Properties curates verified residential apartments, villas, independent homes, and plots across India’s prime growth corridors.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Panthera Properties',
    description:
      'Architectural curation, title transparency, and private residential advisory across Noida, Gurugram, Delhi, Ghaziabad, and Bengaluru.',
    url: '/about',
  },
};

const VERIFICATION_PILLARS = [
  {
    step: '01',
    title: 'Title & RERA Due Diligence',
    description:
      'Every residence and plot undergoes ownership, allotment, and possession-timeline verification before appearing in our catalog.',
  },
  {
    step: '02',
    title: 'Architectural & Livability Audit',
    description:
      'We evaluate natural daylight, cross-ventilation, carpet-to-super-area ratios, and neighborhood social infrastructure.',
  },
  {
    step: '03',
    title: 'Transparent INR Pricing',
    description:
      'Clear base pricing, per-sq.-ft. benchmarks, and zero hidden brokerage surprises—paired with direct developer or owner coordination.',
  },
];

const CORRIDORS = [
  {
    region: 'Noida & Greater Noida',
    focus: 'Sector 150, Sector 76, Jaypee Greens & Yamuna Expressway',
    summary:
      'Low-density green sectors, expressway-linked golf residences, and appreciation-driven residential plots.',
    href: '/properties?city=Noida',
  },
  {
    region: 'Gurugram & New Delhi',
    focus: 'Golf Course Extension Road, Sohna Road, Vasant Kunj & Mayur Vihar',
    summary:
      'Gated luxury villas, established South Delhi independent houses, and high-connectivity family apartments.',
    href: '/properties?city=Gurugram',
  },
  {
    region: 'Bengaluru & Ghaziabad',
    focus: 'Indiranagar, Whitefield, Sarjapur Road, Indirapuram & Raj Nagar',
    summary:
      'Smart urban homes near tech corridors and quiet courtyard villas designed for multi-generational living.',
    href: '/properties?city=Bengaluru',
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6] text-[#1a1a18]">
      <Header />

      <main className="flex-1">
        {/* Editorial Hero */}
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] text-[#b56b45] uppercase">
                  About Panthera
                </p>
                <h1 className="mt-3 text-3xl font-light tracking-tight text-[#1a1a18] sm:text-5xl sm:leading-[1.12]">
                  Curating Homes Built Around Calm, Light &amp; Longevity.
                </h1>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#5a5954] sm:text-base">
                  Panthera Properties was created to replace noisy, unverified
                  property portals with a focused architectural catalog. From
                  ready-to-move apartments to courtyard villas and plotted
                  developments, every listing is vetted for livability and
                  transparent pricing.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <SplitActionLink href="/properties" label="Explore Catalog" />
                  <Link
                    href="/contact"
                    className="inline-flex h-10 items-center rounded-md border border-[#dedad0] bg-[#faf9f6] px-5 text-xs font-semibold text-[#1a1a18] transition hover:border-[#b56b45] hover:text-[#b56b45]"
                  >
                    Speak with Advisory
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#eaeae6]">
                  <Image
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
                    alt="Modern villa exterior curated by Panthera"
                    fill
                    sizes="(max-width: 1024px) 50vw, 280px"
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="group relative mt-8 aspect-[3/4] overflow-hidden rounded-2xl bg-[#eaeae6]">
                  <Image
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
                    alt="Sunlit residential living space"
                    fill
                    sizes="(max-width: 1024px) 50vw, 280px"
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Benchmarks */}
        <section className="border-y border-[#e6e2da] bg-[#faf9f6] py-10 sm:py-12">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            <div>
              <p className="text-2xl font-light text-[#1a1a18] sm:text-3xl">
                100%
              </p>
              <p className="mt-1 text-xs tracking-wider text-[#6e6d68] uppercase">
                Verified Listing Specs
              </p>
            </div>
            <div>
              <p className="text-2xl font-light text-[#1a1a18] sm:text-3xl">
                6+ Cities
              </p>
              <p className="mt-1 text-xs tracking-wider text-[#6e6d68] uppercase">
                NCR &amp; Bengaluru Focus
              </p>
            </div>
            <div>
              <p className="text-2xl font-light text-[#1a1a18] sm:text-3xl">
                4 Types
              </p>
              <p className="mt-1 text-xs tracking-wider text-[#6e6d68] uppercase">
                Apartments, Villas, Plots
              </p>
            </div>
            <div>
              <p className="text-2xl font-light text-[#1a1a18] sm:text-3xl">
                Direct
              </p>
              <p className="mt-1 text-xs tracking-wider text-[#6e6d68] uppercase">
                No-Spam Advisory Desk
              </p>
            </div>
          </div>
        </section>

        {/* 3-Step Verification Ledger (Editorial Split) */}
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
              <div className="lg:sticky lg:top-24">
                <p className="text-xs font-semibold tracking-[0.22em] text-[#b56b45] uppercase">
                  Our Standard
                </p>
                <h2 className="mt-2 text-2xl font-light tracking-tight text-[#1a1a18] sm:text-3xl">
                  How Every Residence Earns a Place in Our Catalog
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5a5954]">
                  Instead of aggregating thousands of duplicate listings, we
                  curate a focused portfolio backed by physical and legal
                  checks.
                </p>
                <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl bg-[#eaeae6]">
                  <Image
                    src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80"
                    alt="Minimalist residential dining and courtyard space"
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="divide-y divide-[#e6e2da] border-y border-[#e6e2da]">
                {VERIFICATION_PILLARS.map((pillar) => (
                  <article
                    key={pillar.step}
                    className="grid gap-3 py-7 sm:grid-cols-[64px_1fr] sm:items-start sm:gap-6 sm:py-8"
                  >
                    <span className="text-3xl font-light tracking-tight text-[#b56b45]">
                      {pillar.step}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#1a1a18] sm:text-lg">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5a5954]">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Prime Growth Corridors (Editorial Directory Rows) */}
        <section className="border-t border-[#e6e2da] bg-[#faf9f6] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-[0.22em] text-[#b56b45] uppercase">
                  Presence
                </p>
                <h2 className="mt-2 text-2xl font-light tracking-tight text-[#1a1a18] sm:text-3xl">
                  India&apos;s Prime Residential Corridors
                </h2>
              </div>
              <Link
                href="/properties"
                className="text-xs font-semibold text-[#b56b45] hover:underline"
              >
                View All Listings &rarr;
              </Link>
            </div>

            <div className="mt-8 divide-y divide-[#e6e2da] border-y border-[#e6e2da]">
              {CORRIDORS.map((item) => (
                <Link
                  key={item.region}
                  href={item.href}
                  className="group grid gap-4 py-6 transition hover:bg-white/70 sm:px-4 md:grid-cols-[1fr_1.4fr_auto] md:items-center md:gap-8"
                >
                  <div>
                    <h3 className="text-lg font-medium text-[#1a1a18] transition group-hover:text-[#b56b45]">
                      {item.region}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#b56b45]">
                      {item.focus}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#5a5954]">
                    {item.summary}
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap text-[#1a1a18] transition group-hover:translate-x-1 group-hover:text-[#b56b45]">
                    Explore Listings &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
