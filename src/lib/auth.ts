import axios from 'axios';
import type { AdminUser } from '@/types';

export function getAuthErrorMessage(
  error: unknown,
  fallback = 'Authentication failed. Please try again.'
): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message || fallback;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

export function isAdminUser(user: AdminUser | null | undefined): boolean {
  return Boolean(user && user.role === 'admin');
}
