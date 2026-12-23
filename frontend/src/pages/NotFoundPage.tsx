import { FileQuestion } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';

export function NotFoundPage() {
  return (
    <Card className="mt-8">
      <EmptyState
        icon={<FileQuestion className="h-5 w-5" />}
        title="Page not found"
        description="The page you requested does not exist in ORCA."
        action={
          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex h-9 items-center rounded-lg border border-[#CFE0E6] bg-white px-3.5 text-sm font-medium text-[#123B56] transition-colors hover:bg-[#F1F8FA] dark:border-[#214761] dark:bg-[#0F2638] dark:text-[#DCECF2] dark:hover:bg-[#16364F]"
            >
              Go to Overview
            </Link>
            <Link
              to="/datasets"
              className="inline-flex h-9 items-center rounded-lg border border-[#007F9B] bg-[#007F9B] px-3.5 text-sm font-medium text-white transition-colors hover:bg-[#006982] dark:border-[#00A6C7] dark:bg-[#00A6C7] dark:text-[#071B2B]"
            >
              Open Datasets
            </Link>
          </div>
        }
      />
    </Card>
  );
}
