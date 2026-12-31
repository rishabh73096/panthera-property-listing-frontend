import api from './api';
import type { AdminDashboardSummaryResponse } from '@/types';

export async function getAdminSummary(): Promise<AdminDashboardSummaryResponse> {
  const response = await api.get<AdminDashboardSummaryResponse>(
    '/admin/summary'
  );
  return response.data;
}
