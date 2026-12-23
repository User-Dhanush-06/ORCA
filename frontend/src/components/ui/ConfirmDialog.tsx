import { useEffect, useRef } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { Button } from './Button';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  detailText?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'primary';
  isConfirming?: boolean;
  errorMessage?: string | null;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  detailText,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  isConfirming = false,
  errorMessage,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const cancelBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isConfirming) {
        onCancel();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.setTimeout(() => {
      cancelBtnRef.current?.focus();
    }, 0);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, isConfirming, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-desc"
    >
      <div
        className="fixed inset-0 bg-[#071B2B]/55 transition-opacity"
        onClick={() => {
          if (!isConfirming) onCancel();
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md rounded-xl border border-[#D4E2E8] bg-white shadow-2xl dark:border-[#1E435D] dark:bg-[#0D2030]">
        <div className="flex items-start gap-3 p-5">
          {variant === 'danger' && (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/35 dark:bg-rose-500/15 dark:text-rose-300">
              <AlertTriangle className="h-4.5 w-4.5" aria-hidden="true" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h2
              id="confirm-dialog-title"
              className="text-base font-semibold text-[#111827] dark:text-[#EDF5F8]"
            >
              {title}
            </h2>
            <p
              id="confirm-dialog-desc"
              className="mt-1.5 text-sm text-[#526B7A] dark:text-[#8FB4C9]"
            >
              {description}
            </p>
            {detailText && (
              <p className="mt-2.5 rounded-lg border border-[#DCE8EC] bg-[#F4F9FA] px-3 py-2 font-mono text-xs text-[#123B56] break-all dark:border-[#1B3D56] dark:bg-[#081724] dark:text-[#9FD6E5]">
                {detailText}
              </p>
            )}
            {errorMessage && (
              <p className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-500/35 dark:bg-rose-500/15 dark:text-rose-200">
                {errorMessage}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={isConfirming}
            className="rounded-md p-1 text-[#6C8596] transition-colors hover:bg-[#EDF4F7] hover:text-[#111827] disabled:opacity-50 cursor-pointer dark:text-[#7DA2B8] dark:hover:bg-[#123B56] dark:hover:text-white"
            aria-label="Close dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-center justify-end gap-2 rounded-b-xl border-t border-[#E5EEF1] bg-[#F7FAFB] px-5 py-3 dark:border-[#183246] dark:bg-[#091825]">
          <Button
            ref={cancelBtnRef}
            variant="secondary"
            size="sm"
            onClick={onCancel}
            disabled={isConfirming}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={variant}
            size="sm"
            onClick={onConfirm}
            isLoading={isConfirming}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
