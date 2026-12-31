import api from './api';
import type {
  CreateEnquiryPayload,
  EnquiryFilters,
  EnquiryStatus,
  PaginatedEnquiriesResponse,
  SingleEnquiryResponse,
} from '@/types';

export async function createEnquiry(
  payload: CreateEnquiryPayload
): Promise<SingleEnquiryResponse> {
  const response = await api.post<SingleEnquiryResponse>('/enquiries', payload);
  return response.data;
}

export async function getEnquiries(
  filters?: EnquiryFilters
): Promise<PaginatedEnquiriesResponse> {
  const response = await api.get<PaginatedEnquiriesResponse>('/enquiries', {
    params: filters,
  });

  return response.data;
}

export async function getEnquiryById(
  id: string
): Promise<SingleEnquiryResponse> {
  const encodedId = encodeURIComponent(id);
  const response = await api.get<SingleEnquiryResponse>(
    `/enquiries/${encodedId}`
  );

  return response.data;
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<SingleEnquiryResponse> {
  const encodedId = encodeURIComponent(id);
  const response = await api.patch<SingleEnquiryResponse>(
    `/enquiries/${encodedId}/status`,
    { status }
  );

  return response.data;
}

export async function deleteEnquiry(
  id: string
): Promise<SingleEnquiryResponse> {
  const encodedId = encodeURIComponent(id);
  const response = await api.delete<SingleEnquiryResponse>(
    `/enquiries/${encodedId}`
  );

  return response.data;
}
