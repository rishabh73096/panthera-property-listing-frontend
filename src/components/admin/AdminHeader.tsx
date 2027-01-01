'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { AdminUser } from '@/types';

interface AdminHeaderProps {
  admin: AdminUser | null;
  onOpenMobileMenu: () => void;
}

function getPageMeta(pathname: string): { title: string; subtitle: string } {
  if (pathname === '/admin') {
    return {
      title: 'Dashboard Overview',
      subtitle: 'Live inventory metrics, enquiry pipeline, and recent activity',
    };
  }
  if (pathname === '/admin/properties') {
    return {
      title: 'Property Management',
      subtitle: 'Manage listings, pricing, and featured placements',
    };
  }
  if (pathname === '/admin/properties/new') {
    return {
      title: 'Add New Property',
      subtitle: 'Fill in property details below to publish a listing',
    };
  }
  if (pathname.endsWith('/edit')) {
    return {
      title: 'Edit Property',
      subtitle: 'Update property specifications, pricing, or visibility',
    };
  }
  if (pathname === '/admin/enquiries') {
    return {
      title: 'Property Leads',
      subtitle: 'Track, reply, update, and resolve property-specific enquiries',
    };
  }
  if (pathname === '/admin/contacts') {
    return {
      title: 'Contact Messages',
      subtitle: 'Manage general website contact submissions separately from leads',
    };
  }
  if (pathname === '/admin/subscribers') {
    return {
      title: 'Newsletter Subscribers',
      subtitle: 'Manage subscribers and send mock email updates',
    };
  }
  if (pathname === '/admin/profile') {
    return {
      title: 'Settings & Profile',
      subtitle: 'Manage your administrator profile and account password',
    };
  }
  return {
    title: 'Admin Console',
    subtitle: 'Panthera Property Listing & Enquiry Administration',
  };
}

export default function AdminHeader({
  admin,
  onOpenMobileMenu,
}: AdminHeaderProps) {
  const pathname = usePathname();
  const pageMeta = getPageMeta(pathname);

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
              {pageMeta.title}
            </h1>
            <p className="hidden text-xs text-[#6e6d68] sm:block">
              {pageMeta.subtitle}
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
