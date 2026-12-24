import { Loader2 } from 'lucide-react';

/**
 * Centered editorial loading indicator for page or section fetches.
 */
export function LoadingState({ message = 'Loading historical records...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border-warm bg-soft-white px-6 py-14 text-center"
    >
      <Loader2 className="h-6 w-6 animate-spin text-heritage" aria-hidden="true" />
      <p className="font-editorial text-lg text-charcoal">{message}</p>
      <p className="text-xs text-ink-muted">Preparing verified archival information.</p>
    </div>
  );
}

/**
 * Skeleton placeholder card for grid loading states.
 */
export function CardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-2xl border border-border-warm bg-soft-white"
    >
      <div className="aspect-[4/3] w-full animate-pulse bg-surface-tinted" />
      <div className="space-y-3 p-5">
        <div className="flex gap-2">
          <div className="h-4 w-16 animate-pulse rounded-full bg-surface-tinted" />
          <div className="h-4 w-24 animate-pulse rounded-full bg-surface-tinted" />
        </div>
        <div className="h-6 w-3/4 animate-pulse rounded bg-surface-tinted" />
        <div className="space-y-1.5">
          <div className="h-3.5 w-full animate-pulse rounded bg-surface-tinted" />
          <div className="h-3.5 w-5/6 animate-pulse rounded bg-surface-tinted" />
        </div>
      </div>
    </div>
  );
}

export function CardSkeletonGrid({ count = 3 }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  );
}
