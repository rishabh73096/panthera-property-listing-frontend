import api from './api';
import type {
  MockEmailPayload,
  MockEmailResponse,
  SubscribeResponse,
  SubscriberFilters,
  SubscriberListResponse,
} from '@/types';

export async function subscribeNewsletter(
  email: string
): Promise<SubscribeResponse> {
  const response = await api.post<SubscribeResponse>('/subscribers', { email });
  return response.data;
}

export async function getSubscribers(
  filters: SubscriberFilters = {}
): Promise<SubscriberListResponse> {
  const response = await api.get<SubscriberListResponse>('/subscribers', {
    params: filters,
  });
  return response.data;
}

export async function sendSubscriberMockEmail(
  payload: MockEmailPayload
): Promise<MockEmailResponse> {
  const response = await api.post<MockEmailResponse>(
    '/subscribers/mock-email',
    payload
  );
  return response.data;
}

export async function deleteSubscriber(
  id: string
): Promise<{ success: boolean; message: string }> {
  const response = await api.delete<{ success: boolean; message: string }>(
    `/subscribers/${id}`
  );
  return response.data;
}
