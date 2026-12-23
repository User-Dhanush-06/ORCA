import { useCallback, useEffect, useState } from 'react';
import { isRequestCancelled, normalizeApiError } from '../services/apiClient';
import { datasetService } from '../services/datasetService';
import type { NormalizedApiError } from '../types/api';
import type { DatasetResponse } from '../types/dataset';

interface UseDatasetsState {
  datasets: DatasetResponse[];
  isLoading: boolean;
  isRefreshing: boolean;
  error: NormalizedApiError | null;
  refresh: () => Promise<void>;
}

export function useDatasets(): UseDatasetsState {
  const [datasets, setDatasets] = useState<DatasetResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<NormalizedApiError | null>(null);

  const fetchDatasets = useCallback(async (mode: 'initial' | 'refresh', signal?: AbortSignal) => {
    if (mode === 'initial') {
      setIsLoading(true);
    } else {
      setIsRefreshing(true);
    }
    setError(null);

    try {
      const data = await datasetService.listDatasets(signal);
      if (!signal?.aborted) {
        setDatasets(data);
      }
    } catch (err) {
      if (signal?.aborted || isRequestCancelled(err)) return;
      const normalized = await normalizeApiError(err);
      setError(normalized);
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void fetchDatasets('initial', controller.signal);
    return () => controller.abort();
  }, [fetchDatasets]);

  const refresh = useCallback(async () => {
    await fetchDatasets('refresh');
  }, [fetchDatasets]);

  return {
    datasets,
    isLoading,
    isRefreshing,
    error,
    refresh,
  };
}
