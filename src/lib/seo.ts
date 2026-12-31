import type { Property } from '@/types';

export const SITE_NAME = 'Panthera Properties';

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'http://localhost:3000';
  return raw.replace(/\/+$/, '');
}

const DEFAULT_API_BASE_URL =
  process.env.NODE_ENV === 'production'
    ? 'https://panthera-property-listing-backend.onrender.com/api'
    : 'http://localhost:8000/api';

export function getApiBaseUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || DEFAULT_API_BASE_URL;
  return raw.replace(/\/+$/, '');
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export async function fetchPropertyForSeo(
  id: string
): Promise<Property | null> {
  if (!id || !/^[a-f\d]{24}$/i.test(id)) {
    return null;
  }

  try {
    const res = await fetch(
      `${getApiBaseUrl()}/properties/${encodeURIComponent(id)}`,
      {
        next: { revalidate: 60 },
      }
    );

    if (!res.ok) {
      return null;
    }

    const json = (await res.json()) as { success?: boolean; data?: Property };
    return json.success && json.data ? json.data : null;
  } catch {
    return null;
  }
}

export async function fetchActivePropertiesForSitemap(): Promise<Property[]> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/properties?limit=100`, {
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return [];
    }

    const json = (await res.json()) as {
      success?: boolean;
      data?: Property[];
    };
    if (!json.success || !Array.isArray(json.data)) {
      return [];
    }

    return json.data.filter((item) => item.isActive !== false);
  } catch {
    return [];
  }
}
