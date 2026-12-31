'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import axios from 'axios';
import AdminEmptyState from '@/components/admin/AdminEmptyState';
import AdminLoading from '@/components/admin/AdminLoading';
import AdminTable from '@/components/admin/AdminTable';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import StatusBadge from '@/components/admin/StatusBadge';
import { deleteProperty, getProperties } from '@/services/propertyService';
import type {
  PaginationMeta,
  Property,
  PropertyFilters,
  PropertyStatus,
  PropertyType,
} from '@/types';
import { formatINR } from '@/utils/formatters';

const CITIES = [
  'Noida',
  'Greater Noida',
  'Delhi',
  'Gurugram',
  'Ghaziabad',
  'Bengaluru',
];

export default function AdminPropertiesPage() {
  const [filters, setFilters] = useState<PropertyFilters>({
    page: 1,
    limit: 10,
    sort: 'newest',
  });
  const [searchInput, setSearchInput] = useState('');
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [properties, setProperties] = useState<Property[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Property | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchList = useCallback((activeFilters: PropertyFilters) => {
    void getProperties(activeFilters)
      .then((res) => {
        setProperties(res.data);
        setPagination(res.pagination);
        setErrorMessage(null);
      })
      .catch((error: unknown) => {
        let message = 'Failed to fetch properties.';
        if (axios.isAxiosError<{ message?: string }>(error)) {
          message = error.response?.data?.message || message;
        }
        setErrorMessage(message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchList(filters);
  }, [filters, fetchList]);

  useEffect(() => {
    return () => {
      if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    };
  }, []);

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);

    searchTimerRef.current = setTimeout(() => {
      setLoading(true);
      setFilters((prev) => ({
        ...prev,
        search: value.trim() || undefined,
        page: 1,
      }));
    }, 350);
  };

  const updateFilter = (patch: Partial<PropertyFilters>) => {
    setLoading(true);
    setFeedback(null);
    setFilters((prev) => ({
      ...prev,
      ...patch,
      page: patch.page ?? 1,
    }));
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);
    setFeedback(null);
    try {
      await deleteProperty(deleteTarget._id);
      setFeedback(`"${deleteTarget.title}" was deleted.`);
      setDeleteTarget(null);
      setLoading(true);
      fetchList(filters);
    } catch (error: unknown) {
      let message = 'Unable to delete property.';
      if (axios.isAxiosError<{ message?: string }>(error)) {
        message = error.response?.data?.message || message;
      }
      setErrorMessage(message);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-[#0f1f17]">
            All Properties
          </h2>
          <p className="text-xs text-[#556b5e]">
            {pagination
              ? `${pagination.totalRecords} active properties`
              : 'Manage listings, pricing, and featured status'}
          </p>
        </div>

        <Link
          href="/admin/properties/new"
          className="rounded-xl bg-[#14532d] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#166534]"
        >
          + Add Property
        </Link>
      </div>

      {/* Filters Toolbar */}
      <div className="grid gap-3 rounded-2xl border border-[#dce3db] bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="Search title, city, locality..."
          aria-label="Search properties"
          className="rounded-xl border border-[#d4ddd2] px-3 py-2 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
        />

        <select
          aria-label="Filter by city"
          value={filters.city ?? ''}
          onChange={(e) =>
            updateFilter({ city: e.target.value || undefined })
          }
          className="rounded-xl border border-[#d4ddd2] bg-white px-3 py-2 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
        >
          <option value="">All Cities</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by status"
          value={filters.status ?? ''}
          onChange={(e) =>
            updateFilter({
              status: (e.target.value as PropertyStatus) || undefined,
            })
          }
          className="rounded-xl border border-[#d4ddd2] bg-white px-3 py-2 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
        >
          <option value="">All Statuses</option>
          <option value="Ready">Ready</option>
          <option value="Under Construction">Under Construction</option>
        </select>

        <select
          aria-label="Filter by property type"
          value={filters.propertyType ?? ''}
          onChange={(e) =>
            updateFilter({
              propertyType: (e.target.value as PropertyType) || undefined,
            })
          }
          className="rounded-xl border border-[#d4ddd2] bg-white px-3 py-2 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
        >
          <option value="">All Property Types</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Independent House">Independent House</option>
          <option value="Plot">Plot</option>
        </select>
      </div>

      {feedback && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
        >
          {feedback}
        </div>
      )}

      {loading && <AdminLoading rows={5} label="Loading properties..." />}

      {!loading && errorMessage && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center"
        >
          <p className="text-sm text-rose-800">{errorMessage}</p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              fetchList(filters);
            }}
            className="mt-3 rounded-xl bg-rose-900 px-4 py-2 text-xs font-semibold text-white"
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !errorMessage && properties.length === 0 && (
        <AdminEmptyState
          title="No properties match your filters"
          description="Try clearing your search filters or add a new property listing."
          actionLabel="Add Property"
          actionHref="/admin/properties/new"
        />
      )}

      {!loading && !errorMessage && properties.length > 0 && (
        <>
          <AdminTable
            headers={[
              'Property',
              'Location',
              'Price & BHK',
              'Status',
              'Flags',
              'Actions',
            ]}
          >
            {properties.map((prop) => (
              <tr key={prop._id} className="hover:bg-[#fafcf9]">
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-[#e9efe8]">
                      {prop.image ? (
                        <Image
                          src={prop.image}
                          alt={prop.title}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0">
                      <p className="max-w-[220px] truncate font-semibold text-[#112119]">
                        {prop.title}
                      </p>
                      <p className="text-xs text-[#556b5e]">
                        {prop.propertyType}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3.5 text-xs text-[#3b5043]">
                  <p className="font-medium text-[#112119]">{prop.city}</p>
                  <p>{prop.locality}</p>
                </td>

                <td className="px-4 py-3.5 text-xs">
                  <p className="font-semibold text-[#0f1f17]">
                    {formatINR(prop.price)}
                  </p>
                  <p className="text-[#556b5e]">{prop.bhk} BHK</p>
                </td>

                <td className="px-4 py-3.5">
                  <StatusBadge label={prop.status} />
                </td>

                <td className="px-4 py-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    <StatusBadge
                      label={prop.isActive ? 'Active' : 'Inactive'}
                    />
                    {prop.isFeatured && <StatusBadge label="Featured" />}
                  </div>
                </td>

                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/properties/${prop._id}/edit`}
                      className="rounded-lg border border-[#cfd9ce] bg-[#f7f9f6] px-3 py-1.5 text-xs font-semibold text-[#14532d] hover:border-[#14532d]"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(prop)}
                      className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </AdminTable>

          {pagination && pagination.totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dce3db] bg-white px-5 py-3">
              <p className="text-xs text-[#556b5e]">
                Page {pagination.currentPage} of {pagination.totalPages}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={pagination.currentPage <= 1}
                  onClick={() =>
                    updateFilter({ page: pagination.currentPage - 1 })
                  }
                  className="rounded-lg border border-[#d4ddd2] px-3 py-1.5 text-xs font-semibold text-[#1b3a2b] disabled:opacity-45"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={pagination.currentPage >= pagination.totalPages}
                  onClick={() =>
                    updateFilter({ page: pagination.currentPage + 1 })
                  }
                  className="rounded-lg border border-[#d4ddd2] px-3 py-1.5 text-xs font-semibold text-[#1b3a2b] disabled:opacity-45"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Property Listing"
        description={`Are you sure you want to delete "${deleteTarget?.title ?? ''}"? This will remove it from public listings while preserving enquiry history.`}
        confirmLabel="Delete Property"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
