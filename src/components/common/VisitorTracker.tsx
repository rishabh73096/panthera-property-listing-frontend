'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackVisit } from '@/services/analyticsService';

export default function VisitorTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    if (pathname.startsWith('/admin')) return;
    if (pathname.startsWith('/properties/')) return;

    void trackVisit({
      type: 'site',
      path: pathname,
    });
  }, [pathname]);

  return null;
}
