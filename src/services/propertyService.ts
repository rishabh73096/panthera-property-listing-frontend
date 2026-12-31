import api from './api';
import type {
  CreatePropertyPayload,
  PaginatedPropertiesResponse,
  PropertyFilters,
  SinglePropertyResponse,
  UpdatePropertyPayload,
} from '@/types';

/**
 * Fetch a paginated list of active properties with optional search, filter, and sort params.
 */
export async function getProperties(
  filters?: PropertyFilters
): Promise<PaginatedPropertiesResponse> {
  const response = await api.get<PaginatedPropertiesResponse>('/properties', {
    params: filters,
  });

  return response.data;
}

/**
 * Fetch a single active property record by its MongoDB ObjectId.
 */
export async function getPropertyById(
  id: string
): Promise<SinglePropertyResponse> {
  const encodedId = encodeURIComponent(id);
  const response = await api.get<SinglePropertyResponse>(
    `/properties/${encodedId}`
  );

  return response.data;
}

/**
 * Create a new property listing.
 */
export async function createProperty(
  payload: CreatePropertyPayload
): Promise<SinglePropertyResponse> {
  const response = await api.post<SinglePropertyResponse>(
    '/properties',
    payload
  );

  return response.data;
}

/**
 * Update an existing property listing with partial or full fields.
 */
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

/**
 * Soft-delete an active property listing (sets isActive=false on the backend).
 */
export async function deleteProperty(
  id: string
): Promise<SinglePropertyResponse> {
  const encodedId = encodeURIComponent(id);
  const response = await api.delete<SinglePropertyResponse>(
    `/properties/${encodedId}`
  );

  return response.data;
}
