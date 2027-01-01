import api from './api';

const VISITOR_ID_STORAGE_KEY = '__panthera_vid_v1';
const VISIT_DEDUP_PREFIX = '__panthera_visit_seen_';

interface TrackVisitPayload {
  type: 'site' | 'property';
  propertyId?: string;
  path?: string;
}

function generateVisitorId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
}

export function getOrCreateVisitorId(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    let existing = window.localStorage.getItem(VISITOR_ID_STORAGE_KEY);
    if (!existing || existing.length < 8) {
      existing = generateVisitorId();
      window.localStorage.setItem(VISITOR_ID_STORAGE_KEY, existing);
    }
    return existing;
  } catch {
    return null;
  }
}

export async function trackVisit(payload: TrackVisitPayload): Promise<void> {
  if (typeof window === 'undefined') return;
  const visitorId = getOrCreateVisitorId();
  if (!visitorId) return;

  const dedupKey =
    payload.type === 'property' && payload.propertyId
      ? `${VISIT_DEDUP_PREFIX}prop_${payload.propertyId}`
      : `${VISIT_DEDUP_PREFIX}site_${payload.path || '/'}`;

  try {
    if (window.sessionStorage.getItem(dedupKey)) {
      return;
    }
    window.sessionStorage.setItem(dedupKey, '1');
  } catch {
    // Ignore storage errors and proceed with tracking
  }

  try {
    await api.post('/analytics/visit', {
      visitorId,
      type: payload.type,
      propertyId: payload.propertyId,
      path: payload.path,
    });
  } catch {
    // Analytics must never interrupt user navigation
  }
}
