import { apiClient } from './apiClient';
import type { HealthResponse } from '../types/api';

export const healthService = {
  /** GET /api/v1/health */
  async checkHealth(signal?: AbortSignal): Promise<HealthResponse> {
    const response = await apiClient.get<HealthResponse>('/api/v1/health', {
      signal,
      timeout: 8_000,
    });
    return response.data;
  },
};
