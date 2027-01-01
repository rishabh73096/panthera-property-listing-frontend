'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import StatusBadge from '@/components/admin/StatusBadge';
import { useAdminToast } from '@/components/admin/AdminToast';
import Button from '@/components/common/Button';
import { FormInput, FormTextarea } from '@/components/common/FormInput';
import type { Enquiry, EnquiryStatus } from '@/types';

interface EnquiryDetailsModalProps {
  enquiry: Enquiry | null;
  onClose: () => void;
  onStatusChange: (id: string, status: EnquiryStatus) => Promise<void>;
}

export default function EnquiryDetailsModal({
  enquiry,
  onClose,
  onStatusChange,
}: EnquiryDetailsModalProps) {
  const { showToast } = useAdminToast();
  const initialPropertyTitle =
    enquiry && typeof enquiry.propertyId === 'object' && enquiry.propertyId
      ? enquiry.propertyId.title
      : 'your property enquiry';

  const [subject, setSubject] = useState(
    enquiry ? `Re: ${initialPropertyTitle} — Panthera Properties` : ''
  );
  const [replyBody, setReplyBody] = useState(
    enquiry
      ? `Hi ${enquiry.name},\n\nThank you for reaching out regarding ${initialPropertyTitle}. Our advisory team would be glad to assist you with floor plans and viewing availability.\n\nBest regards,\nPanthera Advisory Team`
      : ''
  );
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!enquiry) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !sending) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enquiry, sending, onClose]);

  if (!enquiry || typeof document === 'undefined') {
    return null;
  }

  const propertyInfo =
    typeof enquiry.propertyId === 'object' && enquiry.propertyId
      ? enquiry.propertyId
      : null;

  const handleSendMockEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!subject.trim() || !replyBody.trim()) {
      showToast('Please enter both an email subject and reply message.', 'error');
      return;
    }

    setSending(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 400));
      if (enquiry.status === 'New') {
        await onStatusChange(enquiry._id, 'Contacted');
      }
      showToast(
        `Mock email reply sent to ${enquiry.email}.`,
        'success'
      );
      onClose();
    } finally {
      setSending(false);
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-details-title"
      onClick={() => {
        if (!sending) onClose();
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#e6e2da] bg-[#faf9f6] p-5 shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#e6e2da] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2
                id="enquiry-details-title"
                className="text-lg font-semibold text-[#1a1a18]"
              >
                Enquiry Details
              </h2>
              <StatusBadge label={enquiry.status} />
            </div>
            <p className="mt-1 text-xs text-[#6e6d68]">
              Submitted on {new Date(enquiry.createdAt).toLocaleString()}
            </p>
          </div>

          <Button
            variant="secondary"
            size="sm"
            disabled={sending}
            onClick={onClose}
          >
            Close
          </Button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#e6e2da] bg-white p-4 text-xs">
            <p className="font-semibold tracking-wider text-[#b56b45] uppercase">
              Enquirer
            </p>
            <p className="mt-2 text-sm font-semibold text-[#1a1a18]">
              {enquiry.name}
            </p>
            <p className="mt-1 text-[#4a4945]">{enquiry.email}</p>
            <p className="mt-0.5 text-[#6e6d68]">{enquiry.phone}</p>
          </div>

          <div className="rounded-xl border border-[#e6e2da] bg-white p-4 text-xs">
            <p className="font-semibold tracking-wider text-[#b56b45] uppercase">
              Property
            </p>
            {propertyInfo ? (
              <Link
                href={`/properties/${propertyInfo._id}`}
                onClick={onClose}
                className="group mt-2 block rounded-lg transition"
              >
                <p className="text-sm font-semibold text-[#1a1a18] transition group-hover:text-[#9f5430] group-hover:underline">
                  {propertyInfo.title}
                </p>
                <p className="mt-1 text-[#6e6d68]">
                  {propertyInfo.locality}, {propertyInfo.city}
                </p>
                <span className="mt-2 inline-flex items-center text-[11px] font-semibold text-[#9f5430]">
                  View Property &rarr;
                </span>
              </Link>
            ) : (
              <p className="mt-2 text-[#6e6d68]">Property reference</p>
            )}
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-[#e6e2da] bg-white p-4">
          <p className="text-xs font-semibold tracking-wider text-[#b56b45] uppercase">
            Visitor Message
          </p>
          <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap text-[#2f2e2a]">
            {enquiry.message}
          </p>
        </div>

        <form
          onSubmit={(e) => void handleSendMockEmail(e)}
          className="mt-5 space-y-4 rounded-xl border border-[#e6e2da] bg-white p-4 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold tracking-wider text-[#1a1a18] uppercase">
              Email Reply (Mock)
            </p>
            <span className="rounded-full bg-[#faf4f0] px-2.5 py-0.5 text-[11px] font-medium text-[#8c4c2c]">
              To: {enquiry.email}
            </span>
          </div>

          <FormInput
            id="mock-reply-subject"
            label="Subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <FormTextarea
            id="mock-reply-body"
            label="Reply Message"
            rows={4}
            required
            value={replyBody}
            onChange={(e) => setReplyBody(e.target.value)}
          />

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={sending}
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              loading={sending}
            >
              {sending ? 'Sending...' : 'Send Email Reply (Mock)'}
            </Button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
