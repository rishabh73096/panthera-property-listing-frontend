'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import AdminLoginForm from './AdminLoginForm';

interface AdminLoginModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function AdminLoginModal({
  open,
  onClose,
  onSuccess,
}: AdminLoginModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-[#e6e2da] bg-[#faf9f6] p-6 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close admin login modal"
          className="absolute top-4 right-4 cursor-pointer rounded-lg border border-[#dedad0] bg-white px-2.5 py-1 text-xs font-semibold text-[#4a4945] transition hover:border-[#b56b45] hover:text-[#b56b45]"
        >
          Close
        </button>

        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#b56b45] text-xs font-bold text-white">
            PP
          </span>
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#1a1a18] uppercase">
              PANTHERA
            </p>
            <p className="text-[11px] text-[#6e6d68]">Admin Console Sign In</p>
          </div>
        </div>

        <h2
          id="admin-modal-title"
          className="mt-5 text-2xl font-light tracking-tight text-[#1a1a18]"
        >
          Sign in to Admin
        </h2>
        <p className="mt-1 text-xs text-[#5a5954]">
          Manage property listings, featured inventory, and buyer enquiries.
        </p>

        <AdminLoginForm
          onSuccess={() => {
            if (onSuccess) {
              onSuccess();
            } else {
              onClose();
            }
          }}
        />
      </div>
    </div>,
    document.body
  );
}
