import type { ComponentPropsWithRef, ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Spinner } from './Spinner';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#007F9B] text-white border border-[#007F9B] hover:bg-[#006982] hover:border-[#006982] shadow-xs disabled:bg-[#7BBCC9] disabled:border-[#7BBCC9] dark:bg-[#00A6C7] dark:text-[#071B2B] dark:border-[#00A6C7] dark:hover:bg-[#19B9D8] dark:hover:border-[#19B9D8] dark:disabled:bg-[#1E566B] dark:disabled:border-[#1E566B] dark:disabled:text-[#7EB2C4]',
  secondary:
    'bg-white text-[#123B56] border border-[#CFE0E6] hover:bg-[#F1F8FA] hover:border-[#9EC4D1] shadow-xs disabled:text-slate-400 disabled:bg-slate-50 disabled:border-slate-200 dark:bg-[#0F2638] dark:text-[#DCECF2] dark:border-[#214761] dark:hover:bg-[#16364F] dark:hover:border-[#2D5E7E] dark:disabled:opacity-50',
  danger:
    'bg-red-700 text-white border border-red-700 hover:bg-red-800 hover:border-red-800 shadow-xs disabled:bg-red-300 disabled:border-red-300 dark:bg-rose-600 dark:border-rose-600 dark:hover:bg-rose-500',
  ghost:
    'bg-transparent text-[#335266] border border-transparent hover:bg-[#EDF5F7] hover:text-[#071B2B] disabled:text-slate-400 dark:text-[#9AC0D4] dark:hover:bg-[#123B56]/70 dark:hover:text-white dark:disabled:text-slate-600',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-2.5 text-xs gap-1.5',
  md: 'h-9 px-3.5 text-sm gap-2',
  lg: 'h-10 px-4 text-sm gap-2',
};

export function Button({
  variant = 'secondary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-medium whitespace-nowrap transition-all duration-150 cursor-pointer disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {isLoading ? <Spinner className="h-3.5 w-3.5" /> : leftIcon}
      {children}
      {!isLoading && rightIcon}
    </button>
  );
}
