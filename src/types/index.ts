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

export type {
  AdminRole,
  AdminUser,
  LoginCredentials,
  LoginResponse,
  AuthMeResponse,
  LogoutResponse,
  ChangePasswordPayload,
} from './auth';

export type {
  DashboardCounts,
  TopVisitedProperty,
  VisitorAnalyticsSummary,
  AdminDashboardSummary,
  AdminDashboardSummaryResponse,
} from './admin';

export type {
  SubscriberStatus,
  Subscriber,
  SubscriberFilters,
  SubscriberListResponse,
  SubscribeResponse,
  MockEmailPayload,
  MockEmailResponse,
} from './subscriber';

export type {
  ContactStatus,
  ContactMessage,
  CreateContactPayload,
  ContactFilters,
  ContactListResponse,
  ContactSingleResponse,
} from './contact';

export interface ApiHealthResponse {
  success: boolean;
  status: 'ok' | 'degraded';
  service: string;
  database: 'connected' | 'disconnected';
  timestamp: string;
}
