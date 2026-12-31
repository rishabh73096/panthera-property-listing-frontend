'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import BrandLogo from '@/components/common/BrandLogo';
import FaqSection from '@/components/common/FaqSection';
import SectionHeading from '@/components/common/SectionHeading';
import SplitActionLink from '@/components/common/SplitActionLink';
import EnquiryForm from './EnquiryForm';
import FeaturedProperties from './FeaturedProperties';
import TestimonialCard from './TestimonialCard';

const TESTIMONIALS = [
  {
    name: 'Aarav M.',
    role: 'Homeowner · Noida Sector 150',
    quote:
      'Exploring residences through Panthera felt effortless from day one. Every listing detail was transparent, verified, and thoughtfully curated—making our family move smooth and confident.',
    initials: 'AM',
    avatarBgClass: 'bg-[#14532d]',
  },
  {
    name: 'Meera S.',
    role: 'Villa Buyer · Gurugram',
    quote:
      'The attention to architectural detail and clear pricing made our decision simple. Quiet, refined, and genuinely helpful.',
  },
  {
    name: 'Rohan K.',
    role: 'Investor · Bengaluru',
    quote:
      'We shortlisted three properties in a single weekend and scheduled our site visit immediately.',
  },
  {
    name: 'Ananya & Vikram',
    role: 'Residence Owners · Delhi NCR',
    quote:
      'There is a clarity here you rarely find in real estate portals. From verified configurations to neighborhood insights, everything helps you focus on finding the right home.',
    initials: 'AV',
    avatarBgClass: 'bg-[#b56b45]',
  },
];

export default function HomeShowcase() {
  const router = useRouter();
  const [heroInput, setHeroInput] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleHeroSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = heroInput.trim();
    if (query) {
      router.push(`/properties?search=${encodeURIComponent(query)}`);
      return;
    }
    router.push('/properties');
  };

  return (
    <>
      {/* Full-Bleed Architectural Hero Section */}
      <section className="relative min-h-[640px] w-full overflow-hidden bg-[#2b2a27] text-white lg:min-h-[720px]">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85"
          alt="Modern architectural residence"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/75" />

        {/* Editorial Top Navbar inside Hero */}
        <header className="relative z-20 border-b border-white/20">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-6 text-xs font-medium tracking-wide text-white/90 md:flex"
            >
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <Link href="#featured" className="transition hover:text-white">
                Featured
              </Link>
              <Link href="/properties" className="transition hover:text-white">
                Properties
              </Link>
              <Link href="#about" className="transition hover:text-white">
                About
              </Link>
              <Link href="#faq" className="transition hover:text-white">
                FAQ
              </Link>
              <Link
                href="#contact-form"
                className="transition hover:text-white"
              >
                Contact
              </Link>
            </nav>

            <BrandLogo variant="light" compact />

            <div className="flex items-center gap-2.5">
              <Link
                href="/properties"
                className="hidden items-center gap-2 rounded-md border border-white/30 bg-white/10 px-3 py-1.5 text-xs text-white/90 backdrop-blur-xs transition hover:bg-white/20 sm:inline-flex"
              >
                <span>Browse All</span>
              </Link>
              <button
                type="button"
                aria-label="Toggle menu"
                onClick={() => setMobileNavOpen((prev) => !prev)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/30 bg-white/10 text-white md:hidden"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>

          {mobileNavOpen && (
            <div className="border-t border-white/15 bg-black/80 px-4 py-3 backdrop-blur-md md:hidden">
              <nav className="flex flex-col gap-2 text-sm text-white/90">
                <Link href="/" onClick={() => setMobileNavOpen(false)}>
                  Home
                </Link>
                <Link href="#featured" onClick={() => setMobileNavOpen(false)}>
                  Featured
                </Link>
                <Link
                  href="/properties"
                  onClick={() => setMobileNavOpen(false)}
                >
                  Properties
                </Link>
                <Link href="#about" onClick={() => setMobileNavOpen(false)}>
                  About
                </Link>
                <Link href="#faq" onClick={() => setMobileNavOpen(false)}>
                  FAQ
                </Link>
                <Link
                  href="#contact-form"
                  onClick={() => setMobileNavOpen(false)}
                >
                  Contact
                </Link>
              </nav>
            </div>
          )}
        </header>

        {/* Subtle Oversized Background Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-20 z-10 flex justify-center overflow-hidden select-none"
        >
          <span className="text-[14vw] leading-none font-light tracking-[0.06em] text-white/20 uppercase">
            RESIDENCES
          </span>
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-20 mx-auto flex min-h-[540px] max-w-7xl flex-col justify-end px-4 pt-36 pb-10 sm:px-6 lg:min-h-[620px] lg:px-8 lg:pb-14">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <h1 className="text-4xl leading-[1.08] font-light tracking-tight text-white sm:text-5xl lg:text-6xl">
                Where Luxury
                <br />
                Finds Its Place
              </h1>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <SplitActionLink
                  href="/properties"
                  label="Discover Properties"
                />
              </div>

              <form
                onSubmit={handleHeroSubmit}
                className="mt-6 flex max-w-lg flex-col gap-2 rounded-lg border border-white/25 bg-black/40 p-1.5 backdrop-blur-md sm:flex-row"
              >
                <label htmlFor="hero-property-search" className="sr-only">
                  Search by title, city, or locality
                </label>
                <input
                  id="hero-property-search"
                  type="text"
                  value={heroInput}
                  onChange={(e) => setHeroInput(e.target.value)}
                  placeholder="Search Noida, Gurugram, Villa, Sector 150..."
                  className="flex-1 bg-transparent px-3 py-2 text-xs text-white placeholder-white/70 focus:outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  className="rounded-md bg-[#b56b45] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#9f5b38]"
                >
                  Search
                </button>
              </form>
            </div>

            <a
              href="#featured"
              className="flex max-w-xs items-center gap-3.5 rounded-md bg-[#b56b45]/95 p-3 text-white shadow-lg backdrop-blur-xs transition hover:bg-[#a65f3b]"
            >
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-sm bg-black/20">
                <Image
                  src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=400&q=80"
                  alt="Featured villa preview"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-white/80">Curated Collection</p>
                <p className="mt-0.5 text-sm leading-snug font-medium">
                  Private Villas, Extraordinary Living
                </p>
                <span className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/95">
                  View Properties &rarr;
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Editorial About Story (max-w-7xl) */}
      <section id="about" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[260px_1fr_180px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#eaeae6]">
              <Image
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
                alt="Architectural residence exterior"
                fill
                sizes="(max-width: 1024px) 100vw, 260px"
                className="object-cover"
              />
            </div>

            <div className="max-w-xl">
              <SectionHeading
                title="We Create Places Worth Remembering."
                description="Panthera curates exceptional residential apartments, villas, independent homes, and plots across India's prime growth corridors—combining transparent pricing with verified details."
              />

              <div className="mt-6">
                <SplitActionLink href="/properties" label="Explore More" />
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#eceae4] pt-7">
                <div>
                  <p className="text-2xl font-light text-[#1a1a18] sm:text-3xl">
                    100%
                  </p>
                  <p className="mt-1 text-[11px] leading-tight tracking-wider text-[#6e6d68] uppercase">
                    Verified
                    <br />
                    Listings
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-light text-[#1a1a18] sm:text-3xl">
                    24/7
                  </p>
                  <p className="mt-1 text-[11px] leading-tight tracking-wider text-[#6e6d68] uppercase">
                    Advisory
                    <br />
                    Support
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-light text-[#1a1a18] sm:text-3xl">
                    6+
                  </p>
                  <p className="mt-1 text-[11px] leading-tight tracking-wider text-[#6e6d68] uppercase">
                    Prime Indian
                    <br />
                    Cities
                  </p>
                </div>
              </div>
            </div>

            <div className="hidden self-end lg:block">
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#eaeae6]">
                <Image
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80"
                  alt="Modern facade detail"
                  fill
                  sizes="180px"
                  className="object-cover grayscale"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Spaces Made for Exceptional Living (max-w-7xl) */}
      <section
        id="featured"
        className="border-t border-[#ebe9e3] bg-[#faf9f6] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-md">
              <SectionHeading title="Spaces Made for Exceptional Living" />
            </div>

            <SplitActionLink href="/properties" label="View All" />
          </div>

          <FeaturedProperties />
        </div>
      </section>

      {/* Section 4: Words From Those Who Stayed (max-w-7xl) */}
      <section className="border-t border-[#ebe9e3] bg-[#f4f1ea]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-sm">
            <SectionHeading title="Words From Those Who Stayed" />
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-12">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#eaeae6] md:col-span-3 md:aspect-auto md:min-h-[220px]">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80"
                alt="Architectural detail"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
              />
            </div>

            <TestimonialCard {...TESTIMONIALS[0]} className="md:col-span-6" />
            <TestimonialCard {...TESTIMONIALS[1]} className="md:col-span-3" />
            <TestimonialCard {...TESTIMONIALS[2]} className="md:col-span-3" />
            <TestimonialCard {...TESTIMONIALS[3]} className="md:col-span-6" />

            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#eaeae6] md:col-span-3 md:aspect-auto md:min-h-[220px]">
              <Image
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=700&q=80"
                alt="Courtyard residence"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: FAQ (max-w-7xl) */}
      <FaqSection />

      {/* Section 6: Reusable Contact / Enquiry Section (max-w-7xl) */}
      <section
        id="contact-form"
        className="border-t border-[#ebe9e3] bg-[#faf9f6] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Private Advisory"
                title="Schedule a Private Viewing or Enquiry"
                description="Have a question about one of our featured residences or want to arrange a guided site visit? Select a property and send your details to our advisory team."
              />

              <div className="mt-8 space-y-3 rounded-2xl border border-[#e6e2da] bg-white p-6 text-xs text-[#4a4945]">
                <p>
                  <span className="font-semibold text-[#1a1a18]">
                    Advisory Office:
                  </span>{' '}
                  Sector 150, Noida, Uttar Pradesh 201310
                </p>
                <p>
                  <span className="font-semibold text-[#1a1a18]">Email:</span>{' '}
                  advisory@pantheraproperties.example
                </p>
                <p>
                  <span className="font-semibold text-[#1a1a18]">Phone:</span>{' '}
                  +91 98765 43210 (Mon–Sat, 9:30 AM – 6:30 PM IST)
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e6e2da] bg-white p-6 sm:p-8">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
