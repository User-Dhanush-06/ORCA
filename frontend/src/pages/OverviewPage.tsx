import {
  Activity,
  ArrowRight,
  Clock,
  Database,
  FileSpreadsheet,
  GitBranch,
  HardDrive,
  Upload,
} from 'lucide-react';
import { Link, useOutletContext } from 'react-router-dom';
import { DatasetStatusBadge } from '../components/datasets/DatasetStatusBadge';
import type { AppShellOutletContext } from '../components/layout/AppShell';
import { Badge } from '../components/ui/Badge';
import { Card, CardHeader } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorAlert } from '../components/ui/ErrorAlert';
import { Spinner } from '../components/ui/Spinner';
import { useDatasets } from '../hooks/useDatasets';
import { formatFileSize } from '../utils/format';

export function OverviewPage() {
  const { health } = useOutletContext<AppShellOutletContext>();
  const { datasets, isLoading, error, refresh } = useDatasets();

  const totalBytes = datasets.reduce((sum, item) => sum + (item.fileSize || 0), 0);
  const recentDatasets = datasets.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Clean welcome header & quick actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#111827] dark:text-[#EDF5F8]">
            Welcome to ORCA
          </h1>
          <p className="mt-1 text-sm text-[#546E7F] dark:text-[#8CB3C8]">
            Manage CSV datasets today and prepare your workspace for ocean-scale data workflows.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/workflows"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#CFE0E6] bg-white px-3.5 text-sm font-medium text-[#123B56] shadow-xs transition-colors hover:border-[#00A6C7]/60 hover:bg-[#F1F8FA] dark:border-[#214761] dark:bg-[#0F2638] dark:text-[#DCECF2] dark:hover:bg-[#16364F]"
          >
            <GitBranch className="h-4 w-4 text-[#007F9B] dark:text-[#00A6C7]" aria-hidden="true" />
            Create Workflow
            <Badge variant="planned" className="ml-0.5 px-1.5 py-0 text-[10px]">
              Preview
            </Badge>
          </Link>
          <Link
            to="/datasets?action=upload"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#007F9B] bg-[#007F9B] px-3.5 text-sm font-medium text-white shadow-xs transition-colors hover:border-[#006982] hover:bg-[#006982] dark:border-[#00A6C7] dark:bg-[#00A6C7] dark:text-[#071B2B] dark:hover:bg-[#19B9D8]"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            Upload Dataset
          </Link>
        </div>
      </div>

      {/* Restrained workspace status strip using real backend data only */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#DDE8EC] border-t-2 border-t-[#00A6C7] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(7,27,43,0.04)] transition-colors dark:border-[#183246] dark:border-t-[#00A6C7] dark:bg-[#0D2030]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#5B7485] dark:text-[#86ADC2]">
              Datasets
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#DDF6F7] text-[#007F9B] dark:bg-[#123B56] dark:text-[#00A6C7]">
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
          <div className="mt-2.5 flex items-baseline gap-2">
            {isLoading ? (
              <Spinner className="h-4 w-4 text-[#00A6C7]" />
            ) : error ? (
              <span className="text-xl font-semibold text-[#8AA4B3]">—</span>
            ) : (
              <span className="text-2xl font-semibold tracking-tight text-[#111827] tabular-nums dark:text-white">
                {datasets.length}
              </span>
            )}
            <span className="text-xs text-[#647C8B] dark:text-[#7DA2B8]">
              {error ? 'Unavailable' : 'uploaded in workspace'}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[#DDE8EC] border-t-2 border-t-[#123B56] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(7,27,43,0.04)] transition-colors dark:border-[#183246] dark:border-t-[#3A7CA3] dark:bg-[#0D2030]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#5B7485] dark:text-[#86ADC2]">
              Stored CSV Volume
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EEF4F7] text-[#123B56] dark:bg-[#123B56] dark:text-[#9FD6E5]">
              <HardDrive className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
          <div className="mt-2.5 flex items-baseline gap-2">
            {isLoading ? (
              <Spinner className="h-4 w-4 text-[#00A6C7]" />
            ) : error ? (
              <span className="text-xl font-semibold text-[#8AA4B3]">—</span>
            ) : (
              <span className="text-2xl font-semibold tracking-tight text-[#111827] tabular-nums dark:text-white">
                {formatFileSize(totalBytes)}
              </span>
            )}
            <span className="text-xs text-[#647C8B] dark:text-[#7DA2B8]">
              {error ? 'Unavailable' : 'total file size'}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[#DDE8EC] border-t-2 border-t-emerald-500 bg-white px-5 py-4 shadow-[0_1px_2px_rgba(7,27,43,0.04)] transition-colors dark:border-[#183246] dark:border-t-emerald-400 dark:bg-[#0D2030]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#5B7485] dark:text-[#86ADC2]">
              Backend Connection
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            {health.status === 'checking' && (
              <>
                <Spinner className="h-4 w-4 text-[#00A6C7]" />
                <span className="text-sm font-medium text-[#5B7485] dark:text-[#86ADC2]">
                  Checking API…
                </span>
              </>
            )}
            {health.status === 'online' && (
              <>
                <Badge variant="success" dot>
                  Online
                </Badge>
                <span className="truncate text-xs text-[#5B7485] dark:text-[#86ADC2]">
                  {health.health?.message ?? 'Connected'}
                </span>
              </>
            )}
            {health.status === 'offline' && (
              <>
                <Badge variant="danger" dot>
                  Offline
                </Badge>
                <Link
                  to="/settings"
                  className="text-xs font-medium text-[#007F9B] hover:text-[#071B2B] dark:text-[#00A6C7] dark:hover:text-[#DDF6F7]"
                >
                  Check settings
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main content columns */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Recent datasets"
            description="Datasets returned directly by the Spring Boot API."
            action={
              <Link
                to="/datasets"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#007F9B] transition-colors hover:text-[#071B2B] dark:text-[#00A6C7] dark:hover:text-[#DDF6F7]"
              >
                View all
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />

          {error ? (
            <div className="p-5">
              <ErrorAlert
                title="Could not load datasets"
                message={error.message}
                details={error.details}
                onRetry={() => void refresh()}
              />
            </div>
          ) : isLoading ? (
            <div className="flex items-center justify-center gap-2.5 py-14 text-sm text-[#5B7485] dark:text-[#86ADC2]">
              <Spinner className="h-4 w-4 text-[#00A6C7]" />
              Loading datasets…
            </div>
          ) : recentDatasets.length === 0 ? (
            <EmptyState
              icon={<Database className="h-5 w-5" />}
              title="No datasets uploaded yet"
              description="Upload your first CSV file to inspect its metadata, download it anytime, and prepare for future profiling and workflows."
              action={
                <Link
                  to="/datasets?action=upload"
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#007F9B] bg-[#007F9B] px-3.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#006982] dark:border-[#00A6C7] dark:bg-[#00A6C7] dark:text-[#071B2B] dark:hover:bg-[#19B9D8]"
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  Upload CSV Dataset
                </Link>
              }
            />
          ) : (
            <ul className="divide-y divide-[#E7EFF2] dark:divide-[#152D40]">
              {recentDatasets.map((dataset) => (
                <li key={dataset.id}>
                  <Link
                    to={`/datasets/${encodeURIComponent(dataset.id)}`}
                    className="group flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-[#F3FAFB] dark:hover:bg-[#123B56]/35"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#CFE8EC] bg-[#DDF6F7]/55 text-[#007F9B] transition-colors group-hover:bg-[#DDF6F7] dark:border-[#1E4F70] dark:bg-[#123B56]/70 dark:text-[#00A6C7]">
                        <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#111827] transition-colors group-hover:text-[#007F9B] dark:text-[#EAF3F7] dark:group-hover:text-[#5CD5EC]">
                          {dataset.fileName}
                        </p>
                        <p className="text-xs text-[#5B7485] tabular-nums dark:text-[#86ADC2]">
                          {formatFileSize(dataset.fileSize)}
                        </p>
                      </div>
                    </div>
                    <DatasetStatusBadge status={dataset.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <CardHeader
            title="Recent activity"
            description="Workspace events and pipeline runs."
          />
          <EmptyState
            icon={<Clock className="h-5 w-5" />}
            title="No activity history yet"
            description="Prototype 1 does not expose backend event logs, upload timestamps, or workflow execution records. Activity will appear here as audit logging and pipeline execution are added."
            className="py-10"
          />
        </Card>
      </div>

      {/* Subtle highlight callout to explore the workflow editor preview */}
      <div className="flex flex-col gap-4 rounded-xl border border-[#16415E] bg-[#071B2B] px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#00A6C7]" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-white">
              Visual Workflow Blueprint Preview
            </h2>
            <span className="rounded-full border border-[#00A6C7]/40 bg-[#00A6C7]/15 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#8EE6F5] uppercase">
              Preview
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#9AC0D4]">
            Explore ORCA&apos;s planned pipeline: Dataset Input → Data Profiling → AI Analysis →
            Transformation → Validation → Export.
          </p>
        </div>
        <Link
          to="/workflows"
          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#00A6C7] bg-[#00A6C7] px-4 text-xs font-semibold text-[#071B2B] transition-colors hover:bg-[#22BFE0]"
        >
          Open Workflow Preview
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
