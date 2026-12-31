export type {
  PropertyStatus,
  PropertyType,
  FurnishingType,
  PropertySortOption,
  Property,
  PropertyFilters,
  CreatePropertyPayload,
  UpdatePropertyPayload,
  PaginationMeta,
  PaginatedPropertiesResponse,
  SinglePropertyResponse,
} from './property';

export type {
  EnquiryStatus,
  EnquirySortOption,
  EnquiryPropertySummary,
  Enquiry,
  CreateEnquiryPayload,
  EnquiryFilters,
  PaginatedEnquiriesResponse,
  SingleEnquiryResponse,
} from './enquiry';

export interface ApiHealthResponse {
  success: boolean;
  status: 'ok' | 'degraded';
  service: string;
  database: 'connected' | 'disconnected';
  timestamp: string;
}
