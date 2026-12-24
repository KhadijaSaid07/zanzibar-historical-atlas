import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { EditorialImage } from '../common/EditorialImage';
import { UncertaintyBadge } from '../common/UncertaintyBadge';

export function HistoricalCard({
  title,
  description,
  imageSrc,
  imageAlt,
  imageAttribution,
  isPlaceholderImage = false,
  placeholderLabel,
  island,
  region,
  category,
  dateLabel,
  uncertaintyStatus,
  to = '#',
  linkLabel = 'View Details',
  aspect = '4/3',
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group flex h-full flex-col overflow-hidden rounded-[26px] bg-soft-white p-3.5 shadow-[0_14px_38px_-22px_rgba(15,61,62,0.16)] ring-1 ring-border-warm/80 transition-shadow duration-300 hover:shadow-[0_28px_60px_-20px_rgba(15,61,62,0.28)] hover:ring-gold/50"
    >
      <Link to={to} className="block overflow-hidden rounded-[20px]">
        <EditorialImage
          src={imageSrc}
          alt={imageAlt || title}
          aspect={aspect}
          zoomOnHover
          isPlaceholder={isPlaceholderImage}
          placeholderLabel={placeholderLabel}
          className="rounded-[20px]"
        />
      </Link>

      <div className="flex flex-1 flex-col px-2.5 pt-5 pb-2.5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {category && (
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta">
              {category}
            </span>
          )}
          {category && uncertaintyStatus && (
            <span className="text-border-strong" aria-hidden="true">
              -
            </span>
          )}
          {uncertaintyStatus && <UncertaintyBadge status={uncertaintyStatus} />}
        </div>

        <h3 className="font-editorial text-[1.4rem] font-medium leading-snug text-charcoal transition-colors duration-200 group-hover:text-terracotta">
          <Link to={to} className="focus:outline-none">
            {title}
          </Link>
        </h3>

        {(island || region || dateLabel) && (
          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
            {(island || region) && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>
                  {island}
                  {island && region ? ' - ' : ''}
                  {region}
                </span>
              </span>
            )}
            {dateLabel && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{dateLabel}</span>
              </span>
            )}
          </div>
        )}

        {description && (
          <p className="mt-3.5 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-muted">
            {description}
          </p>
        )}

        {imageAttribution && (
          <p className="mt-3 text-[11px] text-olive/90">Photo: {imageAttribution}</p>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-border-warm pt-4">
          <Link
            to={to}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-colors duration-200 group-hover:text-terracotta"
          >
            <span>{linkLabel}</span>
            <ArrowUpRight className="h-4 w-4 text-terracotta transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
