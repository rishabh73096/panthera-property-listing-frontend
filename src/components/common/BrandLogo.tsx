'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { isAdminUser } from '@/lib/auth';
import { getCurrentAdmin } from '@/services/authService';

const AdminLoginModal = dynamic(
  () => import('@/components/auth/AdminLoginModal'),
  { ssr: false }
);

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
  compact?: boolean;
}

export default function BrandLogo({
  variant = 'dark',
  showSubtitle = false,
  compact = false,
}: BrandLogoProps) {
  const router = useRouter();
  const [loginOpen, setLoginOpen] = useState(false);
  const clickCountRef = useRef(0);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLogoClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    clickCountRef.current += 1;

    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }

    if (clickCountRef.current >= 3) {
      clickCountRef.current = 0;
      void getCurrentAdmin()
        .then((res) => {
          if (isAdminUser(res.data.admin)) {
            router.push('/admin');
          } else {
            setLoginOpen(true);
          }
        })
        .catch(() => {
          setLoginOpen(true);
        });
      return;
    }

    resetTimerRef.current = setTimeout(() => {
      if (clickCountRef.current === 1) {
        router.push('/');
      }
      clickCountRef.current = 0;
    }, 320);
  };

  const titleColor = variant === 'light' ? 'text-white' : 'text-[#1a1a18]';
  const subtitleColor =
    variant === 'light' ? 'text-white/75' : 'text-[#6e6d68]';

  return (
    <>
      <button
        type="button"
        onClick={handleLogoClick}
        aria-label="Panthera Properties"
        className="flex cursor-pointer items-center gap-2.5 text-left transition hover:opacity-90 focus:outline-none"
      >
        {!compact && (
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#b56b45] text-xs font-bold tracking-wider text-white shadow-xs">
            PP
          </span>
        )}
        <div className="leading-tight">
          <span
            className={`block text-sm font-semibold tracking-[0.22em] uppercase ${titleColor}`}
          >
            PANTHERA
          </span>
          {showSubtitle && (
            <span className={`block text-[11px] font-medium ${subtitleColor}`}>
              Curated Indian Real Estate
            </span>
          )}
        </div>
      </button>

      {loginOpen && (
        <AdminLoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      )}
    </>
  );
}
