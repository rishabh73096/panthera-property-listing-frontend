import api, { AUTH_TOKEN_STORAGE_KEY } from './api';
import type {
  AuthMeResponse,
  LoginCredentials,
  LoginResponse,
  LogoutResponse,
} from '@/types';

export async function login(
  credentials: LoginCredentials
): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/auth/login', credentials);
  if (typeof window !== 'undefined' && response.data?.data?.token) {
    window.sessionStorage.setItem(
      AUTH_TOKEN_STORAGE_KEY,
      response.data.data.token
    );
  }
  return response.data;
}

export async function getCurrentAdmin(): Promise<AuthMeResponse> {
  const response = await api.get<AuthMeResponse>('/auth/me');
  return response.data;
}

export async function logout(): Promise<LogoutResponse> {
  try {
    const response = await api.post<LogoutResponse>('/auth/logout');
    return response.data;
  } finally {
    if (typeof window !== 'undefined') {
      window.sessionStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
    }
  }
}
