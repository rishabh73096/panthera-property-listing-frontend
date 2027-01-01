import type { Enquiry, Property } from './index';

export interface DashboardCounts {
  totalActiveProperties: number;
  totalFeaturedProperties: number;
  totalEnquiries: number;
  newEnquiries: number;
  contactedEnquiries: number;
  closedEnquiries: number;
}

export interface TopVisitedProperty {
  propertyId: string;
  title: string;
  city: string;
  locality: string;
  price: number;
  uniqueVisitors: number;
  totalViews: number;
  lastVisitedAt: string;
}

export interface VisitorAnalyticsSummary {
  uniqueWebsiteVisitors: number;
  totalWebsiteViews: number;
  uniquePropertyVisitors: number;
  totalPropertyViews: number;
  topVisitedProperties: TopVisitedProperty[];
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
  analytics?: VisitorAnalyticsSummary;
}

export interface AdminDashboardSummaryResponse {
  success: boolean;
  message: string;
  data: AdminDashboardSummary;
}
