'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { AdminUser } from '@/types';

interface AdminHeaderProps {
  admin: AdminUser | null;
  onOpenMobileMenu: () => void;
}

function getPageTitle(pathname: string): string {
  if (pathname === '/admin') return 'Dashboard Overview';
  if (pathname === '/admin/properties') return 'Property Management';
  if (pathname === '/admin/properties/new') return 'Add New Property';
  if (pathname.endsWith('/edit')) return 'Edit Property';
  if (pathname === '/admin/enquiries') return 'Enquiry Management';
  if (pathname === '/admin/profile') return 'Settings & Profile';
  return 'Admin Console';
}

export default function AdminHeader({
  admin,
  onOpenMobileMenu,
}: AdminHeaderProps) {
  const pathname = usePathname();
  const pageTitle = getPageTitle(pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-[#e6e2da] bg-[#faf9f6]/95 backdrop-blur-xs">
      <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open admin navigation"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#dedad0] bg-white text-[#1a1a18] lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <div>
            <h1 className="text-base font-medium text-[#1a1a18] sm:text-lg">
              {pageTitle}
            </h1>
            <p className="hidden text-xs text-[#6e6d68] sm:block">
              Panthera Property Listing &amp; Enquiry Administration
            </p>
          </div>
        </div>

        <Link
          href="/admin/profile"
          className="flex items-center gap-2.5 rounded-xl px-2 py-1 transition hover:bg-[#f2efe8] sm:gap-3"
        >
          <div className="text-right">
            <p className="max-w-[110px] truncate text-xs font-semibold text-[#1a1a18] sm:max-w-none">
              {admin?.name || 'Administrator'}
            </p>
            <p className="hidden text-[11px] text-[#6e6d68] sm:block">
              {admin?.email || ''}
            </p>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#faf4f0] text-xs font-bold text-[#b56b45] uppercase">
            {admin?.name?.charAt(0) || 'A'}
          </span>
        </Link>
      </div>
    </header>
  );
}
