const rawApiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

export const env = {
  apiBaseUrl: (rawApiBaseUrl || 'http://localhost:8080').replace(/\/+$/, ''),
  /** Mirrors backend DatasetServiceImpl MAX_FILE_SIZE (50 MB). Backend remains authoritative. */
  maxUploadSizeBytes: 50 * 1024 * 1024,
  allowedExtensions: ['.csv'] as const,
} as const;
