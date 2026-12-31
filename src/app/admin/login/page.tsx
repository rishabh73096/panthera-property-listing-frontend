'use client';

import Link from 'next/link';
import AdminLoginForm from '@/components/auth/AdminLoginForm';

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#faf9f6] px-4 py-12 text-[#1a1a18]">
      <div className="w-full max-w-md rounded-2xl border border-[#e6e2da] bg-white p-7 shadow-xs sm:p-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#b56b45] text-xs font-bold text-white">
            PP
          </span>
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#1a1a18] uppercase">
              PANTHERA
            </p>
            <p className="text-xs text-[#6e6d68]">Admin Console Sign In</p>
          </div>
        </div>

        <h1 className="mt-6 text-2xl font-light tracking-tight text-[#1a1a18]">
          Sign in to Admin
        </h1>
        <p className="mt-1.5 text-sm text-[#5a5954]">
          Manage property listings, featured inventory, and buyer enquiries.
        </p>

        <AdminLoginForm />

        <div className="mt-6 border-t border-[#efece5] pt-4 text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-[#b56b45] hover:underline"
          >
            &larr; Back to Public Property Listings
          </Link>
        </div>
      </div>
    </div>
  );
}
