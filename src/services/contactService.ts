import api from './api';
import type {
  ContactFilters,
  ContactListResponse,
  ContactSingleResponse,
  ContactStatus,
  CreateContactPayload,
} from '@/types';

export async function submitContactMessage(
  payload: CreateContactPayload
): Promise<ContactSingleResponse> {
  const response = await api.post<ContactSingleResponse>('/contacts', payload);
  return response.data;
}

export async function getContacts(
  filters: ContactFilters = {}
): Promise<ContactListResponse> {
  const response = await api.get<ContactListResponse>('/contacts', {
    params: filters,
  });
  return response.data;
}

export async function updateContactStatus(
  id: string,
  status: ContactStatus
): Promise<ContactSingleResponse> {
  const response = await api.patch<ContactSingleResponse>(
    `/contacts/${id}/status`,
    { status }
  );
  return response.data;
}

export async function deleteContact(
  id: string
): Promise<{ success: boolean; message: string }> {
  const response = await api.delete<{ success: boolean; message: string }>(
    `/contacts/${id}`
  );
  return response.data;
}
