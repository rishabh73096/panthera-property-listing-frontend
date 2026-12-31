'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import AdminEmptyState from '@/components/admin/AdminEmptyState';
import AdminLoading from '@/components/admin/AdminLoading';
import AdminTable from '@/components/admin/AdminTable';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import StatusBadge from '@/components/admin/StatusBadge';
import {
  deleteEnquiry,
  getEnquiries,
  updateEnquiryStatus,
} from '@/services/enquiryService';
import type {
  Enquiry,
  EnquiryFilters,
  EnquiryStatus,
  PaginationMeta,
} from '@/types';

const ENQUIRY_STATUSES: EnquiryStatus[] = ['New', 'Contacted', 'Closed'];

export default function AdminEnquiriesPage() {
  const [filters, setFilters] = useState<EnquiryFilters>({
    page: 1,
    limit: 10,
    sort: 'newest',
  });
  const [searchInput, setSearchInput] = useState('');
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Enquiry | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchList = useCallback((activeFilters: EnquiryFilters) => {
    void getEnquiries(activeFilters)
      .then((res) => {
        setEnquiries(res.data);
        setPagination(res.pagination);
        setErrorMessage(null);
      })
      .catch((error: unknown) => {
        let message = 'Failed to load enquiries.';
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

  const updateFilter = (patch: Partial<EnquiryFilters>) => {
    setLoading(true);
    setFeedback(null);
    setFilters((prev) => ({
      ...prev,
      ...patch,
      page: patch.page ?? 1,
    }));
  };

  const handleStatusChange = async (
    enquiryId: string,
    nextStatus: EnquiryStatus
  ) => {
    setUpdatingId(enquiryId);
    setFeedback(null);
    setErrorMessage(null);

    try {
      await updateEnquiryStatus(enquiryId, nextStatus);
      setFeedback(`Enquiry status updated to "${nextStatus}".`);
      fetchList(filters);
    } catch (error: unknown) {
      let message = 'Unable to update enquiry status.';
      if (axios.isAxiosError<{ message?: string }>(error)) {
        message = error.response?.data?.message || message;
      }
      setErrorMessage(message);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);
    setFeedback(null);
    try {
      await deleteEnquiry(deleteTarget._id);
      setFeedback(`Enquiry from "${deleteTarget.name}" deleted.`);
      setDeleteTarget(null);
      setLoading(true);
      fetchList(filters);
    } catch (error: unknown) {
      let message = 'Unable to delete enquiry.';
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
      <div>
        <h2 className="text-lg font-semibold text-[#0f1f17]">
          Enquiry Management
        </h2>
        <p className="text-xs text-[#556b5e]">
          {pagination
            ? `${pagination.totalRecords} total enquiries`
            : 'Track, update, and resolve property enquiries'}
        </p>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#dce3db] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="Search by name, email, or phone..."
          aria-label="Search enquiries"
          className="flex-1 rounded-xl border border-[#d4ddd2] px-3.5 py-2 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
        />

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => updateFilter({ status: undefined })}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              filters.status === undefined
                ? 'border-[#14532d] bg-[#14532d] text-white'
                : 'border-[#d4ddd2] bg-white text-[#33483b]'
            }`}
          >
            All
          </button>
          {ENQUIRY_STATUSES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => updateFilter({ status: st })}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                filters.status === st
                  ? 'border-[#14532d] bg-[#14532d] text-white'
                  : 'border-[#d4ddd2] bg-white text-[#33483b]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
        >
          {feedback}
        </div>
      )}

      {loading && <AdminLoading rows={5} label="Loading enquiries..." />}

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

      {!loading && !errorMessage && enquiries.length === 0 && (
        <AdminEmptyState
          title="No enquiries found"
          description="No enquiries match the selected status or search criteria."
          actionLabel={
            filters.status || filters.search ? 'Reset Filters' : undefined
          }
          onAction={
            filters.status || filters.search
              ? () => {
                  setSearchInput('');
                  updateFilter({ status: undefined, search: undefined });
                }
              : undefined
          }
        />
      )}

      {!loading && !errorMessage && enquiries.length > 0 && (
        <>
          <AdminTable
            headers={[
              'Enquirer',
              'Property',
              'Message',
              'Status',
              'Date',
              'Actions',
            ]}
          >
            {enquiries.map((enq) => {
              const propertyInfo =
                typeof enq.propertyId === 'object' && enq.propertyId
                  ? enq.propertyId
                  : null;

              return (
                <tr key={enq._id} className="align-top hover:bg-[#fafcf9]">
                  <td className="px-4 py-3.5 text-xs">
                    <p className="font-semibold text-[#112119]">{enq.name}</p>
                    <p className="text-[#43584c]">{enq.email}</p>
                    <p className="text-[#556b5e]">{enq.phone}</p>
                  </td>

                  <td className="px-4 py-3.5 text-xs">
                    {propertyInfo ? (
                      <>
                        <p className="max-w-[200px] truncate font-semibold text-[#112119]">
                          {propertyInfo.title}
                        </p>
                        <p className="text-[#556b5e]">
                          {propertyInfo.locality}, {propertyInfo.city}
                        </p>
                      </>
                    ) : (
                      <span className="text-[#556b5e]">Property</span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 text-xs text-[#3b5043]">
                    <p className="max-w-xs line-clamp-3">{enq.message}</p>
                  </td>

                  <td className="px-4 py-3.5">
                    <div className="space-y-1.5">
                      <StatusBadge label={enq.status} />
                      <select
                        aria-label={`Update status for ${enq.name}`}
                        value={enq.status}
                        disabled={updatingId === enq._id}
                        onChange={(e) =>
                          void handleStatusChange(
                            enq._id,
                            e.target.value as EnquiryStatus
                          )
                        }
                        className="block rounded-lg border border-[#d4ddd2] bg-white px-2 py-1 text-xs font-medium text-[#112119] focus:border-[#14532d] focus:outline-none disabled:opacity-50"
                      >
                        {ENQUIRY_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>

                  <td className="px-4 py-3.5 text-xs whitespace-nowrap text-[#556b5e]">
                    {new Date(enq.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(enq)}
                      className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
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
        title="Delete Enquiry"
        description={`Are you sure you want to permanently delete the enquiry from "${deleteTarget?.name ?? ''}"?`}
        confirmLabel="Delete Enquiry"
        loading={deleting}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
