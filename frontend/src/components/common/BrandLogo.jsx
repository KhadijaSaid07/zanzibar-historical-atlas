export function BrandMark({ className = 'h-9 w-9' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="#0F3D3E" />
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="11"
        stroke="#E6C78B"
        strokeWidth="1.25"
        strokeOpacity="0.65"
      />
      <path
        d="M16 50V29C16 20.163 23.163 13 32 13C40.837 13 48 20.163 48 29V50"
        stroke="#E6C78B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M21.5 50V30.5C21.5 24.4 26.2 19.5 32 17.5C37.8 19.5 42.5 24.4 42.5 30.5V50"
        stroke="#C89B3C"
        strokeWidth="1.5"
        strokeOpacity="0.9"
      />
      <path
        d="M32 24L34.2 31.3L41.5 33.5L34.2 35.7L32 43L29.8 35.7L22.5 33.5L29.8 31.3L32 24Z"
        fill="#FAF8F3"
      />
      <circle cx="32" cy="33.5" r="2.2" fill="#C45B3E" />
      <line
        x1="14"
        y1="50"
        x2="50"
        y2="50"
        stroke="#E6C78B"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLogo({ showTagline = false, tone = 'dark', size = 'md' }) {
  const isLight = tone === 'light';
  const markSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const titleSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl sm:text-2xl' : 'text-lg';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <BrandMark className={`${markSize} shrink-0`} />
      <span className="flex flex-col leading-tight">
        <span
          className={`font-editorial font-semibold tracking-tight ${titleSize} ${
            isLight ? 'text-ivory' : 'text-charcoal'
          }`}
        >
          Zanzibar Historical Atlas
        </span>
        {showTagline && (
          <span
            className={`text-[11px] uppercase tracking-[0.16em] ${
              isLight ? 'text-sandstone' : 'text-olive'
            }`}
          >
            Discover the Past - Preserve Our History
          </span>
        )}
      </span>
    </span>
  );
}
