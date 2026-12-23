import { apiClient } from './apiClient';
import type { DeleteResponse } from '../types/api';
import type { DatasetResponse } from '../types/dataset';
import { extractFilenameFromDisposition } from '../utils/format';

export interface UploadDatasetOptions {
  onProgress?: (percent: number | null, loadedBytes: number, totalBytes?: number) => void;
  signal?: AbortSignal;
}

export const datasetService = {
  /** GET /api/v1/datasets */
  async listDatasets(signal?: AbortSignal): Promise<DatasetResponse[]> {
    const response = await apiClient.get<DatasetResponse[]>('/api/v1/datasets', { signal });
    return Array.isArray(response.data) ? response.data : [];
  },

  /** GET /api/v1/datasets/{id} */
  async getDatasetById(id: string, signal?: AbortSignal): Promise<DatasetResponse> {
    const response = await apiClient.get<DatasetResponse>(
      `/api/v1/datasets/${encodeURIComponent(id)}`,
      { signal },
    );
    return response.data;
  },

  /**
   * POST /api/v1/datasets
   * Multipart upload with field name "file". Content-Type is left unset so
   * Axios/browser automatically includes the multipart boundary.
   */
  async uploadDataset(
    file: File,
    options: UploadDatasetOptions = {},
  ): Promise<DatasetResponse> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiClient.post<DatasetResponse>('/api/v1/datasets', formData, {
      signal: options.signal,
      onUploadProgress: (event) => {
        if (!options.onProgress) return;
        const total = event.total;
        if (total && total > 0) {
          const percent = Math.min(100, Math.round((event.loaded / total) * 100));
          options.onProgress(percent, event.loaded, total);
        } else {
          options.onProgress(null, event.loaded, undefined);
        }
      },
    });

    return response.data;
  },

  /** GET /api/v1/datasets/{id}/download */
  async downloadDataset(id: string, fallbackFileName = 'dataset.csv'): Promise<string> {
    const response = await apiClient.get<Blob>(
      `/api/v1/datasets/${encodeURIComponent(id)}/download`,
      {
        responseType: 'blob',
        headers: {
          Accept: 'application/octet-stream, text/csv, application/json',
        },
      },
    );

    const disposition = response.headers['content-disposition'] as string | undefined;
    const fileName = extractFilenameFromDisposition(disposition, fallbackFileName);

    const blobUrl = URL.createObjectURL(response.data);
    try {
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    }

    return fileName;
  },

  /** DELETE /api/v1/datasets/{id} */
  async deleteDataset(id: string): Promise<DeleteResponse> {
    const response = await apiClient.delete<DeleteResponse>(
      `/api/v1/datasets/${encodeURIComponent(id)}`,
    );
    return response.data;
  },
};
