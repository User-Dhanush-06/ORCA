import { ArrowRight, Cloud, Database, FolderSync, Server } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';

const plannedConnectors = [
  {
    name: 'PostgreSQL',
    category: 'Database',
    description: 'Read source tables and write validated datasets back to PostgreSQL schemas.',
    icon: Database,
  },
  {
    name: 'MySQL',
    category: 'Database',
    description: 'Connect relational tables for scheduled profiling and transformation workflows.',
    icon: Server,
  },
  {
    name: 'Amazon S3',
    category: 'Object Storage',
    description: 'Ingest CSV or Parquet files and publish validated pipeline outputs to buckets.',
    icon: Cloud,
  },
  {
    name: 'SFTP / File Shares',
    category: 'Storage',
    description: 'Automate dataset ingestion from remote file servers and staging folders.',
    icon: FolderSync,
  },
];

export function ConnectionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight text-[#111827] dark:text-[#EDF5F8]">
            Connections
          </h1>
          <Badge variant="planned">Coming Soon</Badge>
        </div>
        <p className="text-sm text-[#546E7F] dark:text-[#8CB3C8]">
          External database and cloud storage integrations will be configured here in future
          releases.
        </p>
      </div>

      <Card className="border-l-4 border-l-[#00A6C7] p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-semibold text-[#111827] dark:text-white">
                Direct CSV Upload
              </h2>
              <Badge variant="success" dot>
                Active in Prototype 1
              </Badge>
            </div>
            <p className="mt-1 text-xs text-[#546E7F] dark:text-[#8CB3C8]">
              No external connector is required to get started. Upload local CSV files directly in
              the Datasets workspace.
            </p>
          </div>
          <Link
            to="/datasets"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[#007F9B] bg-[#007F9B] px-3.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#006982] dark:border-[#00A6C7] dark:bg-[#00A6C7] dark:text-[#071B2B]"
          >
            Go to Datasets
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Card>

      <div>
        <h2 className="mb-3 text-[11px] font-semibold tracking-[0.1em] text-[#5B7485] uppercase dark:text-[#86ADC2]">
          Planned Connectors
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {plannedConnectors.map(({ name, category, description, icon: Icon }) => (
            <div
              key={name}
              className="flex items-start gap-3.5 rounded-xl border border-[#DDE8EC] bg-white p-5 transition-colors hover:border-[#B5D6E0] dark:border-[#183246] dark:bg-[#0D2030] dark:hover:border-[#245373]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#CFE4EC] bg-[#EEF6F8] text-[#123B56] dark:border-[#1E4F70] dark:bg-[#123B56]/70 dark:text-[#00A6C7]">
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#111827] dark:text-white">{name}</h3>
                  <Badge variant="planned">Planned</Badge>
                </div>
                <p className="mt-0.5 text-[10.5px] font-semibold tracking-wider text-[#6E8899] uppercase dark:text-[#6E97B0]">
                  {category}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#546E7F] dark:text-[#8CB3C8]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
