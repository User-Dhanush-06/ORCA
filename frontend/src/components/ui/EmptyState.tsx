import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn('flex flex-col items-center justify-center px-6 py-12 text-center', className)}
    >
      <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#C6E8EC] bg-[#DDF6F7]/65 text-[#007F9B] dark:border-[#1E4F70] dark:bg-[#123B56]/60 dark:text-[#00A6C7]">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-[#111827] dark:text-[#EDF5F8]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#587283] dark:text-[#88AFC4]">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
