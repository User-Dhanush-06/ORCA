import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  Info,
  ShieldCheck,
  Table2,
  Trash2,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { DatasetStatusBadge } from '../components/datasets/DatasetStatusBadge';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorAlert } from '../components/ui/ErrorAlert';
import { Spinner } from '../components/ui/Spinner';
import { useToast } from '../components/ui/Toast';
import { isRequestCancelled, normalizeApiError } from '../services/apiClient';
import { datasetService } from '../services/datasetService';
import type { NormalizedApiError } from '../types/api';
import type { DatasetResponse } from '../types/dataset';
import { cn } from '../utils/cn';
import { formatExactBytes, formatFileSize } from '../utils/format';

type DetailTab = 'overview' | 'schema' | 'profiling' | 'quality';

const TABS: Array<{ id: DetailTab; label: string; planned?: boolean }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'schema', label: 'Schema', planned: true },
  { id: 'profiling', label: 'Data Profiling', planned: true },
  { id: 'quality', label: 'Data Quality', planned: true },
];

export function DatasetDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [dataset, setDataset] = useState<DatasetResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<NormalizedApiError | null>(null);
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [isDownloading, setIsDownloading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const loadDataset = useCallback(
    async (signal?: AbortSignal) => {
      if (!id) {
        setError({
          status: 400,
          message: 'No dataset ID was provided.',
          isNetworkError: false,
        });
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const result = await datasetService.getDatasetById(id, signal);
        if (!signal?.aborted) {
          setDataset(result);
        }
      } catch (err) {
        if (signal?.aborted || isRequestCancelled(err)) return;
        const normalized = await normalizeApiError(err);
        setDataset(null);
        setError(normalized);
      } finally {
        if (!signal?.aborted) {
          setIsLoading(false);
        }
      }
    },
    [id],
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadDataset(controller.signal);
    return () => controller.abort();
  }, [loadDataset]);

  const handleCopyId = async () => {
    if (!dataset) return;
    try {
      await navigator.clipboard.writeText(dataset.id);
      setIsCopied(true);
      showToast({ type: 'info', title: 'Dataset ID copied' });
      window.setTimeout(() => setIsCopied(false), 1800);
    } catch {
      showToast({
        type: 'error',
        title: 'Copy failed',
        description: 'Could not access clipboard in this browser context.',
      });
    }
  };

  const handleDownload = async () => {
    if (!dataset) return;
    setIsDownloading(true);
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
      setIsDownloading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!dataset) return;
    setIsDeleting(true);
    setDeleteError(null);

    try {
      const result = await datasetService.deleteDataset(dataset.id);
      showToast({
        type: 'success',
        title: 'Dataset deleted',
        description: result?.message || `${dataset.fileName} was removed.`,
      });
      setConfirmDeleteOpen(false);
      navigate('/datasets', { replace: true });
    } catch (err) {
      const normalized = await normalizeApiError(err);
      setDeleteError(normalized.message);
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2.5 py-20 text-sm text-[#5B7485] dark:text-[#86ADC2]">
        <Spinner className="h-4 w-4 text-[#00A6C7]" />
        Loading dataset metadata…
      </div>
    );
  }

  if (error || !dataset) {
    const isNotFound = error?.status === 404;

    return (
      <div className="space-y-4">
        <Link
          to="/datasets"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123B56] transition-colors hover:text-[#007F9B] dark:text-[#9AC0D4] dark:hover:text-[#DDF6F7]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Datasets
        </Link>

        {isNotFound ? (
          <Card>
            <EmptyState
              icon={<FileSpreadsheet className="h-5 w-5" />}
              title="Dataset not found"
              description={`No dataset with ID "${id ?? ''}" was found in the backend. It may have been deleted or the URL may be incorrect.`}
              action={
                <Link
                  to="/datasets"
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#007F9B] bg-[#007F9B] px-3.5 text-sm font-medium text-white hover:bg-[#006982] dark:border-[#00A6C7] dark:bg-[#00A6C7] dark:text-[#071B2B]"
                >
                  Return to Datasets
                </Link>
              }
            />
          </Card>
        ) : (
          <ErrorAlert
            title="Could not load dataset"
            message={error?.message ?? 'Dataset metadata could not be retrieved.'}
            details={error?.details}
            onRetry={() => void loadDataset()}
          />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs text-[#647C8B] dark:text-[#7DA2B8]"
      >
        <Link
          to="/datasets"
          className="inline-flex items-center gap-1 font-medium text-[#123B56] hover:text-[#007F9B] dark:text-[#9AC0D4] dark:hover:text-[#DDF6F7]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Datasets
        </Link>
        <span aria-hidden="true">/</span>
        <span className="truncate font-medium text-[#111827] dark:text-[#EDF5F8]">
          {dataset.fileName}
        </span>
      </nav>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C6E8EC] bg-[#DDF6F7]/70 text-[#007F9B] dark:border-[#1E4F70] dark:bg-[#123B56] dark:text-[#00A6C7]">
            <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="truncate text-xl font-semibold tracking-tight text-[#111827] sm:text-2xl dark:text-white">
                {dataset.fileName}
              </h1>
              <DatasetStatusBadge status={dataset.status} />
            </div>
            <p className="mt-1 font-mono text-xs text-[#5B7485] break-all dark:text-[#86ADC2]">
              {dataset.id}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            variant="secondary"
            onClick={() => void handleDownload()}
            isLoading={isDownloading}
            leftIcon={<Download className="h-4 w-4" />}
          >
            Download CSV
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              setDeleteError(null);
              setConfirmDeleteOpen(true);
            }}
            leftIcon={<Trash2 className="h-4 w-4" />}
          >
            Delete
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#DCE8EC] dark:border-[#183246]">
        <nav className="-mb-px flex gap-6 overflow-x-auto" aria-label="Dataset sections">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'inline-flex shrink-0 items-center gap-2 border-b-2 px-1 py-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap',
                  isActive
                    ? 'border-[#00A6C7] text-[#007F9B] dark:text-[#62DCF2]'
                    : 'border-transparent text-[#5B7485] hover:border-[#B6D1DB] hover:text-[#123B56] dark:text-[#86ADC2] dark:hover:border-[#2B5978] dark:hover:text-white',
                )}
              >
                {tab.label}
                {tab.planned && (
                  <span className="rounded-md bg-[#EDF4F7] px-1.5 py-0.5 text-[10px] font-semibold text-[#5B7485] uppercase dark:bg-[#123B56] dark:text-[#8EB7CD]">
                    Soon
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab panels */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          <Card>
            <div className="border-b border-[#E5EEF1] px-5 py-4 dark:border-[#183246]">
              <h2 className="text-sm font-semibold text-[#111827] dark:text-[#EDF5F8]">
                Dataset Metadata
              </h2>
              <p className="mt-0.5 text-xs text-[#5B7485] dark:text-[#86ADC2]">
                Retrieved live from{' '}
                <code className="font-mono text-[#123B56] dark:text-[#9FD6E5]">
                  GET /api/v1/datasets/{'{id}'}
                </code>
                .
              </p>
            </div>
            <dl className="grid grid-cols-1 divide-y divide-[#E7EFF2] sm:grid-cols-2 sm:divide-y-0 dark:divide-[#152D40]">
              <div className="px-5 py-4 sm:border-r sm:border-b sm:border-[#E7EFF2] dark:sm:border-[#152D40]">
                <dt className="text-xs font-medium text-[#5B7485] dark:text-[#86ADC2]">
                  Original filename
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#111827] break-words dark:text-white">
                  {dataset.fileName}
                </dd>
              </div>
              <div className="px-5 py-4 sm:border-b sm:border-[#E7EFF2] dark:sm:border-[#152D40]">
                <dt className="text-xs font-medium text-[#5B7485] dark:text-[#86ADC2]">
                  Upload status
                </dt>
                <dd className="mt-1.5">
                  <DatasetStatusBadge status={dataset.status} />
                </dd>
              </div>
              <div className="px-5 py-4 sm:border-r sm:border-[#E7EFF2] dark:sm:border-[#152D40]">
                <dt className="text-xs font-medium text-[#5B7485] dark:text-[#86ADC2]">
                  File size
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#111827] tabular-nums dark:text-white">
                  {formatFileSize(dataset.fileSize)}{' '}
                  <span className="font-normal text-[#5B7485] dark:text-[#86ADC2]">
                    ({formatExactBytes(dataset.fileSize)})
                  </span>
                </dd>
              </div>
              <div className="px-5 py-4">
                <dt className="text-xs font-medium text-[#5B7485] dark:text-[#86ADC2]">
                  Dataset ID (UUID)
                </dt>
                <dd className="mt-1 flex items-center gap-2">
                  <span className="font-mono text-xs text-[#123B56] break-all dark:text-[#B8DCE8]">
                    {dataset.id}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleCopyId()}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#CFE0E6] bg-[#F4F9FA] text-[#4B6678] transition-colors hover:bg-[#DDF6F7] hover:text-[#007F9B] cursor-pointer dark:border-[#214761] dark:bg-[#123B56]/70 dark:text-[#9AC0D4] dark:hover:text-white"
                    title="Copy dataset ID"
                    aria-label="Copy dataset ID"
                  >
                    {isCopied ? (
                      <Check
                        className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </dd>
              </div>
            </dl>
          </Card>

          <div className="flex items-start gap-2.5 rounded-xl border border-[#C6E8EC] bg-[#DDF6F7]/50 px-4 py-3 text-xs text-[#123B56] dark:border-[#1E4F70] dark:bg-[#0B2235] dark:text-[#9AC0D4]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#007F9B] dark:text-[#00A6C7]"
              aria-hidden="true"
            />
            <p>
              Prototype 1 displays only the fields returned by{' '}
              <code className="font-mono font-medium">DatasetUploadResponse</code> (ID, filename,
              file size, and status). Additional metadata such as upload timestamp, content type,
              row count, and column statistics will appear here once backend support is added.
            </p>
          </div>
        </div>
      )}

      {activeTab === 'schema' && (
        <Card>
          <div className="flex items-center justify-between border-b border-[#E5EEF1] px-5 py-4 dark:border-[#183246]">
            <h2 className="text-sm font-semibold text-[#111827] dark:text-[#EDF5F8]">Schema</h2>
            <Badge variant="planned">Coming Soon</Badge>
          </div>
          <EmptyState
            icon={<Table2 className="h-5 w-5" />}
            title="Schema detection is not yet available"
            description="Column names, inferred data types, nullability, and manual type overrides will be generated here once dataset ingestion parsing is implemented on the backend."
          />
        </Card>
      )}

      {activeTab === 'profiling' && (
        <Card>
          <div className="flex items-center justify-between border-b border-[#E5EEF1] px-5 py-4 dark:border-[#183246]">
            <h2 className="text-sm font-semibold text-[#111827] dark:text-[#EDF5F8]">
              Data Profiling
            </h2>
            <Badge variant="planned">Coming Soon</Badge>
          </div>
          <EmptyState
            icon={<BarChart3 className="h-5 w-5" />}
            title="Data profiling is not yet available"
            description="Row counts, missing-value percentages, duplicate detection, and column value distributions will appear here in a future release. No profiling statistics are fabricated in Prototype 1."
          />
        </Card>
      )}

      {activeTab === 'quality' && (
        <Card>
          <div className="flex items-center justify-between border-b border-[#E5EEF1] px-5 py-4 dark:border-[#183246]">
            <h2 className="text-sm font-semibold text-[#111827] dark:text-[#EDF5F8]">
              Data Quality
            </h2>
            <Badge variant="planned">Coming Soon</Badge>
          </div>
          <EmptyState
            icon={<ShieldCheck className="h-5 w-5" />}
            title="Data quality checks are not yet available"
            description="Automated quality rules, anomaly flags, AI-assisted transformation suggestions, and validation pass/fail reports will be managed here once the profiling and workflow engines are ready."
          />
        </Card>
      )}

      <ConfirmDialog
        open={confirmDeleteOpen}
        title="Delete dataset?"
        description="This permanently deletes both the stored CSV file and its metadata record from the backend. This action cannot be undone."
        detailText={`${dataset.fileName} (${dataset.id})`}
        confirmLabel="Delete dataset"
        isConfirming={isDeleting}
        errorMessage={deleteError}
        onCancel={() => {
          if (!isDeleting) {
            setConfirmDeleteOpen(false);
            setDeleteError(null);
          }
        }}
        onConfirm={() => void handleConfirmDelete()}
      />
    </div>
  );
}
