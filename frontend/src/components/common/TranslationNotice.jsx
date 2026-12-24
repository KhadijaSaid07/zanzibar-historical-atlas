import { Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Displays transparent translation publication status whenever a visitor
 * selects a language whose full historical records are still under review.
 */
export function TranslationNotice() {
  const { statusNote, translationStatus, languageCode, setLanguageCode } = useLanguage();

  if (!statusNote || languageCode === 'en') return null;

  return (
    <div className="border-b border-border-warm bg-surface-tinted px-4 py-2.5 text-xs text-charcoal">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-2">
          <Globe className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
          <span>
            <strong className="font-semibold">{translationStatus}:</strong> {statusNote}
          </span>
        </p>
        <button
          type="button"
          onClick={() => setLanguageCode('en')}
          className="rounded-full bg-soft-white px-3 py-1 text-[11px] font-medium text-charcoal ring-1 ring-border-strong hover:bg-charcoal hover:text-soft-white cursor-pointer"
        >
          Switch to English
        </button>
      </div>
    </div>
  );
}
