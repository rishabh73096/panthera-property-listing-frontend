'use client';

import { useRouter } from 'next/navigation';
import AdminLoginModal from '@/components/auth/AdminLoginModal';
import { useAuth } from '@/hooks/useAuth';

interface AdminGuardProps {
  children: React.ReactNode;
}

export default function AdminGuard({ children }: AdminGuardProps) {
  const router = useRouter();
  const { loading, isAuthenticated, refreshAuth } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf9f6] text-sm font-medium text-[#5a5954]">
        Verifying admin session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#faf9f6]">
        <AdminLoginModal
          open={true}
          onClose={() => router.replace('/')}
          onSuccess={refreshAuth}
        />
      </div>
    );
  }

  return <>{children}</>;
}
