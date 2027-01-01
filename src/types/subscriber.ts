import type { PaginationMeta } from './index';

export type SubscriberStatus = 'Active' | 'Unsubscribed';

export interface Subscriber {
  _id: string;
  email: string;
  status: SubscriberStatus;
  emailsSentCount: number;
  lastEmailedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SubscriberFilters {
  page?: number;
  limit?: number;
  search?: string;
  status?: SubscriberStatus;
}

export interface SubscriberListResponse {
  success: boolean;
  message: string;
  data: Subscriber[];
  pagination: PaginationMeta;
}

export interface SubscribeResponse {
  success: boolean;
  message: string;
  data: Subscriber;
}

export interface MockEmailPayload {
  subscriberIds?: string[];
  sendToAll?: boolean;
  subject: string;
  message: string;
}

export interface MockEmailResponse {
  success: boolean;
  message: string;
  data: {
    recipientCount: number;
    recipients: string[];
    subject: string;
    sentAt: string;
  };
}
