import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Trash2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type {
  DatasetResponse,
  DatasetSortField,
  DatasetSortOption,
} from '../../types/dataset';
import { formatFileSize, truncateId } from '../../utils/format';
import { Button } from '../ui/Button';
import { Spinner } from '../ui/Spinner';
import { useToast } from '../ui/Toast';
import { DatasetStatusBadge } from './DatasetStatusBadge';

interface DatasetTableProps {
  datasets: DatasetResponse[];
  sort: DatasetSortOption;
  onSortChange: (field: DatasetSortField) => void;
  downloadingId: string | null;
  onDownload: (dataset: DatasetResponse) => void;
  onDeleteRequest: (dataset: DatasetResponse) => void;
}

function SortIcon({
  field,
  activeSort,
}: {
  field: DatasetSortField;
  activeSort: DatasetSortOption;
}) {
  if (activeSort.field !== field) {
    return (
      <ArrowUpDown
        className="h-3.5 w-3.5 text-[#88A2B2] dark:text-[#5F869D]"
        aria-hidden="true"
      />
    );
  }
  return activeSort.direction === 'asc' ? (
    <ArrowUp className="h-3.5 w-3.5 text-[#007F9B] dark:text-[#00A6C7]" aria-hidden="true" />
  ) : (
    <ArrowDown className="h-3.5 w-3.5 text-[#007F9B] dark:text-[#00A6C7]" aria-hidden="true" />
  );
}

export function DatasetTable({
  datasets,
  sort,
  onSortChange,
  downloadingId,
  onDownload,
  onDeleteRequest,
}: DatasetTableProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { showToast } = useToast();

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      showToast({ type: 'info', title: 'Dataset ID copied' });
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      showToast({
        type: 'error',
        title: 'Copy failed',
        description: 'Could not access clipboard in this browser context.',
      });
    }
  };

  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E2ECF0] bg-[#F2F8FA] text-[11px] font-semibold tracking-wider text-[#546E7F] uppercase dark:border-[#183246] dark:bg-[#0A1A28] dark:text-[#7DA2B8]">
              <th className="py-3 pl-5 pr-3">
                <button
                  type="button"
                  onClick={() => onSortChange('fileName')}
                  className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-[#071B2B] cursor-pointer uppercase dark:hover:text-white"
                >
                  Dataset
                  <SortIcon field="fileName" activeSort={sort} />
                </button>
              </th>
              <th className="px-3 py-3">
                <button
                  type="button"
                  onClick={() => onSortChange('fileSize')}
                  className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-[#071B2B] cursor-pointer uppercase dark:hover:text-white"
                >
                  Size
                  <SortIcon field="fileSize" activeSort={sort} />
                </button>
              </th>
              <th className="px-3 py-3">
                <button
                  type="button"
                  onClick={() => onSortChange('status')}
                  className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-[#071B2B] cursor-pointer uppercase dark:hover:text-white"
                >
                  Status
                  <SortIcon field="status" activeSort={sort} />
                </button>
              </th>
              <th className="px-3 py-3">Dataset ID</th>
              <th className="py-3 pl-3 pr-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E7EFF2] bg-white dark:divide-[#152D40] dark:bg-[#0D2030]">
            {datasets.map((dataset) => {
              const isDownloading = downloadingId === dataset.id;
              const isCopied = copiedId === dataset.id;

              return (
                <tr
                  key={dataset.id}
                  className="transition-colors duration-100 hover:bg-[#F3FAFB] dark:hover:bg-[#123B56]/35"
                >
                  <td className="py-3.5 pl-5 pr-3">
                    <Link
                      to={`/datasets/${encodeURIComponent(dataset.id)}`}
                      className="group inline-flex min-w-0 max-w-sm items-center gap-3"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#CFE8EC] bg-[#DDF6F7]/55 text-[#007F9B] transition-colors group-hover:border-[#00A6C7]/60 group-hover:bg-[#DDF6F7] dark:border-[#1E4F70] dark:bg-[#123B56]/70 dark:text-[#00A6C7]">
                        <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="truncate font-medium text-[#111827] transition-colors group-hover:text-[#007F9B] dark:text-[#EAF3F7] dark:group-hover:text-[#5CD5EC]">
                        {dataset.fileName}
                      </span>
                    </Link>
                  </td>
                  <td className="px-3 py-3.5 text-[#476273] tabular-nums whitespace-nowrap dark:text-[#A3C4D6]">
                    {formatFileSize(dataset.fileSize)}
                  </td>
                  <td className="px-3 py-3.5 whitespace-nowrap">
                    <DatasetStatusBadge status={dataset.status} />
                  </td>
                  <td className="px-3 py-3.5 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => void handleCopyId(dataset.id)}
                      title={`Copy full ID: ${dataset.id}`}
                      className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs text-[#5B7485] transition-colors hover:bg-[#EDF5F7] hover:text-[#123B56] cursor-pointer dark:text-[#86ADC2] dark:hover:bg-[#123B56] dark:hover:text-[#DDF6F7]"
                    >
                      {truncateId(dataset.id)}
                      {isCopied ? (
                        <Check
                          className="h-3 w-3 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                      ) : (
                        <Copy
                          className="h-3 w-3 text-[#8AA4B3] dark:text-[#638CA3]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </td>
                  <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center justify-end gap-1">
                      <Link
                        to={`/datasets/${encodeURIComponent(dataset.id)}`}
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[#123B56] transition-colors hover:bg-[#DDF6F7]/75 hover:text-[#0B6378] dark:text-[#BBD8E6] dark:hover:bg-[#123B56] dark:hover:text-white"
                        title="View dataset details"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Details
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDownload(dataset)}
                        disabled={isDownloading}
                        title="Download original CSV"
                        aria-label={`Download ${dataset.fileName}`}
                      >
                        {isDownloading ? (
                          <Spinner className="h-3.5 w-3.5" />
                        ) : (
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDeleteRequest(dataset)}
                        className="text-[#698394] hover:bg-rose-50 hover:text-rose-700 dark:text-[#7FA4B9] dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
                        title="Delete dataset"
                        aria-label={`Delete ${dataset.fileName}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <ul className="divide-y divide-[#E7EFF2] md:hidden dark:divide-[#152D40]">
        {datasets.map((dataset) => {
          const isDownloading = downloadingId === dataset.id;

          return (
            <li key={dataset.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <Link
                  to={`/datasets/${encodeURIComponent(dataset.id)}`}
                  className="flex min-w-0 items-start gap-2.5"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#CFE8EC] bg-[#DDF6F7]/55 text-[#007F9B] dark:border-[#1E4F70] dark:bg-[#123B56]/70 dark:text-[#00A6C7]">
                    <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#111827] dark:text-[#EDF5F8]">
                      {dataset.fileName}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5B7485] tabular-nums dark:text-[#86ADC2]">
                      {formatFileSize(dataset.fileSize)} ·{' '}
                      <span className="font-mono">{truncateId(dataset.id)}</span>
                    </p>
                  </div>
                </Link>
                <DatasetStatusBadge status={dataset.status} />
              </div>

              <div className="mt-3 flex items-center gap-2">
                <Link
                  to={`/datasets/${encodeURIComponent(dataset.id)}`}
                  className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#CFE0E6] bg-white px-3 text-xs font-medium text-[#123B56] transition-colors hover:bg-[#F1F8FA] dark:border-[#214761] dark:bg-[#0F2638] dark:text-[#DCECF2] dark:hover:bg-[#16364F]"
                >
                  Details
                </Link>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onDownload(dataset)}
                  isLoading={isDownloading}
                  leftIcon={<Download className="h-3.5 w-3.5" />}
                  className="flex-1"
                >
                  Download
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDeleteRequest(dataset)}
                  className="text-rose-700 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-500/15"
                  aria-label={`Delete ${dataset.fileName}`}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
