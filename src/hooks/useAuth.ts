'use client';

import { useCallback, useEffect, useState } from 'react';
import { isAdminUser } from '@/lib/auth';
import { getCurrentAdmin, logout as logoutRequest } from '@/services/authService';
import type { AdminUser } from '@/types';

interface UseAuthResult {
  admin: AdminUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  refreshAuth: () => void;
  logout: () => Promise<void>;
}

export function useAuth(): UseAuthResult {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [checkTick, setCheckTick] = useState(0);

  useEffect(() => {
    let active = true;

    void getCurrentAdmin()
      .then((res) => {
        if (active) {
          setAdmin(res.data.admin);
        }
      })
      .catch(() => {
        if (active) {
          setAdmin(null);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [checkTick]);

  const refreshAuth = useCallback(() => {
    setLoading(true);
    setCheckTick((tick) => tick + 1);
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } finally {
      setAdmin(null);
    }
  }, []);

  return {
    admin,
    loading,
    isAuthenticated: isAdminUser(admin),
    refreshAuth,
    logout,
  };
}
