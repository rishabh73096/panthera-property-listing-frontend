import type { Enquiry, Property } from './index';

export interface DashboardCounts {
  totalActiveProperties: number;
  totalFeaturedProperties: number;
  totalEnquiries: number;
  newEnquiries: number;
  contactedEnquiries: number;
  closedEnquiries: number;
}

export interface AdminDashboardSummary {
  counts: DashboardCounts;
  recentProperties: Pick<
    Property,
    | '_id'
    | 'title'
    | 'city'
    | 'locality'
    | 'price'
    | 'bhk'
    | 'status'
    | 'isFeatured'
    | 'isActive'
    | 'createdAt'
  >[];
  recentEnquiries: Pick<
    Enquiry,
    '_id' | 'propertyId' | 'name' | 'email' | 'phone' | 'status' | 'createdAt'
  >[];
}

export interface AdminDashboardSummaryResponse {
  success: boolean;
  message: string;
  data: AdminDashboardSummary;
}
