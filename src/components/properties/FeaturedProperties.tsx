'use client';

import { useEffect, useState } from 'react';
import { getProperties } from '@/services/propertyService';
import type { Property } from '@/types';
import PropertyCard from './PropertyCard';

export default function FeaturedProperties() {
  const [featured, setFeatured] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    getProperties({ isFeatured: true, limit: 6, sort: 'newest' })
      .then((res) => {
        if (active) {
          setFeatured(res.data);
          setError(null);
        }
      })
      .catch(() => {
        if (active) {
          setError('Featured listings are unavailable while the API is offline.');
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl border border-[#dce3db] bg-white"
          >
            <div className="aspect-[16/10] w-full animate-pulse bg-[#e6ece5]" />
            <div className="space-y-3 p-5">
              <div className="h-5 w-1/2 animate-pulse rounded bg-[#e6ece5]" />
              <div className="h-4 w-3/4 animate-pulse rounded bg-[#eef2ed]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-[#dce3db] bg-white p-6 text-sm text-[#556b5e]">
        {error}
      </div>
    );
  }

  if (featured.length === 0) {
    return (
      <div className="rounded-2xl border border-[#dce3db] bg-white p-6 text-sm text-[#556b5e]">
        No featured properties available right now.
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {featured.map((property) => (
        <PropertyCard key={property._id} property={property} />
      ))}
    </div>
  );
}
