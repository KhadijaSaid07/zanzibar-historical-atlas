import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

/**
 * Accessible, smooth before-and-after photo comparison slider.
 * Supports mouse drag, touch swipe, and keyboard arrow keys.
 */
export function ComparisonSlider({
  thenImage,
  nowImage,
  thenLabel = 'Then',
  nowLabel = 'Now',
  title = 'Historical and present-day comparison',
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-[26px] bg-charcoal shadow-[0_24px_56px_-22px_rgba(15,61,62,0.34)] ring-1 ring-border-warm">
      {/* Present-day base layer */}
      <img
        src={nowImage.src}
        alt={nowImage.alt}
        loading="lazy"
        className="h-full w-full object-cover"
      />

      {/* Historical clipped overlay */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={thenImage.src}
          alt={thenImage.alt}
          loading="lazy"
          className="h-full w-full object-cover sepia-[0.15]"
        />
      </div>

      {/* Center vertical handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-soft-white shadow-md"
        style={{ left: `${position}%` }}
        aria-hidden="true"
      >
        <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold bg-soft-white text-charcoal shadow-lg">
          <MoveHorizontal className="h-4.5 w-4.5" />
        </div>
      </div>

      {/* Era badges */}
      <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-charcoal/85 px-3.5 py-1 text-xs font-medium text-ivory backdrop-blur-xs">
        {thenLabel}
      </span>
      <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-charcoal/85 px-3.5 py-1 text-xs font-medium text-ivory backdrop-blur-xs">
        {nowLabel}
      </span>

      {/* Interactive range control */}
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`Slide to compare ${thenLabel} and ${nowLabel} for ${title}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
