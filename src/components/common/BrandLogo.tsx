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

export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-md bg-[#b56b45] shadow-xs ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="h-[72%] w-[72%]"
      >
        <path
          d="M12 31L32 14L52 31"
          stroke="#FAF9F6"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 29V50H44V29"
          stroke="#FAF9F6"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="28" y="36" width="8" height="14" rx="1.5" fill="#FAF9F6" />
      </svg>
    </span>
  );
}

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
        <LogoMark className={compact ? 'h-8 w-8' : 'h-9 w-9'} />
        <div className="leading-tight">
          <span
            className={`font-display block text-lg leading-none font-semibold tracking-[0.16em] uppercase sm:text-xl ${titleColor}`}
          >
            PANTHERA
          </span>
          {showSubtitle && (
            <span className={`block text-[11px] font-medium ${subtitleColor}`}>
              Verified Homes &amp; Plots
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
