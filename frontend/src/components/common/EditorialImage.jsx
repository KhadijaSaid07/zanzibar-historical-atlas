import { useState } from 'react';
import { ImageOff, Landmark } from 'lucide-react';

const ASPECT_CLASSES = {
  '4/3': 'aspect-[4/3]',
  '16/10': 'aspect-[16/10]',
  '16/9': 'aspect-video',
  '3/4': 'aspect-[3/4]',
  '1/1': 'aspect-square',
  auto: '',
};

/**
 * Museum-grade image component with lazy loading, controlled framing,
 * subtle hover zoom, archival caption/attribution, and explicit placeholder states.
 */
export function EditorialImage({
  src,
  alt,
  aspect = '4/3',
  caption,
  attribution,
  isPlaceholder = false,
  placeholderLabel = 'Archival photograph pending verification',
  zoomOnHover = false,
  priority = false,
  className = '',
  imgClassName = '',
}) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const aspectClass = ASPECT_CLASSES[aspect] ?? ASPECT_CLASSES['4/3'];
  const showFallback = !src || hasError;

  return (
    <figure className={`m-0 flex flex-col ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-surface-tinted border border-border-warm/80 ${aspectClass}`}
      >
        {showFallback ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 px-6 py-8 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong bg-ivory text-heritage">
              {hasError ? <ImageOff className="h-5 w-5" /> : <Landmark className="h-5 w-5" />}
            </div>
            <p className="font-editorial text-sm font-medium text-charcoal">
              {hasError ? 'Image unavailable' : placeholderLabel}
            </p>
            <p className="max-w-xs text-xs text-ink-muted">
              {isPlaceholder
                ? 'Development placeholder - authentic verified photography will be attached upon archival review.'
                : alt}
            </p>
          </div>
        ) : (
          <>
            {!loaded && (
              <div
                className="absolute inset-0 animate-pulse bg-surface-tinted"
                aria-hidden="true"
              />
            )}
            <img
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              onLoad={() => setLoaded(true)}
              onError={() => setHasError(true)}
              className={`h-full w-full object-cover transition-all duration-700 ease-out ${
                loaded ? 'opacity-100' : 'opacity-0'
              } ${zoomOnHover ? 'group-hover:scale-110' : ''} ${imgClassName}`}
            />
            {isPlaceholder && (
              <span className="absolute top-3 left-3 rounded-full border border-ivory/30 bg-charcoal/80 px-2.5 py-1 text-[11px] font-medium tracking-wide text-ivory backdrop-blur-xs">
                Development Placeholder
              </span>
            )}
          </>
        )}
      </div>

      {(caption || attribution) && (
        <figcaption className="mt-2.5 flex flex-col gap-0.5 text-xs text-ink-muted">
          {caption && <span>{caption}</span>}
          {attribution && <span className="text-[11px] text-olive">{attribution}</span>}
        </figcaption>
      )}
    </figure>
  );
}
