import api from './api';
import type { ApiHealthResponse } from '@/types';

/**
 * Verify backend API and database connectivity via GET /api/health.
 */
export async function getApiHealth(
  signal?: AbortSignal
): Promise<ApiHealthResponse> {
  const response = await api.get<ApiHealthResponse>('/health', { signal });
  return response.data;
}
