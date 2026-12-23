/**
 * Matches com.orca.backend.dto.DatasetUploadResponse exactly:
 *   UUID id, String fileName, long fileSize, String status
 */
export interface DatasetResponse {
  id: string;
  fileName: string;
  fileSize: number;
  status: string;
}

export type DatasetSortField = 'fileName' | 'fileSize' | 'status';
export type SortDirection = 'asc' | 'desc';

export interface DatasetSortOption {
  field: DatasetSortField;
  direction: SortDirection;
}
