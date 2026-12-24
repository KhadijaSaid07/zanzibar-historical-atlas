import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, Trash2, X } from 'lucide-react';

/**
 * Clean, animated in-app confirmation modal dialog (replaces browser window.confirm).
 */
export function ConfirmDialog({
  open,
  title = 'Confirm Action',
  message = 'Are you sure you want to continue?',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onCancel?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onCancel]);

  const isDanger = variant === 'danger';

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-dialog-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onCancel}
            className="fixed inset-0 bg-charcoal/45 backdrop-blur-xs"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md rounded-[26px] bg-soft-white p-6 shadow-[0_28px_70px_-18px_rgba(14,56,58,0.45)] ring-1 ring-border-warm"
          >
            <button
              type="button"
              onClick={onCancel}
              aria-label="Close dialog"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-olive hover:bg-ivory hover:text-charcoal cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-start gap-4">
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                  isDanger
                    ? 'bg-terracotta/12 text-terracotta'
                    : 'bg-surface-tinted text-heritage'
                }`}
              >
                {isDanger ? (
                  <Trash2 className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                )}
              </span>

              <div className="min-w-0 pr-5">
                <h3
                  id="confirm-dialog-title"
                  className="font-editorial text-xl font-medium text-charcoal"
                >
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{message}</p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onCancel}
                className="min-h-[40px] rounded-full bg-ivory px-4.5 text-xs font-semibold text-charcoal ring-1 ring-border-strong transition-colors hover:bg-surface-tinted cursor-pointer"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className={`min-h-[40px] rounded-full px-5 text-xs font-semibold text-soft-white transition-all cursor-pointer ${
                  isDanger
                    ? 'bg-terracotta hover:opacity-90'
                    : 'bg-charcoal hover:bg-heritage'
                }`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
