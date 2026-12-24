import { HISTORICAL_UNCERTAINTY_LABELS } from '../../data/navigation';

const TONE_CLASSES = {
  olive: 'border-olive/30 bg-olive/10 text-olive',
  gold: 'border-gold/40 bg-gold/15 text-heritage',
  terracotta: 'border-terracotta/30 bg-terracotta/10 text-terracotta',
  heritage: 'border-heritage/30 bg-heritage/10 text-heritage',
  sandstone: 'border-border-strong bg-surface-tinted text-ink-muted',
};

/**
 * Displays historical verification/uncertainty status clearly without misleading certainty.
 */
export function UncertaintyBadge({ status = 'unknown', labelOverride, className = '' }) {
  const config = HISTORICAL_UNCERTAINTY_LABELS[status] || HISTORICAL_UNCERTAINTY_LABELS.unknown;
  const toneClass = TONE_CLASSES[config.tone] || TONE_CLASSES.sandstone;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide ${toneClass} ${className}`}
    >
      {labelOverride || config.label}
    </span>
  );
}
