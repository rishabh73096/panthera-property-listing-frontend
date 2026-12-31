import type { Metadata } from 'next';
import Footer from '@/components/layout/Footer';
import HomeShowcase from '@/components/properties/HomeShowcase';
import { getSiteUrl, serializeJsonLd, SITE_NAME } from '@/lib/seo';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: `${SITE_NAME} | Luxury & Verified Homes Across India`,
  description:
    'Browse featured residences, villas, apartments, and residential plots across Noida, Gurugram, Delhi, Greater Noida, Ghaziabad, and Bengaluru.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${SITE_NAME} | Luxury & Verified Homes Across India`,
    description:
      'Discover curated apartments, villas, independent houses, and plots in India’s prime growth corridors.',
    url: siteUrl,
    type: 'website',
  },
};

export default function HomePage() {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: siteUrl,
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: siteUrl,
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6] text-[#1a1a18]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(organizationJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(websiteJsonLd),
        }}
      />

      <main className="flex-1">
        <HomeShowcase />
      </main>

      <Footer />
    </div>
  );
}
