'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import axios from 'axios';
import AdminEmptyState from '@/components/admin/AdminEmptyState';
import AdminLoading from '@/components/admin/AdminLoading';
import PropertyForm from '@/components/admin/PropertyForm';
import { getPropertyById } from '@/services/propertyService';
import type { Property } from '@/types';

function EditPropertyContent() {
  const params = useParams<{ id: string }>();
  const propertyId = params?.id ?? '';

  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!propertyId) return;

    let active = true;

    void getPropertyById(propertyId)
      .then((res) => {
        if (active) {
          setProperty(res.data);
          setErrorMessage(null);
        }
      })
      .catch((error: unknown) => {
        if (!active) return;
        let message = 'Unable to load property for editing.';
        if (axios.isAxiosError<{ message?: string }>(error)) {
          if (error.response?.status === 404) {
            message = 'Property not found or no longer active.';
          } else if (error.response?.status === 400) {
            message = 'Invalid property ID.';
          } else if (error.response?.data?.message) {
            message = error.response.data.message;
          }
        }
        setErrorMessage(message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [propertyId]);

  if (loading) {
    return <AdminLoading rows={6} label="Loading property details..." />;
  }

  if (errorMessage || !property) {
    return (
      <AdminEmptyState
        title="Property Not Found"
        description={errorMessage || 'The requested property could not be loaded.'}
        actionLabel="Back to Properties"
        actionHref="/admin/properties"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[#0f1f17]">
            Edit: {property.title}
          </h2>
          <p className="text-xs text-[#556b5e]">
            Update property specifications, pricing, or visibility.
          </p>
        </div>
        <Link
          href="/admin/properties"
          className="text-xs font-semibold text-[#b56b45] hover:underline"
        >
          &larr; Back to Properties
        </Link>
      </div>

      <PropertyForm mode="edit" initialProperty={property} />
    </div>
  );
}

export default function EditPropertyPage() {
  return (
    <Suspense fallback={<AdminLoading rows={6} />}>
      <EditPropertyContent />
    </Suspense>
  );
}
