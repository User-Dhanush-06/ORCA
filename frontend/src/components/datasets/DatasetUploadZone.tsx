import { useCallback, useRef, useState, type DragEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  Upload,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { isRequestCancelled, normalizeApiError } from '../../services/apiClient';
import { datasetService } from '../../services/datasetService';
import type { NormalizedApiError } from '../../types/api';
import type { DatasetResponse } from '../../types/dataset';
import { cn } from '../../utils/cn';
import { formatFileSize } from '../../utils/format';
import { validateCsvFile } from '../../utils/validation';
import { Button } from '../ui/Button';
import { useToast } from '../ui/Toast';

interface DatasetUploadZoneProps {
  onUploaded: (dataset: DatasetResponse) => void;
  fileInputRef?: React.RefObject<HTMLInputElement | null>;
}

type UploadPhase =
  | { state: 'idle' }
  | {
      state: 'uploading';
      fileName: string;
      fileSize: number;
      percent: number | null;
      loadedBytes: number;
    }
  | { state: 'success'; dataset: DatasetResponse }
  | { state: 'error'; error: NormalizedApiError; fileName?: string };

export function DatasetUploadZone({ onUploaded, fileInputRef }: DatasetUploadZoneProps) {
  const internalRef = useRef<HTMLInputElement | null>(null);
  const inputRef = fileInputRef ?? internalRef;
  const abortControllerRef = useRef<AbortController | null>(null);
  const dragDepthRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);
  const [phase, setPhase] = useState<UploadPhase>({ state: 'idle' });
  const { showToast } = useToast();

  const startUpload = useCallback(
    async (file: File) => {
      const validation = validateCsvFile(file);
      if (!validation.valid) {
        setPhase({
          state: 'error',
          fileName: file.name,
          error: {
            message: validation.error ?? 'Invalid file selected.',
            details: 'Only non-empty .csv files up to 50 MB are accepted.',
            isNetworkError: false,
          },
        });
        return;
      }

      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setPhase({
        state: 'uploading',
        fileName: file.name,
        fileSize: file.size,
        percent: 0,
        loadedBytes: 0,
      });

      try {
        const created = await datasetService.uploadDataset(file, {
          signal: controller.signal,
          onProgress: (percent, loadedBytes) => {
            setPhase((prev) =>
              prev.state === 'uploading' ? { ...prev, percent, loadedBytes } : prev,
            );
          },
        });

        setPhase({ state: 'success', dataset: created });
        showToast({
          type: 'success',
          title: 'Dataset uploaded',
          description: `${created.fileName} (${formatFileSize(created.fileSize)}) is ready.`,
        });
        onUploaded(created);
      } catch (err) {
        if (isRequestCancelled(err)) {
          setPhase({ state: 'idle' });
          return;
        }
        const normalized = await normalizeApiError(err);
        setPhase({
          state: 'error',
          fileName: file.name,
          error: normalized,
        });
      } finally {
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
        }
      }
    },
    [onUploaded, showToast],
  );

  const handleFilesSelected = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return;
      if (files.length > 1) {
        setPhase({
          state: 'error',
          error: {
            message: 'Please upload one CSV file at a time.',
            details: `You selected ${files.length} files.`,
            isNetworkError: false,
          },
        });
        return;
      }
      void startUpload(files[0]);
    },
    [startUpload],
  );

  const handleDragEnter = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current += 1;
    if (phase.state !== 'uploading') {
      setIsDragging(true);
    }
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.dataTransfer.dropEffect = phase.state === 'uploading' ? 'none' : 'copy';
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
    if (dragDepthRef.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current = 0;
    setIsDragging(false);

    if (phase.state === 'uploading') return;
    handleFilesSelected(event.dataTransfer.files);
  };

  const openFilePicker = () => {
    if (phase.state === 'uploading') return;
    inputRef.current?.click();
  };

  const cancelUpload = () => {
    abortControllerRef.current?.abort();
  };

  const isUploading = phase.state === 'uploading';

  return (
    <div className="space-y-3">
      <div
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'rounded-xl border-2 border-dashed bg-white px-6 py-7 transition-all duration-150 dark:bg-[#0D2030]',
          isDragging
            ? 'border-[#00A6C7] bg-[#DDF6F7]/50 dark:border-[#00A6C7] dark:bg-[#00A6C7]/10'
            : 'border-[#C5D8E0] hover:border-[#00A6C7]/65 dark:border-[#214761] dark:hover:border-[#00A6C7]/60',
          isUploading && 'border-[#00A6C7]/70 bg-[#DDF6F7]/30 dark:bg-[#123B56]/35',
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".csv,text/csv"
          className="sr-only"
          tabIndex={-1}
          onChange={(event) => {
            handleFilesSelected(event.target.files);
            event.target.value = '';
          }}
        />

        {isUploading ? (
          <div className="mx-auto max-w-lg">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B2E6EC] bg-[#DDF6F7] text-[#007F9B] dark:border-[#00A6C7]/40 dark:bg-[#123B56] dark:text-[#00A6C7]">
                  <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#111827] dark:text-[#EDF5F8]">
                    Uploading {phase.fileName}
                  </p>
                  <p className="text-xs text-[#546E7F] tabular-nums dark:text-[#8CB3C8]">
                    {formatFileSize(phase.loadedBytes)} of {formatFileSize(phase.fileSize)}
                    {phase.percent !== null ? ` · ${phase.percent}%` : ''}
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={cancelUpload}>
                Cancel
              </Button>
            </div>
            <div
              className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#DEECF0] dark:bg-[#123B56]"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={phase.percent ?? undefined}
              aria-label={`Upload progress for ${phase.fileName}`}
            >
              <div
                className={cn(
                  'h-full rounded-full bg-[#00A6C7] transition-all duration-150',
                  phase.percent === null && 'w-2/5 animate-pulse',
                )}
                style={phase.percent !== null ? { width: `${phase.percent}%` } : undefined}
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex flex-col items-center gap-3.5 sm:flex-row">
              <div
                className={cn(
                  'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors',
                  isDragging
                    ? 'border-[#00A6C7] bg-[#DDF6F7] text-[#007F9B] dark:bg-[#00A6C7]/20 dark:text-[#00A6C7]'
                    : 'border-[#C8E8EC] bg-[#DDF6F7]/55 text-[#007F9B] dark:border-[#1E4F70] dark:bg-[#123B56]/70 dark:text-[#00A6C7]',
                )}
              >
                <Upload className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#111827] dark:text-[#EDF5F8]">
                  {isDragging ? 'Drop your CSV file to upload' : 'Upload a CSV dataset'}
                </p>
                <p className="mt-0.5 text-xs text-[#5B7485] dark:text-[#86ADC2]">
                  Drag and drop a{' '}
                  <span className="font-semibold text-[#123B56] dark:text-[#DDF6F7]">.csv</span>{' '}
                  file here, or browse your computer. Max 50 MB (validated by backend).
                </p>
              </div>
            </div>
            <Button
              variant="primary"
              onClick={openFilePicker}
              leftIcon={<Upload className="h-4 w-4" />}
              className="shrink-0"
            >
              Choose CSV File
            </Button>
          </div>
        )}
      </div>

      {phase.state === 'success' && (
        <div
          role="status"
          className="flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-900 sm:flex-row sm:items-center sm:justify-between dark:border-emerald-500/35 dark:bg-emerald-500/10 dark:text-emerald-100"
        >
          <div className="flex min-w-0 items-start gap-2.5">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-sm font-medium">
                Uploaded <span className="font-semibold">{phase.dataset.fileName}</span>
              </p>
              <p className="text-xs text-emerald-800 dark:text-emerald-300">
                {formatFileSize(phase.dataset.fileSize)} · Status: {phase.dataset.status}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              to={`/datasets/${encodeURIComponent(phase.dataset.id)}`}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 py-1.5 text-xs font-medium text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-[#0D2030] dark:text-emerald-300 dark:hover:bg-emerald-500/20"
            >
              View details
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setPhase({ state: 'idle' })}
              className="rounded-md p-1 text-emerald-700 transition-colors hover:bg-emerald-100 cursor-pointer dark:text-emerald-300 dark:hover:bg-emerald-500/20"
              aria-label="Dismiss upload notice"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {phase.state === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-rose-900 dark:border-rose-500/35 dark:bg-rose-500/10 dark:text-rose-100"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-rose-700 dark:text-rose-400"
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">
              {phase.fileName ? `Could not upload ${phase.fileName}` : 'Upload error'}
            </p>
            <p className="mt-0.5 text-xs text-rose-800 dark:text-rose-200">{phase.error.message}</p>
            {phase.error.details && (
              <p className="mt-0.5 text-xs text-rose-700 dark:text-rose-300/90">
                {phase.error.details}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setPhase({ state: 'idle' })}
            className="rounded-md p-1 text-rose-700 transition-colors hover:bg-rose-100 cursor-pointer dark:text-rose-300 dark:hover:bg-rose-500/20"
            aria-label="Dismiss error"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
