'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface AdminSidebarProps {
  onLogout: () => void;
  loggingOut: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin', exact: true },
  { label: 'Properties', href: '/admin/properties', exact: true },
  { label: 'Add Property', href: '/admin/properties/new', exact: true },
  { label: 'Enquiries', href: '/admin/enquiries', exact: true },
];

export default function AdminSidebar({
  onLogout,
  loggingOut,
  mobileOpen,
  onCloseMobile,
}: AdminSidebarProps) {
  const pathname = usePathname();

  const isItemActive = (href: string, exact: boolean) => {
    if (exact) {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-white px-4 py-5">
      <div>
        <Link
          href="/admin"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 px-2 pb-5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#14532d] text-xs font-bold tracking-wider text-white">
            PP
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-semibold text-[#0f1f17]">
              Panthera Admin
            </span>
            <span className="block text-[11px] font-medium text-[#566c5f]">
              Management Console
            </span>
          </div>
        </Link>

        <nav aria-label="Admin sidebar navigation" className="mt-2 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'bg-[#14532d] text-white shadow-xs'
                    : 'text-[#3b5043] hover:bg-[#edf4ee] hover:text-[#14532d]'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-emerald-300"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-[#e8ede7] pt-4">
        <Link
          href="/"
          onClick={onCloseMobile}
          className="block rounded-xl px-3.5 py-2 text-xs font-semibold text-[#43584c] transition hover:bg-[#f2f6f1] hover:text-[#14532d]"
        >
          &larr; Public Website
        </Link>
        <button
          type="button"
          disabled={loggingOut}
          onClick={onLogout}
          className="w-full rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-left text-sm font-semibold text-rose-800 transition hover:bg-rose-100 disabled:opacity-50"
        >
          {loggingOut ? 'Logging out...' : 'Logout'}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#dce3db] bg-white lg:block">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[80vw] border-r border-[#dce3db] bg-white shadow-xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
