import { useCallback, useEffect, useState } from 'react';
import { isRequestCancelled, normalizeApiError } from '../services/apiClient';
import { healthService } from '../services/healthService';
import type { HealthResponse, NormalizedApiError } from '../types/api';

export type HealthStatus = 'checking' | 'online' | 'offline';

interface UseHealthState {
  status: HealthStatus;
  health: HealthResponse | null;
  error: NormalizedApiError | null;
  recheck: () => Promise<void>;
}

export function useHealth(): UseHealthState {
  const [status, setStatus] = useState<HealthStatus>('checking');
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<NormalizedApiError | null>(null);

  const runCheck = useCallback(async (signal?: AbortSignal) => {
    setStatus('checking');
    setError(null);

    try {
      const result = await healthService.checkHealth(signal);
      if (!signal?.aborted) {
        setHealth(result);
        setStatus(result.status?.toUpperCase() === 'UP' ? 'online' : 'offline');
      }
    } catch (err) {
      if (signal?.aborted || isRequestCancelled(err)) return;
      const normalized = await normalizeApiError(err);
      setHealth(null);
      setError(normalized);
      setStatus('offline');
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void runCheck(controller.signal);
    return () => controller.abort();
  }, [runCheck]);

  const recheck = useCallback(async () => {
    await runCheck();
  }, [runCheck]);

  return { status, health, error, recheck };
}
