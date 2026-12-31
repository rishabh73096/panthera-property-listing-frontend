import { Suspense } from 'react';
import type { Metadata } from 'next';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import PropertyList from '@/components/properties/PropertyList';
import { getSiteUrl, SITE_NAME } from '@/lib/seo';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Browse Properties',
  description:
    'Search and filter verified apartments, villas, independent houses, and residential plots by city, BHK configuration, price range, and possession status.',
  alternates: {
    canonical: '/properties',
  },
  openGraph: {
    title: `Browse Properties | ${SITE_NAME}`,
    description:
      'Filter verified Indian residential properties by city, locality, budget, BHK, and possession readiness.',
    url: `${siteUrl}/properties`,
    type: 'website',
  },
};

interface PropertiesListingPageProps {
  searchParams: Promise<{ search?: string }>;
}

async function PropertiesListLoader({
  searchParams,
}: PropertiesListingPageProps) {
  const resolved = await searchParams;
  const initialSearch =
    typeof resolved.search === 'string' ? resolved.search : '';

  return <PropertyList heroSearch={initialSearch} />;
}

export default function PropertiesListingPage({
  searchParams,
}: PropertiesListingPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6] text-[#1a1a18]">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#b56b45] uppercase">
            Property Directory
          </p>
          <h1 className="mt-2 text-3xl font-light tracking-tight text-[#1a1a18] sm:text-4xl">
            Browse Verified Properties
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5a5954] sm:text-base">
            Filter active residential listings across Noida, Gurugram, Delhi,
            Greater Noida, Ghaziabad, and Bengaluru.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="aspect-[4/3] animate-pulse rounded-xl bg-[#eae7df]"
                />
              ))}
            </div>
          }
        >
          <PropertiesListLoader searchParams={searchParams} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
