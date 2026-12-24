import { Compass } from 'lucide-react';
import { Button } from './Button';

/**
 * Thoughtful empty state for regions, archives, or filtered searches
 * with no verified records available yet.
 */
export function EmptyState({
  icon: Icon = Compass,
  title = 'No verified records available yet',
  description = 'Historical entries for this selection are currently being researched and verified before publication.',
  actionLabel,
  actionTo,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border-strong bg-soft-white/80 px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border-warm bg-ivory text-heritage">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="max-w-md space-y-1.5">
        <h3 className="font-editorial text-xl font-medium text-charcoal">{title}</h3>
        <p className="text-sm leading-relaxed text-ink-muted">{description}</p>
      </div>
      {actionLabel && (actionTo || onAction) && (
        <Button variant="secondary" size="sm" to={actionTo} onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
