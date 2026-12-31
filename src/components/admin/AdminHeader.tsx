'use client';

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
  return 'Admin Console';
}

export default function AdminHeader({
  admin,
  onOpenMobileMenu,
}: AdminHeaderProps) {
  const pathname = usePathname();
  const pageTitle = getPageTitle(pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-[#dce3db] bg-white/95 backdrop-blur-xs">
      <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open admin navigation"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#d4ddd2] bg-[#f7f9f6] text-[#13251c] lg:hidden"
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
            <h1 className="text-base font-semibold text-[#0f1f17] sm:text-lg">
              {pageTitle}
            </h1>
            <p className="hidden text-xs text-[#556b5e] sm:block">
              Panthera Property Listing &amp; Enquiry Administration
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs font-semibold text-[#112119]">
              {admin?.name || 'Administrator'}
            </p>
            <p className="text-[11px] text-[#556b5e]">{admin?.email || ''}</p>
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e7f2ea] text-xs font-bold text-[#14532d] uppercase">
            {admin?.name?.charAt(0) || 'A'}
          </span>
        </div>
      </div>
    </header>
  );
}
