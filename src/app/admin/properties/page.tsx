'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import axios from 'axios';
import AdminEmptyState from '@/components/admin/AdminEmptyState';
import AdminLoading from '@/components/admin/AdminLoading';
import AdminTable from '@/components/admin/AdminTable';
import { useAdminToast } from '@/components/admin/AdminToast';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import StatusBadge from '@/components/admin/StatusBadge';
import Button from '@/components/common/Button';
import { FormInput } from '@/components/common/FormInput';
import SearchableSelect from '@/components/common/SearchableSelect';
import { deleteProperty, getProperties } from '@/services/propertyService';
import type {
  PaginationMeta,
  Property,
  PropertyFilters,
  PropertyStatus,
  PropertyType,
} from '@/types';
import { formatINR } from '@/utils/formatters';

const CITY_OPTIONS = [
  { value: '', label: 'All Cities' },
  { value: 'Nagpur', label: 'Nagpur' },
  { value: 'Noida', label: 'Noida' },
  { value: 'Greater Noida', label: 'Greater Noida' },
  { value: 'Delhi', label: 'Delhi' },
  { value: 'Gurugram', label: 'Gurugram' },
  { value: 'Ghaziabad', label: 'Ghaziabad' },
  { value: 'Bengaluru', label: 'Bengaluru' },
];

const STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: 'Ready', label: 'Ready' },
  { value: 'Under Construction', label: 'Under Construction' },
];

const TYPE_OPTIONS = [
  { value: '', label: 'All Property Types' },
  { value: 'Apartment', label: 'Apartment' },
  { value: 'Villa', label: 'Villa' },
  { value: 'Independent House', label: 'Independent House' },
  { value: 'Plot', label: 'Plot' },
];

export default function AdminPropertiesPage() {
  const { showToast } = useAdminToast();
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
    setFilters((prev) => ({
      ...prev,
      ...patch,
      page: patch.page ?? 1,
    }));
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);
    try {
      await deleteProperty(deleteTarget._id);
      showToast(`"${deleteTarget.title}" was deleted.`, 'success');
      setDeleteTarget(null);
      setLoading(true);
      fetchList(filters);
    } catch (error: unknown) {
      let message = 'Unable to delete property.';
      if (axios.isAxiosError<{ message?: string }>(error)) {
        message = error.response?.data?.message || message;
      }
      showToast(message, 'error');
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-medium text-[#1a1a18]">
            All Properties
          </h2>
          <p className="text-xs text-[#6e6d68]">
            {pagination
              ? `${pagination.totalRecords} active properties`
              : 'Manage listings, pricing, and featured status'}
          </p>
        </div>

        <Link
          href="/admin/properties/new"
          className="rounded-md bg-[#b56b45] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#9f5b38]"
        >
          + Add Property
        </Link>
      </div>

      {/* Filters Toolbar */}
      <div className="grid gap-3 rounded-2xl border border-[#e6e2da] bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <FormInput
          id="admin-prop-search"
          label="Search"
          type="text"
          value={searchInput}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="Title, city, locality..."
        />

        <SearchableSelect
          id="admin-filter-city"
          label="City"
          options={CITY_OPTIONS}
          value={filters.city ?? ''}
          onChange={(val) => updateFilter({ city: val || undefined })}
          searchPlaceholder="Filter city..."
        />

        <SearchableSelect
          id="admin-filter-status"
          label="Status"
          options={STATUS_OPTIONS}
          value={filters.status ?? ''}
          onChange={(val) =>
            updateFilter({ status: (val as PropertyStatus) || undefined })
          }
          searchPlaceholder="Filter status..."
        />

        <SearchableSelect
          id="admin-filter-type"
          label="Property Type"
          options={TYPE_OPTIONS}
          value={filters.propertyType ?? ''}
          onChange={(val) =>
            updateFilter({ propertyType: (val as PropertyType) || undefined })
          }
          searchPlaceholder="Filter type..."
        />
      </div>

      {loading && <AdminLoading rows={5} label="Loading properties..." />}

      {!loading && errorMessage && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center"
        >
          <p className="text-sm text-rose-800">{errorMessage}</p>
          <Button
            variant="danger"
            size="sm"
            onClick={() => {
              setLoading(true);
              fetchList(filters);
            }}
            className="mt-3"
          >
            Retry
          </Button>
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
              <tr key={prop._id} className="hover:bg-[#faf9f6]">
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-[#eae7df]">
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
                      <p className="max-w-[220px] truncate font-semibold text-[#1a1a18]">
                        {prop.title}
                      </p>
                      <p className="text-xs text-[#6e6d68]">
                        {prop.propertyType}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3.5 text-xs text-[#4a4945]">
                  <p className="font-medium text-[#1a1a18]">{prop.city}</p>
                  <p>{prop.locality}</p>
                </td>

                <td className="px-4 py-3.5 text-xs">
                  <p className="font-semibold text-[#1a1a18]">
                    {formatINR(prop.price)}
                  </p>
                  <p className="text-[#6e6d68]">{prop.bhk} BHK</p>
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
                      className="rounded-md border border-[#dedad0] bg-[#faf9f6] px-3 py-1.5 text-xs font-semibold text-[#b56b45] hover:border-[#b56b45]"
                    >
                      Edit
                    </Link>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => setDeleteTarget(prop)}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </AdminTable>

          {pagination && pagination.totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6e2da] bg-white px-5 py-3">
              <p className="text-xs text-[#6e6d68]">
                Page {pagination.currentPage} of {pagination.totalPages}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={pagination.currentPage <= 1}
                  onClick={() =>
                    updateFilter({ page: pagination.currentPage - 1 })
                  }
                >
                  Previous
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={pagination.currentPage >= pagination.totalPages}
                  onClick={() =>
                    updateFilter({ page: pagination.currentPage + 1 })
                  }
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Property Listing"
        description={`Are you sure you want to delete "${deleteTarget?.title ?? ''}"? This will remove it from public listings while preserving enquiry history.`}
        confirmLabel="Yes, Delete"
        cancelLabel="No, Keep"
        variant="danger"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
