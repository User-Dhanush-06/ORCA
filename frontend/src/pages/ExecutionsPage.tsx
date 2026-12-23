import { Activity, AlertCircle, ArrowRight, RotateCcw, Timer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';

const plannedCapabilities = [
  {
    icon: Timer,
    title: 'Execution history',
    description: 'Track every workflow run with start times, durations, and dataset lineage.',
  },
  {
    icon: AlertCircle,
    title: 'Error diagnostics',
    description: 'Inspect step-level failure messages, validation issues, and stack logs.',
  },
  {
    icon: RotateCcw,
    title: 'Safe retries',
    description: 'Re-run failed steps deterministically without losing upstream artifacts.',
  },
];

export function ExecutionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight text-[#111827] dark:text-[#EDF5F8]">
            Executions
          </h1>
          <Badge variant="planned">Coming Soon</Badge>
        </div>
        <p className="text-sm text-[#546E7F] dark:text-[#8CB3C8]">
          Execution monitoring, run statuses, error details, and retry controls will live here once
          the workflow orchestration engine is built.
        </p>
      </div>

      <Card>
        <div className="overflow-x-auto border-b border-[#E2ECF0] dark:border-[#183246]">
          <table className="w-full border-collapse text-left text-[11px] font-semibold tracking-wider text-[#647C8B] uppercase dark:text-[#7DA2B8]">
            <thead>
              <tr className="bg-[#F2F8FA] dark:bg-[#0A1A28]">
                <th className="py-3 pl-5 pr-3">Run ID</th>
                <th className="px-3 py-3">Workflow</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3">Duration</th>
                <th className="py-3 pl-3 pr-5 text-right">Actions</th>
              </tr>
            </thead>
          </table>
        </div>
        <EmptyState
          icon={<Activity className="h-5 w-5" />}
          title="No executions yet"
          description="Prototype 1 does not run workflows or store execution records. In future releases, you will be able to monitor active runs, review failure details, and retry jobs from this page."
          action={
            <Link
              to="/workflows"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#CFE0E6] bg-white px-3.5 text-sm font-medium text-[#123B56] shadow-xs transition-colors hover:border-[#00A6C7]/60 hover:bg-[#F1F8FA] dark:border-[#214761] dark:bg-[#0F2638] dark:text-[#DCECF2] dark:hover:bg-[#16364F]"
            >
              Preview workflow blueprint
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {plannedCapabilities.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="rounded-xl border border-[#DDE8EC] bg-white p-5 transition-colors hover:border-[#B5D6E0] dark:border-[#183246] dark:bg-[#0D2030] dark:hover:border-[#245373]"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C6E8EC] bg-[#DDF6F7]/65 text-[#007F9B] dark:border-[#1E4F70] dark:bg-[#123B56] dark:text-[#00A6C7]">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2 className="mt-3.5 text-sm font-semibold text-[#111827] dark:text-white">
              {title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#5B7485] dark:text-[#86ADC2]">
              {description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
