'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import FaqSection from '@/components/common/FaqSection';
import MotionReveal from '@/components/common/MotionReveal';
import SectionHeading from '@/components/common/SectionHeading';
import SplitActionLink from '@/components/common/SplitActionLink';
import Header from '@/components/layout/Header';
import ContactAdvisorySection from './ContactAdvisorySection';
import FeaturedProperties from './FeaturedProperties';
import JourneyNewsletterBanner from './JourneyNewsletterBanner';
import TestimonialCard from './TestimonialCard';

const TESTIMONIALS = [
  {
    name: 'Aarav M.',
    role: 'Homeowner · Civil Lines, Nagpur',
    quote:
      'Every floor plan, carpet area figure, and possession detail matched what we saw during our site visit in Civil Lines. Buying our 3 BHK felt straightforward.',
    initials: 'AM',
    avatarBgClass: 'bg-[#14532d]',
  },
  {
    name: 'Meera S.',
    role: 'Villa Buyer · Dharampeth, Nagpur',
    quote:
      'Clear INR pricing with no surprise brokerage add-ons made our family decision easy.',
  },
  {
    name: 'Rohan K.',
    role: 'Investor · Wardha Road, Nagpur',
    quote:
      'We compared three plots near MIHAN over a weekend and booked our site inspection right away.',
  },
  {
    name: 'Ananya & Vikram',
    role: 'Residence Owners · Ramdaspeth, Nagpur',
    quote:
      'Having verified RERA status, real neighborhood notes, and direct advisory in one place saved us weeks of back-and-forth calls.',
    initials: 'AV',
    avatarBgClass: 'bg-[#b56b45]',
  },
];

export default function HomeShowcase() {
  const router = useRouter();
  const [heroInput, setHeroInput] = useState('');
  const heroBgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;
    const updateCamera = () => {
      rafId = 0;
      const node = heroBgRef.current;
      if (!node) return;
      const scrollY = Math.min(window.scrollY, 700);
      const scale = 1 + scrollY * 0.00014;
      const translateY = scrollY * 0.18;
      node.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateCamera);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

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
      <section className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#2b2a27] text-white">
        <div
          ref={heroBgRef}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <Image
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1800&q=85"
            alt="Modern luxury residential towers in Gurugram and Noida"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/80" />

        <Header overlay />

        {/* Subtle Oversized Background Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-20 z-10 mx-auto hidden max-w-[1440px] justify-center overflow-hidden px-4 select-none sm:flex sm:px-6 lg:px-9"
        >
          <span className="w-full text-center text-[13vw] leading-none font-light tracking-[0.04em] text-white/20 uppercase 2xl:text-[204px]">
            RESIDENCES
          </span>
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-4 pt-20 pb-8 sm:px-6 sm:pt-32 sm:pb-12 lg:px-9 lg:pb-16">
          <div className="animate-fade-up flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
            <div className="min-w-0 max-w-xl">
              <h1 className="font-display text-4xl leading-[1.02] font-normal tracking-tight text-white sm:text-6xl lg:text-7xl">
                Where Luxury
                <br />
                Finds Its Place
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
                <SplitActionLink
                  href="/properties"
                  label="Buy Properties"
                />
                <a
                  href="#featured"
                  className="inline-flex h-10 items-center rounded-md border border-white/40 bg-white/10 px-4 text-xs font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
                >
                  Explore Featured
                </a>
                <a
                  href="#contact-form"
                  className="hidden h-10 items-center rounded-md border border-white/40 bg-transparent px-4 text-xs font-semibold text-white transition hover:bg-white/15 sm:inline-flex"
                >
                  Enquire
                </a>
              </div>

              <form
                onSubmit={handleHeroSubmit}
                className="mt-4 flex max-w-xl flex-row items-center gap-2 rounded-xl bg-white p-1.5 text-[#1a1a18] shadow-xl sm:mt-6"
              >
                <label htmlFor="hero-property-search" className="sr-only">
                  Search by title, city, or locality
                </label>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="ml-2.5 h-4 w-4 shrink-0 text-[#6e6d68]"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                  />
                </svg>
                <input
                  id="hero-property-search"
                  type="text"
                  value={heroInput}
                  onChange={(e) => setHeroInput(e.target.value)}
                  placeholder="Search Nagpur, Civil Lines, 3 BHK, Villa..."
                  className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-[#1a1a18] placeholder-[#6e6d68] focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer rounded-lg bg-[#9f5430] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#8a4726]"
                >
                  Search
                </button>
              </form>
            </div>

            <a
              href="#featured"
              className="hidden w-full items-center gap-3.5 rounded-md bg-[#9f5430]/95 p-3 text-white shadow-lg backdrop-blur-xs transition hover:bg-[#8a4726] sm:flex sm:max-w-xs"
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
                <p className="text-[11px] text-white/85">Featured Villas</p>
                <p className="mt-0.5 text-sm leading-snug font-medium">
                  Independent Homes &amp; Villas
                </p>
                <span className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/95">
                  View Properties &rarr;
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Featured Residences immediately below Hero (max-w-7xl) */}
      <section
        id="featured"
        className="border-b border-[#ebe9e3] bg-[#faf9f6] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-9">
          <MotionReveal direction="up">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-md">
                <SectionHeading title="Featured Residences" />
              </div>

              <SplitActionLink href="/properties" label="Explore All" />
            </div>
          </MotionReveal>

          <MotionReveal direction="up" delayMs={100}>
            <FeaturedProperties />
          </MotionReveal>
        </div>
      </section>

      {/* Section 3: Editorial About Story (max-w-7xl) */}
      <section id="about" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-9">
          <div className="grid items-stretch gap-8 lg:grid-cols-[320px_1fr_240px] lg:gap-10">
            <MotionReveal direction="left" className="h-full">
              <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#eaeae6] lg:aspect-auto lg:h-full">
                <Image
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80"
                  alt="Architectural residence exterior"
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
            </MotionReveal>

            <MotionReveal direction="up" delayMs={90} className="min-w-0 max-w-xl">
              <SectionHeading
                title="Verified Homes Built for Everyday Living."
                description="Panthera lists verified residential apartments, villas, independent homes, and plots across Nagpur and India's key growth corridors with transparent INR pricing."
              />

              <div className="mt-6">
                <SplitActionLink href="/properties" label="Explore More" />
              </div>

              <div className="mt-10 grid grid-cols-3 gap-3 border-t border-[#eceae4] pt-7 sm:gap-6">
                <div>
                  <p className="text-xl font-light text-[#1a1a18] sm:text-3xl">
                    100%
                  </p>
                  <p className="mt-1 text-[10px] leading-tight tracking-wider text-[#6e6d68] uppercase sm:text-[11px]">
                    Verified
                    <br />
                    Listings
                  </p>
                </div>
                <div>
                  <p className="text-xl font-light text-[#1a1a18] sm:text-3xl">
                    Mon–Sat
                  </p>
                  <p className="mt-1 text-[10px] leading-tight tracking-wider text-[#6e6d68] uppercase sm:text-[11px]">
                    Direct
                    <br />
                    Advisory
                  </p>
                </div>
                <div>
                  <p className="text-xl font-light text-[#1a1a18] sm:text-3xl">
                    6+
                  </p>
                  <p className="mt-1 text-[10px] leading-tight tracking-wider text-[#6e6d68] uppercase sm:text-[11px]">
                    Prime Indian
                    <br />
                    Cities
                  </p>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal direction="right" delayMs={160} className="hidden self-end lg:block">
              <div className="group relative aspect-[11/12] w-full overflow-hidden rounded-lg bg-[#eaeae6]">
                <Image
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=700&q=80"
                  alt="Modern facade detail"
                  fill
                  sizes="240px"
                  className="object-cover grayscale transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Section 4: Words From Those Who Stayed (max-w-7xl) */}
      <section className="border-t border-[#ebe9e3] bg-[#f4f1ea]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-9">
          <MotionReveal direction="up">
            <div className="max-w-sm">
              <SectionHeading title="Words From Those Who Stayed" />
            </div>
          </MotionReveal>

          <MotionReveal direction="up" delayMs={100}>
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
              <div className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-[#eaeae6] lg:col-span-3 lg:aspect-auto lg:min-h-[220px]">
                <Image
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80"
                  alt="Architectural detail"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </div>

              <TestimonialCard {...TESTIMONIALS[0]} className="lg:col-span-6" />
              <TestimonialCard {...TESTIMONIALS[1]} className="lg:col-span-3" />
              <TestimonialCard {...TESTIMONIALS[2]} className="lg:col-span-3" />
              <TestimonialCard {...TESTIMONIALS[3]} className="lg:col-span-6" />

              <div className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-[#eaeae6] lg:col-span-3 lg:aspect-auto lg:min-h-[220px]">
                <Image
                  src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=700&q=80"
                  alt="Courtyard residence"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Section 5: FAQ (max-w-7xl) */}
      <FaqSection />

      {/* Section 6: Reusable Contact / Enquiry Section (max-w-7xl) */}
      <ContactAdvisorySection />

      {/* Section 7: Property Journey CTA & Newsletter Signup (max-w-7xl) */}
      <JourneyNewsletterBanner />
    </>
  );
}
