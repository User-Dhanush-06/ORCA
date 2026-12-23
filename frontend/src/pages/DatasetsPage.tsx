import { useEffect, useMemo, useRef, useState } from 'react';
import { Database, RefreshCw, Search, Upload, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { DatasetTable } from '../components/datasets/DatasetTable';
import { DatasetUploadZone } from '../components/datasets/DatasetUploadZone';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorAlert } from '../components/ui/ErrorAlert';
import { Spinner } from '../components/ui/Spinner';
import { useToast } from '../components/ui/Toast';
import { useDatasets } from '../hooks/useDatasets';
import { normalizeApiError } from '../services/apiClient';
import { datasetService } from '../services/datasetService';
import type {
  DatasetResponse,
  DatasetSortField,
  DatasetSortOption,
} from '../types/dataset';

function encodeSortValue(sort: DatasetSortOption): string {
  return `${sort.field}:${sort.direction}`;
}

function decodeSortValue(value: string): DatasetSortOption {
  const [field, direction] = value.split(':') as [DatasetSortField, 'asc' | 'desc'];
  return {
    field: field === 'fileSize' || field === 'status' ? field : 'fileName',
    direction: direction === 'desc' ? 'desc' : 'asc',
  };
}

export function DatasetsPage() {
  const { datasets, isLoading, isRefreshing, error, refresh } = useDatasets();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const uploadSectionRef = useRef<HTMLDivElement | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [sort, setSort] = useState<DatasetSortOption>({
    field: 'fileName',
    direction: 'asc',
  });
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<DatasetResponse | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    if (searchParams.get('action') === 'upload') {
      uploadSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const next = new URLSearchParams(searchParams);
      next.delete('action');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const filteredAndSorted = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = query
      ? datasets.filter(
          (item) =>
            item.fileName.toLowerCase().includes(query) ||
            item.id.toLowerCase().includes(query) ||
            item.status.toLowerCase().includes(query),
        )
      : datasets;

    return [...filtered].sort((a, b) => {
      let comparison = 0;
      if (sort.field === 'fileName') {
        comparison = a.fileName.localeCompare(b.fileName, undefined, {
          sensitivity: 'base',
        });
      } else if (sort.field === 'fileSize') {
        comparison = a.fileSize - b.fileSize;
      } else {
        comparison = a.status.localeCompare(b.status, undefined, { sensitivity: 'base' });
      }
      return sort.direction === 'asc' ? comparison : -comparison;
    });
  }, [datasets, searchQuery, sort]);

  const handleSortHeaderClick = (field: DatasetSortField) => {
    setSort((prev) =>
      prev.field === field
        ? { field, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { field, direction: field === 'fileSize' ? 'desc' : 'asc' },
    );
  };

  const handleDownload = async (dataset: DatasetResponse) => {
    setDownloadingId(dataset.id);
    try {
      const downloadedName = await datasetService.downloadDataset(
        dataset.id,
        dataset.fileName,
      );
      showToast({
        type: 'success',
        title: 'Download started',
        description: downloadedName,
      });
    } catch (err) {
      const normalized = await normalizeApiError(err);
      showToast({
        type: 'error',
        title: 'Download failed',
        description: normalized.message,
      });
    } finally {
      setDownloadingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    setIsDeleting(true);
    setDeleteError(null);

    try {
      const result = await datasetService.deleteDataset(pendingDelete.id);
      const deletedName = pendingDelete.fileName;
      setPendingDelete(null);
      showToast({
        type: 'success',
        title: 'Dataset deleted',
        description: result?.message || `${deletedName} was removed.`,
      });
      await refresh();
    } catch (err) {
      const normalized = await normalizeApiError(err);
      setDeleteError(normalized.message);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleUploaded = () => {
    void refresh();
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-semibold tracking-tight text-[#111827] dark:text-[#EDF5F8]">
              Datasets
            </h1>
            {!isLoading && !error && (
              <Badge variant="blue" className="tabular-nums">
                {datasets.length}
              </Badge>
            )}
          </div>
          <p className="mt-1 text-sm text-[#546E7F] dark:text-[#8CB3C8]">
            Upload, inspect, download, and manage CSV datasets stored by the ORCA backend.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={() => void refresh()}
            isLoading={isRefreshing}
            leftIcon={<RefreshCw className="h-4 w-4" />}
          >
            Refresh
          </Button>
          <Button
            variant="primary"
            onClick={() => fileInputRef.current?.click()}
            leftIcon={<Upload className="h-4 w-4" />}
          >
            Upload CSV
          </Button>
        </div>
      </div>

      {/* Drag-and-drop CSV upload zone */}
      <div ref={uploadSectionRef}>
        <DatasetUploadZone onUploaded={handleUploaded} fileInputRef={fileInputRef} />
      </div>

      {/* Dataset listing card */}
      <Card>
        <div className="flex flex-col gap-3 border-b border-[#E5EEF1] px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#183246]">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#7B96A6] dark:text-[#6B93AB]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by file name, ID, or status…"
              aria-label="Search datasets"
              className="h-9 w-full rounded-lg border border-[#CFE0E6] bg-white pr-8 pl-9 text-sm text-[#111827] placeholder:text-[#7D97A6] transition-colors focus:border-[#00A6C7] focus:outline-none focus:ring-2 focus:ring-[#00A6C7]/20 dark:border-[#214761] dark:bg-[#081724] dark:text-[#EDF5F8] dark:placeholder:text-[#60879F]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-[#7B96A6] hover:bg-[#EDF4F7] hover:text-[#111827] cursor-pointer dark:hover:bg-[#123B56] dark:hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="dataset-sort"
              className="text-xs font-medium text-[#5B7485] dark:text-[#86ADC2]"
            >
              Sort by
            </label>
            <select
              id="dataset-sort"
              value={encodeSortValue(sort)}
              onChange={(event) => setSort(decodeSortValue(event.target.value))}
              className="h-9 rounded-lg border border-[#CFE0E6] bg-white px-2.5 text-xs font-medium text-[#123B56] transition-colors focus:border-[#00A6C7] focus:outline-none focus:ring-2 focus:ring-[#00A6C7]/20 dark:border-[#214761] dark:bg-[#081724] dark:text-[#DCECF2]"
            >
              <option value="fileName:asc">Name (A–Z)</option>
              <option value="fileName:desc">Name (Z–A)</option>
              <option value="fileSize:desc">Size (Largest first)</option>
              <option value="fileSize:asc">Size (Smallest first)</option>
              <option value="status:asc">Status (A–Z)</option>
              <option value="status:desc">Status (Z–A)</option>
            </select>
          </div>
        </div>

        {error ? (
          <div className="p-5">
            <ErrorAlert
              title="Failed to load datasets"
              message={error.message}
              details={error.details}
              onRetry={() => void refresh()}
            />
          </div>
        ) : isLoading ? (
          <div className="flex items-center justify-center gap-2.5 py-16 text-sm text-[#5B7485] dark:text-[#86ADC2]">
            <Spinner className="h-4 w-4 text-[#00A6C7]" />
            Loading datasets from backend…
          </div>
        ) : datasets.length === 0 ? (
          <EmptyState
            icon={<Database className="h-5 w-5" />}
            title="No datasets yet"
            description="Drop a .csv file in the upload area above or click Choose CSV File to add your first dataset."
          />
        ) : filteredAndSorted.length === 0 ? (
          <EmptyState
            icon={<Search className="h-5 w-5" />}
            title="No matching datasets"
            description={`No datasets match "${searchQuery}". Try a different file name, ID, or status.`}
            action={
              <Button variant="secondary" size="sm" onClick={() => setSearchQuery('')}>
                Clear search
              </Button>
            }
          />
        ) : (
          <DatasetTable
            datasets={filteredAndSorted}
            sort={sort}
            onSortChange={handleSortHeaderClick}
            downloadingId={downloadingId}
            onDownload={(dataset) => void handleDownload(dataset)}
            onDeleteRequest={(dataset) => {
              setDeleteError(null);
              setPendingDelete(dataset);
            }}
          />
        )}
      </Card>

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete dataset?"
        description="This permanently deletes both the stored CSV file and its metadata record from the backend. This action cannot be undone."
        detailText={pendingDelete ? `${pendingDelete.fileName} (${pendingDelete.id})` : undefined}
        confirmLabel="Delete dataset"
        isConfirming={isDeleting}
        errorMessage={deleteError}
        onCancel={() => {
          if (!isDeleting) {
            setPendingDelete(null);
            setDeleteError(null);
          }
        }}
        onConfirm={() => void handleConfirmDelete()}
      />
    </div>
  );
}
