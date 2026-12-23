import { AlertCircle, RefreshCw, X } from 'lucide-react';
import { Button } from './Button';

interface ErrorAlertProps {
  title?: string;
  message: string;
  details?: string;
  onRetry?: () => void;
  onDismiss?: () => void;
  className?: string;
}

export function ErrorAlert({
  title = 'Something went wrong',
  message,
  details,
  onRetry,
  onDismiss,
  className = '',
}: ErrorAlertProps) {
  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-100 ${className}`}
    >
      <AlertCircle
        className="mt-0.5 h-4 w-4 shrink-0 text-rose-700 dark:text-rose-400"
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-rose-900 dark:text-rose-100">{title}</p>
        <p className="mt-0.5 text-sm text-rose-800 dark:text-rose-200">{message}</p>
        {details && (
          <p className="mt-1 text-xs text-rose-700 dark:text-rose-300/90">{details}</p>
        )}
        {onRetry && (
          <div className="mt-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={onRetry}
              leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
            >
              Try again
            </Button>
          </div>
        )}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-md p-1 text-rose-700 transition-colors hover:bg-rose-100 hover:text-rose-900 cursor-pointer dark:text-rose-300 dark:hover:bg-rose-500/20"
          aria-label="Dismiss error"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
