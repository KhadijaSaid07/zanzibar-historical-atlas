import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Editorial section header with optional eyebrow, title, description, and action link.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  actionLabel,
  actionTo,
  as: HeadingTag = 'h2',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? 'mx-auto max-w-2xl items-center text-center'
          : 'sm:flex-row sm:items-end sm:justify-between'
      } ${className}`}
    >
      <div className={isCentered ? 'space-y-3' : 'max-w-2xl space-y-3'}>
        {eyebrow && (
          <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-heritage">
            <span className="h-px w-6 bg-gold" aria-hidden="true" />
            <span>{eyebrow}</span>
          </p>
        )}
        <HeadingTag className="font-editorial text-3xl font-medium tracking-tight text-charcoal sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
          {title}
        </HeadingTag>
        {description && (
          <p className="text-base leading-relaxed text-ink-muted sm:text-[1.05rem]">
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="group inline-flex shrink-0 items-center gap-2 border-b border-border-strong pb-1 text-sm font-medium text-charcoal transition-colors duration-200 hover:border-heritage hover:text-heritage"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
