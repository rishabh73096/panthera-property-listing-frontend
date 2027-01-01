import type { PaginationMeta } from './index';

export type ContactStatus = 'New' | 'Reviewed' | 'Resolved';

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: ContactStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateContactPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface ContactFilters {
  page?: number;
  limit?: number;
  status?: ContactStatus;
  search?: string;
}

export interface ContactListResponse {
  success: boolean;
  message: string;
  data: ContactMessage[];
  pagination: PaginationMeta;
}

export interface ContactSingleResponse {
  success: boolean;
  message: string;
  data: ContactMessage;
}
