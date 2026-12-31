import api from './api';
import type {
  CreatePropertyPayload,
  PaginatedPropertiesResponse,
  PropertyFilters,
  SinglePropertyResponse,
  UpdatePropertyPayload,
} from '@/types';

export async function getProperties(
  filters?: PropertyFilters
): Promise<PaginatedPropertiesResponse> {
  const response = await api.get<PaginatedPropertiesResponse>('/properties', {
    params: filters,
  });

  return response.data;
}

export async function getPropertyById(
  id: string
): Promise<SinglePropertyResponse> {
  const encodedId = encodeURIComponent(id);
  const response = await api.get<SinglePropertyResponse>(
    `/properties/${encodedId}`
  );

  return response.data;
}

export async function createProperty(
  payload: CreatePropertyPayload
): Promise<SinglePropertyResponse> {
  const response = await api.post<SinglePropertyResponse>(
    '/properties',
    payload
  );

  return response.data;
}

export async function updateProperty(
  id: string,
  payload: UpdatePropertyPayload
): Promise<SinglePropertyResponse> {
  const encodedId = encodeURIComponent(id);
  const response = await api.put<SinglePropertyResponse>(
    `/properties/${encodedId}`,
    payload
  );

  return response.data;
}

export async function deleteProperty(
  id: string
): Promise<SinglePropertyResponse> {
  const encodedId = encodeURIComponent(id);
  const response = await api.delete<SinglePropertyResponse>(
    `/properties/${encodedId}`
  );

  return response.data;
}
