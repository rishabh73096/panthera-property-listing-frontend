import api from './api';
import type { ApiHealthResponse } from '@/types';

export async function getApiHealth(
  signal?: AbortSignal
): Promise<ApiHealthResponse> {
  const response = await api.get<ApiHealthResponse>('/health', { signal });
  return response.data;
}
