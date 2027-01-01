'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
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
import {
  deleteContact,
  getContacts,
  updateContactStatus,
} from '@/services/contactService';
import type {
  ContactFilters,
  ContactMessage,
  ContactStatus,
  PaginationMeta,
} from '@/types';

const CONTACT_STATUSES: ContactStatus[] = ['New', 'Reviewed', 'Resolved'];

const ACTION_OPTIONS = [
  { value: 'status:New', label: 'Mark as New' },
  { value: 'status:Reviewed', label: 'Mark as Reviewed' },
  { value: 'status:Resolved', label: 'Mark as Resolved' },
  { value: 'delete', label: 'Delete Message' },
];

export default function AdminContactsPage() {
  const { showToast } = useAdminToast();
  const [filters, setFilters] = useState<ContactFilters>({
    page: 1,
    limit: 10,
  });
  const [searchInput, setSearchInput] = useState('');
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<ContactMessage | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchList = useCallback((activeFilters: ContactFilters) => {
    void getContacts(activeFilters)
      .then((res) => {
        setContacts(res.data);
        setPagination(res.pagination);
        setErrorMessage(null);
      })
      .catch((error: unknown) => {
        let msg = 'Failed to load contact messages.';
        if (axios.isAxiosError<{ message?: string }>(error)) {
          msg = error.response?.data?.message || msg;
        }
        setErrorMessage(msg);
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

  const updateFilter = (patch: Partial<ContactFilters>) => {
    setLoading(true);
    setFilters((prev) => ({
      ...prev,
      ...patch,
      page: patch.page ?? 1,
    }));
  };

  const handleStatusChange = async (
    contactId: string,
    nextStatus: ContactStatus
  ) => {
    try {
      await updateContactStatus(contactId, nextStatus);
      showToast(`Contact message marked as "${nextStatus}".`, 'success');
      fetchList(filters);
    } catch (error: unknown) {
      let msg = 'Unable to update status.';
      if (axios.isAxiosError<{ message?: string }>(error)) {
        msg = error.response?.data?.message || msg;
      }
      showToast(msg, 'error');
    }
  };

  const handleRowAction = (contact: ContactMessage, action: string) => {
    if (action === 'delete') {
      setDeleteTarget(contact);
      return;
    }

    if (action.startsWith('status:')) {
      const nextStatus = action.replace('status:', '') as ContactStatus;
      void handleStatusChange(contact._id, nextStatus);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);
    try {
      await deleteContact(deleteTarget._id);
      showToast(`Deleted message from "${deleteTarget.name}".`, 'success');
      setDeleteTarget(null);
      setLoading(true);
      fetchList(filters);
    } catch (error: unknown) {
      let msg = 'Unable to delete contact message.';
      if (axios.isAxiosError<{ message?: string }>(error)) {
        msg = error.response?.data?.message || msg;
      }
      showToast(msg, 'error');
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-[#e6e2da] bg-white p-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex-1">
          <FormInput
            id="admin-contact-search"
            label="Search Contact Messages"
            type="text"
            value={searchInput}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search by name, email, phone, or subject..."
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
          {CONTACT_STATUSES.map((st) => (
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

      {loading && <AdminLoading rows={5} label="Loading contact messages..." />}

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

      {!loading && !errorMessage && contacts.length === 0 && (
        <AdminEmptyState
          title="No contact messages found"
          description="General messages submitted from the Contact page or homepage will appear here."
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

      {!loading && !errorMessage && contacts.length > 0 && (
        <>
          <AdminTable
            headers={[
              'Sender',
              'Subject',
              'Message',
              'Status',
              'Date',
              'Actions',
            ]}
          >
            {contacts.map((item) => (
              <tr key={item._id} className="align-top hover:bg-[#faf9f6]">
                <td className="px-4 py-3.5 text-xs">
                  <p className="font-semibold text-[#1a1a18]">{item.name}</p>
                  <p className="text-[#4a4945]">{item.email}</p>
                  <p className="text-[#6e6d68]">{item.phone}</p>
                </td>

                <td className="px-4 py-3.5 text-xs font-medium text-[#1a1a18]">
                  {item.subject}
                </td>

                <td className="px-4 py-3.5 text-xs text-[#4a4945]">
                  <p className="max-w-xs whitespace-pre-wrap">{item.message}</p>
                </td>

                <td className="px-4 py-3.5">
                  <StatusBadge
                    label={item.status}
                    variant={
                      item.status === 'Resolved'
                        ? 'success'
                        : item.status === 'Reviewed'
                          ? 'info'
                          : 'warning'
                    }
                  />
                </td>

                <td className="px-4 py-3.5 text-xs whitespace-nowrap text-[#6e6d68]">
                  {new Date(item.createdAt).toLocaleDateString()}
                </td>

                <td className="min-w-[190px] px-4 py-3.5">
                  <SearchableSelect
                    id={`contact-action-${item._id}`}
                    label="Action"
                    hideLabel
                    portalMenu
                    options={ACTION_OPTIONS}
                    value=""
                    placeholder="Choose action..."
                    onChange={(act) => handleRowAction(item, act)}
                  />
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
        title="Delete Contact Message"
        description={`Are you sure you want to delete the message from "${deleteTarget?.name ?? ''}"?`}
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
