import { Suspense } from 'react';
import type { Metadata } from 'next';
import PropertyDetailsClient from '@/components/properties/PropertyDetailsClient';
import {
  fetchPropertyForSeo,
  getSiteUrl,
  serializeJsonLd,
  SITE_NAME,
} from '@/lib/seo';
import { formatINR } from '@/utils/formatters';

interface PropertyPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PropertyPageProps): Promise<Metadata> {
  const { id } = await params;
  const property = await fetchPropertyForSeo(id);

  if (!property) {
    return {
      title: 'Property Not Found',
      description:
        'The requested property listing is unavailable or no longer active.',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const siteUrl = getSiteUrl();
  const canonicalPath = `/properties/${property._id}`;
  const title = `${property.title} — ${property.bhk} BHK in ${property.locality}, ${property.city}`;
  const description = `${property.bhk} BHK ${property.propertyType} (${property.status}) in ${property.locality}, ${property.city} priced at ${formatINR(property.price)}. ${property.description.slice(0, 120)}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: `${siteUrl}${canonicalPath}`,
      type: 'article',
      images: property.image
        ? [
            {
              url: property.image,
              alt: `${property.title} in ${property.locality}, ${property.city}`,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: property.image ? [property.image] : undefined,
    },
  };
}

async function PropertyDetailsLoader({ params }: PropertyPageProps) {
  const { id } = await params;
  const property = await fetchPropertyForSeo(id);
  const siteUrl = getSiteUrl();

  const jsonLd = property
    ? {
        '@context': 'https://schema.org',
        '@type': 'RealEstateListing',
        name: property.title,
        description: property.description,
        url: `${siteUrl}/properties/${property._id}`,
        ...(property.image ? { image: [property.image] } : {}),
        offers: {
          '@type': 'Offer',
          price: property.price,
          priceCurrency: 'INR',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: property.locality,
          addressRegion: property.city,
          addressCountry: 'IN',
        },
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
      )}
      <PropertyDetailsClient propertyId={id} initialProperty={property} />
    </>
  );
}

export default function PropertyDetailsPage({ params }: PropertyPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f5f7f3] p-8">
          <div className="mx-auto max-w-6xl space-y-6">
            <div className="aspect-[16/9] w-full animate-pulse rounded-3xl bg-[#e5ebe4]" />
          </div>
        </div>
      }
    >
      <PropertyDetailsLoader params={params} />
    </Suspense>
  );
}
