'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import AdminEmptyState from '@/components/admin/AdminEmptyState';
import AdminLoading from '@/components/admin/AdminLoading';
import AdminTable from '@/components/admin/AdminTable';
import { useAdminToast } from '@/components/admin/AdminToast';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import EnquiryDetailsModal from '@/components/admin/EnquiryDetailsModal';
import StatusBadge from '@/components/admin/StatusBadge';
import Button from '@/components/common/Button';
import { FormInput } from '@/components/common/FormInput';
import SearchableSelect from '@/components/common/SearchableSelect';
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

const ACTION_OPTIONS = [
  { value: 'view', label: 'View Details & Reply' },
  { value: 'status:New', label: 'Mark as New' },
  { value: 'status:Contacted', label: 'Mark as Contacted' },
  { value: 'status:Closed', label: 'Mark as Closed' },
  { value: 'delete', label: 'Delete Enquiry' },
];

export default function AdminEnquiriesPage() {
  const { showToast } = useAdminToast();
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

  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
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
    try {
      await updateEnquiryStatus(enquiryId, nextStatus);
      showToast(`Enquiry status updated to "${nextStatus}".`, 'success');
      fetchList(filters);
    } catch (error: unknown) {
      let message = 'Unable to update enquiry status.';
      if (axios.isAxiosError<{ message?: string }>(error)) {
        message = error.response?.data?.message || message;
      }
      showToast(message, 'error');
    }
  };

  const handleRowAction = (enquiry: Enquiry, action: string) => {
    if (action === 'view') {
      setSelectedEnquiry(enquiry);
      return;
    }

    if (action === 'delete') {
      setDeleteTarget(enquiry);
      return;
    }

    if (action.startsWith('status:')) {
      const nextStatus = action.replace('status:', '') as EnquiryStatus;
      void handleStatusChange(enquiry._id, nextStatus);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);
    try {
      await deleteEnquiry(deleteTarget._id);
      showToast(`Enquiry from "${deleteTarget.name}" deleted.`, 'success');
      setDeleteTarget(null);
      setLoading(true);
      fetchList(filters);
    } catch (error: unknown) {
      let message = 'Unable to delete enquiry.';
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
      <div>
        <h2 className="text-lg font-medium text-[#1a1a18]">
          Enquiry Management
        </h2>
        <p className="text-xs text-[#6e6d68]">
          {pagination
            ? `${pagination.totalRecords} total enquiries`
            : 'Track, reply, update, and resolve property enquiries'}
        </p>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#e6e2da] bg-white p-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex-1">
          <FormInput
            id="admin-enquiry-search"
            label="Search Enquiries"
            type="text"
            value={searchInput}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search by name, email, or phone..."
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant={filters.status === undefined ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => updateFilter({ status: undefined })}
          >
            All
          </Button>
          {ENQUIRY_STATUSES.map((st) => (
            <Button
              key={st}
              variant={filters.status === st ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => updateFilter({ status: st })}
            >
              {st}
            </Button>
          ))}
        </div>
      </div>

      {loading && <AdminLoading rows={5} label="Loading enquiries..." />}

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
                <tr key={enq._id} className="align-top hover:bg-[#faf9f6]">
                  <td className="px-4 py-3.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setSelectedEnquiry(enq)}
                      className="cursor-pointer text-left font-semibold text-[#1a1a18] hover:text-[#b56b45]"
                    >
                      {enq.name}
                    </button>
                    <p className="text-[#4a4945]">{enq.email}</p>
                    <p className="text-[#6e6d68]">{enq.phone}</p>
                  </td>

                  <td className="px-4 py-3.5 text-xs">
                    {propertyInfo ? (
                      <>
                        <p className="max-w-[200px] truncate font-semibold text-[#1a1a18]">
                          {propertyInfo.title}
                        </p>
                        <p className="text-[#6e6d68]">
                          {propertyInfo.locality}, {propertyInfo.city}
                        </p>
                      </>
                    ) : (
                      <span className="text-[#6e6d68]">Property</span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 text-xs text-[#4a4945]">
                    <button
                      type="button"
                      onClick={() => setSelectedEnquiry(enq)}
                      className="max-w-xs cursor-pointer text-left line-clamp-2 hover:text-[#1a1a18]"
                    >
                      {enq.message}
                    </button>
                  </td>

                  <td className="px-4 py-3.5">
                    <StatusBadge label={enq.status} />
                  </td>

                  <td className="px-4 py-3.5 text-xs whitespace-nowrap text-[#6e6d68]">
                    {new Date(enq.createdAt).toLocaleDateString()}
                  </td>

                  <td className="min-w-[190px] px-4 py-3.5">
                    <SearchableSelect
                      id={`enquiry-action-${enq._id}`}
                      label="Action"
                      hideLabel
                      portalMenu
                      options={ACTION_OPTIONS}
                      value=""
                      placeholder="Choose action..."
                      searchPlaceholder="Search action..."
                      onChange={(act) => handleRowAction(enq, act)}
                    />
                  </td>
                </tr>
              );
            })}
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

      <EnquiryDetailsModal
        key={selectedEnquiry?._id ?? 'closed'}
        enquiry={selectedEnquiry}
        onClose={() => setSelectedEnquiry(null)}
        onStatusChange={handleStatusChange}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Enquiry"
        description={`Are you sure you want to permanently delete the enquiry from "${deleteTarget?.name ?? ''}"?`}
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
