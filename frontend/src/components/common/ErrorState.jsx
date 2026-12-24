import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

/**
 * Calm, informative error state with optional retry action.
 */
export function ErrorState({
  title = 'Unable to load this section',
  message = 'A temporary issue prevented this historical record from loading. Please try again.',
  onRetry,
  retryLabel = 'Try Again',
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-terracotta/25 bg-soft-white px-6 py-12 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
        <AlertCircle className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="max-w-md space-y-1.5">
        <h3 className="font-editorial text-xl font-medium text-charcoal">{title}</h3>
        <p className="text-sm text-ink-muted">{message}</p>
      </div>
      {onRetry && (
        <Button variant="secondary" size="sm" icon={RefreshCw} iconPosition="left" onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
