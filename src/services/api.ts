import axios from 'axios';

const DEFAULT_API_BASE_URL =
  process.env.NODE_ENV === 'production'
    ? 'https://panthera-property-listing-backend.onrender.com/api'
    : 'http://localhost:8000/api';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || DEFAULT_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (
      typeof window !== 'undefined' &&
      axios.isAxiosError(error) &&
      error.response?.status === 401
    ) {
      const requestUrl = error.config?.url ?? '';
      const isAuthCheck =
        requestUrl.includes('/auth/me') || requestUrl.includes('/auth/login');
      const onAdminPage =
        window.location.pathname.startsWith('/admin') &&
        window.location.pathname !== '/admin/login';

      if (!isAuthCheck && onAdminPage) {
        window.location.replace('/admin/login');
      }
    }

    return Promise.reject(error);
  }
);

export default api;
