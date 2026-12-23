import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

export type BadgeVariant = 'neutral' | 'blue' | 'success' | 'warning' | 'danger' | 'planned';

interface BadgeProps {
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}

const variantStyles: Record<BadgeVariant, { container: string; dot: string }> = {
  neutral: {
    container:
      'bg-[#EEF4F6] text-[#284657] border-[#D4E2E8] dark:bg-[#132E42] dark:text-[#C5DCE6] dark:border-[#214761]',
    dot: 'bg-[#5A7B8F] dark:bg-[#7CA7BE]',
  },
  blue: {
    container:
      'bg-[#DDF6F7] text-[#0B6378] border-[#B2E6EC] dark:bg-[#00A6C7]/15 dark:text-[#7CE0F2] dark:border-[#00A6C7]/35',
    dot: 'bg-[#00A6C7]',
  },
  success: {
    container:
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
    dot: 'bg-emerald-500 dark:bg-emerald-400',
  },
  warning: {
    container:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    dot: 'bg-amber-500 dark:bg-amber-400',
  },
  danger: {
    container:
      'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
    dot: 'bg-rose-500 dark:bg-rose-400',
  },
  planned: {
    container:
      'bg-[#F1F5F8] text-[#4C6575] border-[#D5E1E7] dark:bg-[#123B56]/60 dark:text-[#98C1D6] dark:border-[#1E4F70]',
    dot: 'bg-[#7A95A5] dark:bg-[#6FA0B8]',
  },
};

export function Badge({ variant = 'neutral', dot = false, className, children }: BadgeProps) {
  const styles = variantStyles[variant];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        styles.container,
        className,
      )}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', styles.dot)} aria-hidden="true" />}
      {children}
    </span>
  );
}
