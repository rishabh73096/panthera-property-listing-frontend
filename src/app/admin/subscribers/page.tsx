'use client';

import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import axios from 'axios';
import AdminEmptyState from '@/components/admin/AdminEmptyState';
import AdminLoading from '@/components/admin/AdminLoading';
import AdminTable from '@/components/admin/AdminTable';
import { useAdminToast } from '@/components/admin/AdminToast';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import StatusBadge from '@/components/admin/StatusBadge';
import Button from '@/components/common/Button';
import { FormInput, FormTextarea } from '@/components/common/FormInput';
import {
  deleteSubscriber,
  getSubscribers,
  sendSubscriberMockEmail,
} from '@/services/subscriberService';
import type {
  PaginationMeta,
  Subscriber,
  SubscriberFilters,
} from '@/types';

type ComposerTarget =
  | { mode: 'single'; subscriber: Subscriber }
  | { mode: 'selected'; ids: string[] }
  | { mode: 'all' };

export default function AdminSubscribersPage() {
  const { showToast } = useAdminToast();
  const [filters, setFilters] = useState<SubscriberFilters>({
    page: 1,
    limit: 20,
  });
  const [searchInput, setSearchInput] = useState('');
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [composerTarget, setComposerTarget] = useState<ComposerTarget | null>(
    null
  );
  const [subject, setSubject] = useState(
    'New Featured Residences in Nagpur — Panthera Properties'
  );
  const [message, setMessage] = useState(
    'Hello,\n\nWe have added new verified residential apartments and villas in Nagpur. Visit our listings page to explore floor plans and schedule a private viewing.\n\nBest regards,\nPanthera Advisory Team'
  );
  const [sendingEmail, setSendingEmail] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<Subscriber | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchList = useCallback((activeFilters: SubscriberFilters) => {
    void getSubscribers(activeFilters)
      .then((res) => {
        setSubscribers(res.data);
        setPagination(res.pagination);
        setErrorMessage(null);
      })
      .catch((error: unknown) => {
        let msg = 'Failed to load subscribers.';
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
      setSelectedIds([]);
      setFilters((prev) => ({
        ...prev,
        search: value.trim() || undefined,
        page: 1,
      }));
    }, 350);
  };

  const allOnPageSelected =
    subscribers.length > 0 &&
    subscribers.every((sub) => selectedIds.includes(sub._id));

  const toggleSelectAll = () => {
    if (allOnPageSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(subscribers.map((sub) => sub._id));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSendMockEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!composerTarget) return;

    if (subject.trim().length < 3) {
      showToast('Subject must be at least 3 characters.', 'error');
      return;
    }
    if (message.trim().length < 10) {
      showToast('Message must be at least 10 characters.', 'error');
      return;
    }

    setSendingEmail(true);
    try {
      const payload =
        composerTarget.mode === 'all'
          ? { sendToAll: true, subject, message }
          : composerTarget.mode === 'selected'
            ? { subscriberIds: composerTarget.ids, subject, message }
            : { subscriberIds: [composerTarget.subscriber._id], subject, message };

      const res = await sendSubscriberMockEmail(payload);
      showToast(res.message, 'success');
      setComposerTarget(null);
      setSelectedIds([]);
      fetchList(filters);
    } catch (error: unknown) {
      let msg = 'Unable to send mock email.';
      if (axios.isAxiosError<{ message?: string }>(error)) {
        msg = error.response?.data?.message || msg;
      }
      showToast(msg, 'error');
    } finally {
      setSendingEmail(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);
    try {
      await deleteSubscriber(deleteTarget._id);
      showToast(`Removed subscriber "${deleteTarget.email}".`, 'success');
      setDeleteTarget(null);
      setSelectedIds((prev) => prev.filter((id) => id !== deleteTarget._id));
      setLoading(true);
      fetchList(filters);
    } catch (error: unknown) {
      let msg = 'Unable to delete subscriber.';
      if (axios.isAxiosError<{ message?: string }>(error)) {
        msg = error.response?.data?.message || msg;
      }
      showToast(msg, 'error');
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const composerRecipientLabel =
    composerTarget?.mode === 'single'
      ? composerTarget.subscriber.email
      : composerTarget?.mode === 'selected'
        ? `${composerTarget.ids.length} selected ${
            composerTarget.ids.length === 1 ? 'subscriber' : 'subscribers'
          }`
        : 'All active subscribers';

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#e6e2da] bg-white p-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex-1">
          <FormInput
            id="admin-subscriber-search"
            label="Search Subscribers"
            type="text"
            value={searchInput}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search by subscriber email..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {selectedIds.length > 0 && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() =>
                setComposerTarget({ mode: 'selected', ids: selectedIds })
              }
            >
              Send Mock Email to Selected ({selectedIds.length})
            </Button>
          )}

          <Button
            type="button"
            variant="primary"
            size="sm"
            disabled={subscribers.length === 0}
            onClick={() => setComposerTarget({ mode: 'all' })}
          >
            Send Mock Email to All
          </Button>
        </div>
      </div>

      {loading && <AdminLoading rows={5} label="Loading subscribers..." />}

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

      {!loading && !errorMessage && subscribers.length === 0 && (
        <AdminEmptyState
          title="No subscribers yet"
          description="Newsletter signups from the website will appear here so you can send property updates."
          actionLabel={filters.search ? 'Clear Search' : undefined}
          onAction={
            filters.search
              ? () => {
                  setSearchInput('');
                  setFilters((prev) => ({ ...prev, search: undefined, page: 1 }));
                }
              : undefined
          }
        />
      )}

      {!loading && !errorMessage && subscribers.length > 0 && (
        <>
          <div className="flex items-center justify-between rounded-xl border border-[#e6e2da] bg-white px-4 py-2.5 text-xs text-[#5a5954]">
            <label className="flex cursor-pointer items-center gap-2.5 font-medium text-[#1a1a18]">
              <input
                type="checkbox"
                checked={allOnPageSelected}
                onChange={toggleSelectAll}
                className="h-4 w-4 rounded border-[#dedad0] accent-[#9f5430]"
              />
              Select All on Page ({subscribers.length})
            </label>
            <span>
              {pagination ? `${pagination.totalRecords} total subscribers` : ''}
            </span>
          </div>

          <AdminTable
            headers={[
              'Select',
              'Subscriber Email',
              'Status',
              'Emails Sent',
              'Subscribed On',
              'Actions',
            ]}
          >
            {subscribers.map((sub) => {
              const isChecked = selectedIds.includes(sub._id);
              return (
                <tr key={sub._id} className="align-middle hover:bg-[#faf9f6]">
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      aria-label={`Select ${sub.email}`}
                      checked={isChecked}
                      onChange={() => toggleRow(sub._id)}
                      className="h-4 w-4 cursor-pointer rounded border-[#dedad0] accent-[#9f5430]"
                    />
                  </td>

                  <td className="px-4 py-3.5 text-xs font-semibold text-[#1a1a18] sm:text-sm">
                    {sub.email}
                  </td>

                  <td className="px-4 py-3.5">
                    <StatusBadge
                      label={sub.status}
                      variant={sub.status === 'Active' ? 'success' : 'neutral'}
                    />
                  </td>

                  <td className="px-4 py-3.5 text-xs text-[#4a4945]">
                    {sub.emailsSentCount}{' '}
                    {sub.lastEmailedAt && (
                      <span className="text-[#6e6d68]">
                        (last {new Date(sub.lastEmailedAt).toLocaleDateString()})
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 text-xs whitespace-nowrap text-[#6e6d68]">
                    {new Date(sub.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-4 py-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                          setComposerTarget({ mode: 'single', subscriber: sub })
                        }
                      >
                        Send Mock Email
                      </Button>
                      <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        onClick={() => setDeleteTarget(sub)}
                      >
                        Delete
                      </Button>
                    </div>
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
                  onClick={() => {
                    setLoading(true);
                    setFilters((prev) => ({
                      ...prev,
                      page: pagination.currentPage - 1,
                    }));
                  }}
                >
                  Previous
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={pagination.currentPage >= pagination.totalPages}
                  onClick={() => {
                    setLoading(true);
                    setFilters((prev) => ({
                      ...prev,
                      page: pagination.currentPage + 1,
                    }));
                  }}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      {composerTarget &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="mock-subscriber-email-title"
            onClick={() => {
              if (!sendingEmail) setComposerTarget(null);
            }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92svh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#e6e2da] bg-[#faf9f6] p-4 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#e6e2da] pb-4">
                <div>
                  <h2
                    id="mock-subscriber-email-title"
                    className="text-lg font-semibold text-[#1a1a18]"
                  >
                    Send Mock Email to Subscribers
                  </h2>
                  <p className="mt-1 text-xs text-[#6e6d68]">
                    Recipients:{' '}
                    <span className="font-semibold text-[#9f5430]">
                      {composerRecipientLabel}
                    </span>
                  </p>
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  disabled={sendingEmail}
                  onClick={() => setComposerTarget(null)}
                >
                  Close
                </Button>
              </div>

              <form
                onSubmit={(e) => void handleSendMockEmail(e)}
                className="mt-5 space-y-4 rounded-2xl border border-[#e6e2da] bg-white p-4 sm:p-5"
              >
                <FormInput
                  id="subscriber-email-subject"
                  label="Email Subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />

                <FormTextarea
                  id="subscriber-email-body"
                  label="Message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />

                <div className="flex flex-wrap items-center justify-end gap-2.5">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    disabled={sendingEmail}
                    onClick={() => setComposerTarget(null)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    loading={sendingEmail}
                  >
                    {sendingEmail ? 'Sending...' : 'Send Mock Email'}
                  </Button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Subscriber"
        description={`Are you sure you want to remove "${deleteTarget?.email ?? ''}" from the newsletter list?`}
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
