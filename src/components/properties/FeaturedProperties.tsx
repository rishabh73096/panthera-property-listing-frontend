'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Button from '@/components/common/Button';
import { getProperties } from '@/services/propertyService';
import type { Property } from '@/types';
import PropertyCard from './PropertyCard';

export default function FeaturedProperties() {
  const [featured, setFeatured] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    getProperties({ isFeatured: true, limit: 6, sort: 'newest' })
      .then((res) => {
        if (active) {
          setFeatured(res.data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!active) return;
        let message =
          'Unable to load featured properties right now. Please check your connection and try again.';
        if (axios.isAxiosError<{ message?: string }>(err)) {
          message = err.response?.data?.message || message;
        }
        setError(message);
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [retryCount]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryCount((count) => count + 1);
  };

  if (loading) {
    return (
      <div
        aria-label="Loading featured properties"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: 3 }).map((_, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl border border-[#e6e2da] bg-white"
          >
            <div className="aspect-[4/3] w-full animate-pulse bg-[#ece8df]" />
            <div className="space-y-3 p-5">
              <div className="h-5 w-2/3 animate-pulse rounded bg-[#ece8df]" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-[#f3f0ea]" />
              <div className="h-4 w-3/4 animate-pulse rounded bg-[#f3f0ea]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center"
      >
        <p className="text-sm font-medium text-rose-800">{error}</p>
        <Button
          type="button"
          variant="danger"
          size="sm"
          onClick={handleRetry}
          className="mt-4"
        >
          Retry
        </Button>
      </div>
    );
  }

  if (featured.length === 0) {
    return (
      <div className="rounded-2xl border border-[#e6e2da] bg-white p-6 text-center text-sm text-[#5a5954]">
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
