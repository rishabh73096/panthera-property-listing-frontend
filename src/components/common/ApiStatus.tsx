'use client';

import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { getApiHealth } from '@/services/healthService';
import type { ApiHealthResponse } from '@/types';

type ConnectionState = 'loading' | 'connected' | 'error';

interface StatusSnapshot {
  state: ConnectionState;
  message: string;
  details: ApiHealthResponse | null;
}

const INITIAL_LOADING_SNAPSHOT: StatusSnapshot = {
  state: 'loading',
  message: 'Checking backend API connection...',
  details: null,
};

async function resolveHealthSnapshot(
  signal?: AbortSignal
): Promise<StatusSnapshot | null> {
  try {
    const data = await getApiHealth(signal);

    if (data.success && data.status === 'ok') {
      return {
        state: 'connected',
        message: 'Backend API and MongoDB are connected and healthy.',
        details: data,
      };
    }

    return {
      state: 'error',
      message: 'Backend API responded, but the database is not connected.',
      details: data,
    };
  } catch (error: unknown) {
    if (axios.isCancel(error)) {
      return null;
    }

    const errorMessage =
      'Unable to reach the backend API. Ensure the Express server is running on port 8000.';

    if (axios.isAxiosError<ApiHealthResponse>(error)) {
      const responseData = error.response?.data;
      if (responseData && responseData.database === 'disconnected') {
        return {
          state: 'error',
          message:
            'Backend API is reachable, but MongoDB is currently disconnected.',
          details: responseData,
        };
      }
    }

    return {
      state: 'error',
      message: errorMessage,
      details: null,
    };
  }
}

export default function ApiStatus() {
  const [snapshot, setSnapshot] = useState<StatusSnapshot>(
    INITIAL_LOADING_SNAPSHOT
  );

  const abortControllerRef = useRef<AbortController | null>(null);

  const handleRecheck = () => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setSnapshot(INITIAL_LOADING_SNAPSHOT);

    void resolveHealthSnapshot(controller.signal).then((nextSnapshot) => {
      if (nextSnapshot && !controller.signal.aborted) {
        setSnapshot(nextSnapshot);
      }
    });
  };

  useEffect(() => {
    const controller = new AbortController();
    abortControllerRef.current = controller;

    void resolveHealthSnapshot(controller.signal).then((nextSnapshot) => {
      if (nextSnapshot && !controller.signal.aborted) {
        setSnapshot(nextSnapshot);
      }
    });

    return () => {
      controller.abort();
    };
  }, []);

  const statusStyles: Record<
    ConnectionState,
    { badge: string; dot: string; label: string }
  > = {
    loading: {
      badge: 'border-amber-200 bg-amber-50 text-amber-800',
      dot: 'bg-amber-500 animate-pulse',
      label: 'Checking',
    },
    connected: {
      badge: 'border-emerald-200 bg-emerald-50 text-emerald-900',
      dot: 'bg-emerald-600',
      label: 'Connected',
    },
    error: {
      badge: 'border-rose-200 bg-rose-50 text-rose-900',
      dot: 'bg-rose-600',
      label: 'Unavailable',
    },
  };

  const currentStyle = statusStyles[snapshot.state];

  return (
    <section
      aria-label="Backend API connection status"
      className="rounded-2xl border border-[#dce3db] bg-white p-6 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide uppercase ${currentStyle.badge}`}
          >
            <span className={`h-2 w-2 rounded-full ${currentStyle.dot}`} />
            {currentStyle.label}
          </span>
          <h2 className="text-sm font-semibold text-[#13251c]">
            API &amp; Database Telemetry
          </h2>
        </div>

        <button
          type="button"
          onClick={handleRecheck}
          disabled={snapshot.state === 'loading'}
          className="cursor-pointer rounded-lg border border-[#cfd9ce] bg-[#f7f9f6] px-3 py-1.5 text-xs font-medium text-[#1b3a2b] transition hover:border-[#14532d] hover:bg-[#edf3ec] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {snapshot.state === 'loading' ? 'Checking...' : 'Recheck Status'}
        </button>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#43584c]">
        {snapshot.message}
      </p>

      {snapshot.details && (
        <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-[#ebf0ea] pt-4 text-xs sm:grid-cols-3">
          <div className="rounded-lg bg-[#f6f8f5] px-3 py-2">
            <dt className="text-[#5e7366]">Service</dt>
            <dd className="mt-0.5 font-mono font-medium text-[#13251c]">
              {snapshot.details.service}
            </dd>
          </div>
          <div className="rounded-lg bg-[#f6f8f5] px-3 py-2">
            <dt className="text-[#5e7366]">Database</dt>
            <dd className="mt-0.5 font-mono font-medium text-[#13251c]">
              {snapshot.details.database}
            </dd>
          </div>
          <div className="rounded-lg bg-[#f6f8f5] px-3 py-2">
            <dt className="text-[#5e7366]">Last Checked</dt>
            <dd className="mt-0.5 font-mono font-medium text-[#13251c]">
              {new Date(snapshot.details.timestamp).toLocaleTimeString()}
            </dd>
          </div>
        </dl>
      )}
    </section>
  );
}
