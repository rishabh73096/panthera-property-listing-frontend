'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import axios from 'axios';
import Button from '@/components/common/Button';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import EmiCalculator from '@/components/properties/EmiCalculator';
import EnquiryForm from '@/components/properties/EnquiryForm';
import { trackVisit } from '@/services/analyticsService';
import { getPropertyById } from '@/services/propertyService';
import type { Property } from '@/types';
import { formatArea, formatCompactINR, formatINR } from '@/utils/formatters';

interface PropertyDetailsClientProps {
  propertyId: string;
  initialProperty: Property | null;
}

const NEIGHBORHOOD_HIGHLIGHTS = [
  {
    title: 'Transit & Road Connectivity',
    detail:
      'Direct access to major arterial expressways, metro corridors, and business hubs.',
  },
  {
    title: 'Social Infrastructure',
    detail:
      'Established schools, multi-specialty hospitals, and retail centers within short driving distance.',
  },
  {
    title: 'Title & RERA Readiness',
    detail:
      'Structured documentation review, RERA compliance verification, and clear ownership history.',
  },
  {
    title: 'Open Green Ratio',
    detail:
      'Thoughtfully planned residential surroundings prioritizing natural light, cross-ventilation, and parks.',
  },
];

const BUYER_CHECKLIST = [
  'Sanctioned building layout & occupancy/completion certificate review',
  'Home loan pre-approval support with leading Indian scheduled banks',
  'Transparent stamp duty, registration, and maintenance fee breakdown',
];

export default function PropertyDetailsClient({
  propertyId,
  initialProperty,
}: PropertyDetailsClientProps) {
  const [property, setProperty] = useState<Property | null>(initialProperty);
  const [loading, setLoading] = useState<boolean>(!initialProperty);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);

  useEffect(() => {
    if (!enquiryModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setEnquiryModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enquiryModalOpen]);

  useEffect(() => {
    if (initialProperty || !propertyId) {
      return;
    }

    let active = true;

    void getPropertyById(propertyId)
      .then((res) => {
        if (active) {
          setProperty(res.data);
          setErrorMessage(null);
          setImageFailed(false);
        }
      })
      .catch((error: unknown) => {
        if (!active) {
          return;
        }

        let message = 'Unable to load property details.';
        if (axios.isAxiosError<{ message?: string }>(error)) {
          if (error.response?.status === 404) {
            message =
              'This property listing could not be found or is no longer active.';
          } else if (error.response?.status === 400) {
            message = 'The requested property ID is invalid.';
          } else if (error.response?.data?.message) {
            message = error.response.data.message;
          }
        }
        setErrorMessage(message);
        setProperty(null);
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [propertyId, initialProperty]);

  useEffect(() => {
    if (!property?._id) return;
    void trackVisit({
      type: 'property',
      propertyId: property._id,
      path: `/properties/${property._id}`,
    });
  }, [property?._id]);

  const pricePerSqFt =
    property && property.area > 0
      ? Math.round(property.price / property.area)
      : null;

  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6] text-[#1a1a18]">
      <Header />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-9">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6e6d68]"
        >
          <Link href="/" className="transition hover:text-[#b56b45]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/properties" className="transition hover:text-[#b56b45]">
            Properties
          </Link>
          {property && (
            <>
              <span aria-hidden="true">/</span>
              <span className="truncate font-semibold text-[#1a1a18]">
                {property.title}
              </span>
            </>
          )}
        </nav>

        {loading && (
          <div className="mt-6 space-y-6">
            <div className="aspect-[16/9] w-full animate-pulse rounded-2xl bg-[#eae7df]" />
            <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
              <div className="space-y-4 rounded-2xl border border-[#e6e2da] bg-white p-6">
                <div className="h-8 w-1/3 animate-pulse rounded bg-[#eae7df]" />
                <div className="h-5 w-2/3 animate-pulse rounded bg-[#f2efe8]" />
                <div className="h-24 w-full animate-pulse rounded bg-[#f2efe8]" />
              </div>
              <div className="h-72 animate-pulse rounded-2xl border border-[#e6e2da] bg-white" />
            </div>
          </div>
        )}

        {!loading && errorMessage && (
          <div
            role="alert"
            className="mt-8 rounded-2xl border border-rose-200 bg-white p-10 text-center shadow-xs"
          >
            <h1 className="text-xl font-semibold text-[#1a1a18]">
              Property Unavailable
            </h1>
            <p className="mt-2 text-sm text-[#5a5954]">{errorMessage}</p>
            <Link
              href="/properties"
              className="mt-5 inline-flex rounded-md bg-[#b56b45] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#9f5b38]"
            >
              Return to All Properties
            </Link>
          </div>
        )}

        {!loading && !errorMessage && property && (
          <div className="mt-6 space-y-8">
            {/* Hero Property Showcase Image */}
            <div className="relative aspect-[16/9] max-h-[520px] w-full overflow-hidden rounded-2xl border border-[#e6e2da] bg-[#eae7df]">
              {property.image && !imageFailed ? (
                <Image
                  src={property.image}
                  alt={`${property.title} in ${property.locality}, ${property.city}`}
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  onError={() => setImageFailed(true)}
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#6e6d68]">
                  <span className="text-sm font-medium">
                    Property image unavailable
                  </span>
                </div>
              )}

              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {property.isFeatured && (
                  <span className="rounded-full bg-[#b56b45] px-3.5 py-1 text-xs font-semibold text-white shadow-xs">
                    Featured Residence
                  </span>
                )}
                <span className="rounded-full bg-[#1d1c19]/80 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                  {property.status}
                </span>
              </div>
            </div>

            {/* Main Two-Column Content */}
            <div className="grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start lg:gap-8">
              <div className="min-w-0 space-y-5 sm:space-y-6">
                {/* Price & Core Specifications */}
                <section className="rounded-2xl border border-[#e6e2da] bg-white p-4 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-3">
                    <div>
                      <p className="text-2xl font-semibold tracking-tight text-[#1a1a18] sm:text-3xl lg:text-4xl">
                        {formatINR(property.price)}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#6e6d68]">
                        Approx. {formatCompactINR(property.price)}
                        {pricePerSqFt
                          ? ` • ${formatINR(pricePerSqFt)} / sq. ft.`
                          : ''}
                      </p>
                    </div>
                    <span className="rounded-full border border-[#e8d5c9] bg-[#faf4f0] px-3 py-1 text-[11px] font-semibold text-[#8c4c2c] sm:text-xs">
                      {property.propertyType}
                    </span>
                  </div>

                  <h1 className="mt-3 text-xl font-light tracking-tight text-[#1a1a18] sm:mt-4 sm:text-2xl lg:text-3xl">
                    {property.title}
                  </h1>
                  <p className="mt-1 text-xs text-[#5a5954] sm:text-sm">
                    {property.locality}, {property.city}, India
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#efece5] pt-6 sm:grid-cols-4">
                    <div className="rounded-xl bg-[#faf9f6] p-3.5">
                      <dt className="text-[11px] font-medium text-[#6e6d68] uppercase">
                        Configuration
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#1a1a18]">
                        {property.bhk} BHK
                      </dd>
                    </div>
                    <div className="rounded-xl bg-[#faf9f6] p-3.5">
                      <dt className="text-[11px] font-medium text-[#6e6d68] uppercase">
                        Super Area
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#1a1a18]">
                        {formatArea(property.area)}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-[#faf9f6] p-3.5">
                      <dt className="text-[11px] font-medium text-[#6e6d68] uppercase">
                        Possession
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#1a1a18]">
                        {property.status}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-[#faf9f6] p-3.5">
                      <dt className="text-[11px] font-medium text-[#6e6d68] uppercase">
                        Furnishing
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#1a1a18]">
                        {property.furnishing || 'Not specified'}
                      </dd>
                    </div>
                  </dl>
                </section>

                {/* Architectural Overview / Description */}
                <section className="rounded-2xl border border-[#e6e2da] bg-white p-4 sm:p-8">
                  <h2 className="text-base font-medium text-[#1a1a18] sm:text-lg">
                    About this Residence
                  </h2>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#4a4945] sm:mt-3 sm:text-sm lg:text-base">
                    {property.description}
                  </p>
                </section>

                {/* Amenities */}
                <section className="rounded-2xl border border-[#e6e2da] bg-white p-4 sm:p-8">
                  <h2 className="text-base font-medium text-[#1a1a18] sm:text-lg">
                    Amenities &amp; Lifestyle
                  </h2>
                  {property.amenities.length > 0 ? (
                    <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                      {property.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-center gap-2.5 rounded-xl border border-[#efece5] bg-[#faf9f6] px-3.5 py-2.5 text-xs font-medium text-[#2f2e2a] sm:px-4 sm:py-3 sm:text-sm"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f4e4da] text-xs font-bold text-[#b56b45]">
                            &#10003;
                          </span>
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm text-[#6e6d68]">
                      No amenities listed for this property.
                    </p>
                  )}
                </section>

                <EmiCalculator propertyPrice={property.price} />

                {/* Interactive Property Location Map */}
                <section className="rounded-2xl border border-[#e6e2da] bg-white p-4 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-base font-semibold text-[#1a1a18] sm:text-lg">
                      Location
                    </h2>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${property.locality}, ${property.city}, India`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5a5954] transition hover:text-[#9f5430]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="h-4 w-4 shrink-0 text-[#b56b45]"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z"
                        />
                        <circle cx="12" cy="11" r="2.2" />
                      </svg>
                      <span>
                        {property.locality}, {property.city}, India
                      </span>
                    </a>
                  </div>

                  <div className="mt-4 overflow-hidden rounded-xl border border-[#e6e2da] bg-[#faf9f6]">
                    <iframe
                      title={`Map of ${property.locality}, ${property.city}`}
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(
                        `${property.locality}, ${property.city}, India`
                      )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-56 w-full border-0 sm:h-72"
                    />
                  </div>
                </section>

                {/* Static Neighborhood & Connectivity Advisory */}
                <section className="rounded-2xl border border-[#e6e2da] bg-white p-4 sm:p-8">
                  <h2 className="text-base font-semibold text-[#1a1a18] sm:text-lg">
                    Neighborhood &amp; Living Standards in {property.city}
                  </h2>

                  <div className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4">
                    {NEIGHBORHOOD_HIGHLIGHTS.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-[#efece5] bg-[#faf9f6] p-3.5 sm:p-4"
                      >
                        <h3 className="text-xs font-semibold text-[#1a1a18] sm:text-sm">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#5a5954]">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-xl border border-[#e8d5c9] bg-[#faf4f0] p-4 sm:mt-6 sm:p-5">
                    <h3 className="text-xs font-semibold tracking-wider text-[#8c4c2c] uppercase">
                      Panthera Buyer Assurance Checklist
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-xs text-[#4a4945] sm:mt-3">
                      {BUYER_CHECKLIST.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="font-bold text-[#b56b45]">&bull;</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </div>

              {/* Sticky Right Advisory Sidebar */}
              <aside className="min-w-0 space-y-5 lg:sticky lg:top-24">
                <div className="overflow-hidden rounded-2xl border border-[#e6e2da] bg-white">
                  <div className="bg-[#b56b45] px-6 py-4 text-white">
                    <p className="text-[11px] font-semibold tracking-wider text-white/85 uppercase">
                      Panthera Private Advisory
                    </p>
                    <h2 className="mt-1 text-lg font-medium">
                      Request a Private Viewing
                    </h2>
                  </div>

                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-[#4a4945]">
                      Schedule a guided tour or request detailed floor plans for{' '}
                      <span className="font-semibold text-[#1a1a18]">
                        {property.title}
                      </span>
                      .
                    </p>

                    <div className="mt-5 space-y-2.5 rounded-xl border border-[#efece5] bg-[#faf9f6] p-4 text-xs text-[#4a4945]">
                      <p>
                        <span className="font-semibold text-[#1a1a18]">
                          Location:
                        </span>{' '}
                        {property.locality}, {property.city}
                      </p>
                      <p>
                        <span className="font-semibold text-[#1a1a18]">
                          Advisory Desk:
                        </span>{' '}
                        +91 98765 43210
                      </p>
                      <p>
                        <span className="font-semibold text-[#1a1a18]">
                          Hours:
                        </span>{' '}
                        Mon–Sat, 9:30 AM – 6:30 PM IST
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setEnquiryModalOpen(true)}
                      className="mt-5 inline-flex w-full cursor-pointer items-center justify-center rounded-md bg-[#9f5430] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#8a4726]"
                    >
                      Send Enquiry
                    </button>

                    <Link
                      href="/properties"
                      className="mt-3 inline-flex w-full items-center justify-center rounded-md border border-[#dedad0] bg-white px-4 py-2.5 text-xs font-semibold text-[#3a3935] transition hover:border-[#b56b45] hover:text-[#b56b45]"
                    >
                      &larr; Browse More Properties
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}
      </main>

      <Footer />

      {enquiryModalOpen &&
        property &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="property-enquiry-modal-title"
            onClick={() => setEnquiryModalOpen(false)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92svh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#e6e2da] bg-white p-4 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#e6e2da] pb-4">
                <div className="min-w-0">
                  <h2
                    id="property-enquiry-modal-title"
                    className="text-lg font-semibold text-[#1a1a18] sm:text-xl"
                  >
                    Interested in this Property?
                  </h2>
                  <p className="mt-1 text-xs text-[#5a5954] sm:text-sm">
                    Send your details regarding{' '}
                    <span className="font-medium text-[#1a1a18]">
                      {property.title}
                    </span>
                    .
                  </p>
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setEnquiryModalOpen(false)}
                  className="shrink-0"
                >
                  Close
                </Button>
              </div>

              <div className="mt-5">
                <EnquiryForm
                  propertyId={property._id}
                  propertyTitle={property.title}
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
