import axios, { AxiosError } from 'axios';
import { env } from '../config/env';
import type { NormalizedApiError } from '../types/api';

/**
 * Central Axios instance for all ORCA backend requests.
 * Intentionally omits a hardcoded Content-Type header so FormData multipart
 * uploads receive the correct boundary header automatically from the browser.
 */
export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 60_000,
  headers: {
    Accept: 'application/json',
  },
});

function extractMessageFromBody(data: unknown): string | undefined {
  if (typeof data === 'string' && data.trim().length > 0) {
    return data.trim();
  }

  if (data && typeof data === 'object') {
    const record = data as Record<string, unknown>;
    for (const key of ['message', 'detail', 'error']) {
      const value = record[key];
      if (typeof value === 'string' && value.trim().length > 0) {
        return value.trim();
      }
    }
  }

  return undefined;
}

function defaultMessageForStatus(status: number): string {
  switch (status) {
    case 400:
      return 'The request was rejected. Please check your file and try again.';
    case 404:
      return 'The requested dataset could not be found.';
    case 413:
      return 'The file exceeds the backend maximum upload size of 50 MB.';
    case 415:
      return 'Unsupported file or request media type.';
    default:
      if (status >= 500) {
        return 'The ORCA backend encountered an unexpected server error.';
      }
      return `Request failed with HTTP status ${status}.`;
  }
}

export async function normalizeApiError(error: unknown): Promise<NormalizedApiError> {
  if (axios.isCancel(error)) {
    return {
      message: 'Request was cancelled.',
      isNetworkError: false,
    };
  }

  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError;

    if (!axiosError.response) {
      const isTimeout = axiosError.code === 'ECONNABORTED';
      return {
        message: isTimeout
          ? 'The request timed out while waiting for the ORCA backend.'
          : `Unable to reach the ORCA backend at ${env.apiBaseUrl}.`,
        details: isTimeout
          ? 'Verify the backend is responsive and try again.'
          : 'Check that the Spring Boot server is running and CORS allows this frontend origin.',
        isNetworkError: true,
      };
    }

    const { status, data } = axiosError.response;
    let parsedData: unknown = data;

    if (data instanceof Blob && data.type.includes('json')) {
      try {
        parsedData = JSON.parse(await data.text());
      } catch {
        parsedData = undefined;
      }
    } else if (data instanceof Blob) {
      parsedData = undefined;
    }

    const backendMessage = extractMessageFromBody(parsedData);
    return {
      status,
      message: backendMessage ?? defaultMessageForStatus(status),
      details:
        backendMessage && backendMessage !== defaultMessageForStatus(status)
          ? `HTTP ${status}`
          : undefined,
      isNetworkError: false,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      isNetworkError: false,
    };
  }

  return {
    message: 'An unexpected error occurred.',
    isNetworkError: false,
  };
}

export function isRequestCancelled(error: unknown): boolean {
  return axios.isCancel(error);
}
