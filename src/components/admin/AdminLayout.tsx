'use client';

import { Suspense, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminGuard from '@/components/auth/AdminGuard';
import { useAuth } from '@/hooks/useAuth';
import AdminHeader from './AdminHeader';
import AdminSidebar from './AdminSidebar';
import { AdminToastProvider, useAdminToast } from './AdminToast';
import ConfirmDialog from './ConfirmDialog';

interface AdminLayoutProps {
  children: React.ReactNode;
}

function ProtectedShell({ children }: AdminLayoutProps) {
  const router = useRouter();
  const { admin, logout } = useAuth();
  const { showToast } = useAdminToast();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleConfirmLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      showToast('Logged out successfully.', 'info');
      setLogoutConfirmOpen(false);
      router.replace('/');
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#faf9f6] text-[#1a1a18]">
      <AdminSidebar
        onLogout={() => setLogoutConfirmOpen(true)}
        loggingOut={loggingOut}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader
          admin={admin}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      <ConfirmDialog
        open={logoutConfirmOpen}
        title="Confirm Logout"
        description="Are you sure you want to log out of the Panthera Admin Console?"
        confirmLabel="Yes, Logout"
        cancelLabel="No, Stay"
        variant="primary"
        loading={loggingOut}
        onConfirm={() => void handleConfirmLogout()}
        onCancel={() => setLogoutConfirmOpen(false)}
      />
    </div>
  );
}

function AdminLayoutInner({ children }: AdminLayoutProps) {
  return (
    <AdminToastProvider>
      <AdminGuard>
        <ProtectedShell>{children}</ProtectedShell>
      </AdminGuard>
    </AdminToastProvider>
  );
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#faf9f6] text-sm text-[#5a5954]">
          Loading admin console...
        </div>
      }
    >
      <AdminLayoutInner>{children}</AdminLayoutInner>
    </Suspense>
  );
}
