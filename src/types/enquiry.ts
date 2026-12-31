import type { PaginationMeta, Property } from './property';

export type EnquiryStatus = 'New' | 'Contacted' | 'Closed';

export type EnquirySortOption = 'newest' | 'oldest';

export type EnquiryPropertySummary = Pick<
  Property,
  '_id' | 'title' | 'city' | 'locality' | 'price'
>;

export interface Enquiry {
  _id: string;
  propertyId: string | EnquiryPropertySummary;
  name: string;
  phone: string;
  email: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEnquiryPayload {
  propertyId: string;
  name: string;
  phone: string;
  email: string;
  message: string;
}

export interface EnquiryFilters {
  page?: number;
  limit?: number;
  status?: EnquiryStatus;
  propertyId?: string;
  search?: string;
  sort?: EnquirySortOption;
}

export interface PaginatedEnquiriesResponse {
  success: boolean;
  message: string;
  data: Enquiry[];
  pagination: PaginationMeta;
}

export interface SingleEnquiryResponse {
  success: boolean;
  message: string;
  data: Enquiry;
}
