import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  className?: string;
  children: ReactNode;
}

export function Card({ className, children }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-[#DDE8EC] bg-white shadow-[0_1px_2px_rgba(7,27,43,0.04)] transition-colors duration-150 dark:border-[#183246] dark:bg-[#0D2030] dark:shadow-none',
        className,
      )}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function CardHeader({ title, description, action, className }: CardHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3 border-b border-[#E5EEF1] px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#183246]',
        className,
      )}
    >
      <div className="min-w-0">
        <h2 className="text-sm font-semibold text-[#111827] dark:text-[#EDF5F8]">{title}</h2>
        {description && (
          <p className="mt-0.5 text-xs text-[#5B7485] dark:text-[#86ADC2]">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
