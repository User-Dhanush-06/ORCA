export interface HealthResponse {
  project: string;
  status: string;
  message: string;
}

export interface DeleteResponse {
  message: string;
}

export interface NormalizedApiError {
  status?: number;
  message: string;
  details?: string;
  isNetworkError: boolean;
}
