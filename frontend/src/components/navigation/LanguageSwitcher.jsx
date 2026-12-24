import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Custom animated language selector pill with sleek dropdown menu.
 * Replaces native browser select rectangle with matching Zanzibar Atlas styling.
 */
export function LanguageSwitcher({ isDark = false }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { languageCode, setLanguageCode, currentLanguage, supportedLanguages } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const surfaceClass = isDark ? 'pill-surface-dark text-ivory' : 'pill-surface text-charcoal';

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Choose language"
        className={`inline-flex h-[54px] items-center gap-2 rounded-full px-4 text-xs font-medium transition-all duration-300 cursor-pointer ${surfaceClass}`}
      >
        <Globe
          className={`h-4 w-4 shrink-0 ${isDark ? 'text-sandstone' : 'text-heritage'}`}
          aria-hidden="true"
        />
        <span className="uppercase tracking-wider">{currentLanguage.code}</span>
        <span className="hidden xl:inline text-[11px] opacity-80">
          ({currentLanguage.nativeLabel})
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label="Available languages"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 mt-3 w-56 rounded-[24px] border border-border-warm bg-soft-white p-2 shadow-[0_24px_56px_-16px_rgba(15,61,62,0.34)]"
          >
            {supportedLanguages.map((lang) => {
              const isActive = lang.code === languageCode;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => {
                    setLanguageCode(lang.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-charcoal text-soft-white'
                      : 'text-charcoal hover:bg-surface-tinted'
                  }`}
                >
                  <div>
                    <p className="text-sm font-medium leading-tight">{lang.nativeLabel}</p>
                    <p
                      className={`mt-0.5 text-[11px] ${
                        isActive ? 'text-sandstone' : 'text-olive'
                      }`}
                    >
                      {lang.label} {lang.dir === 'rtl' ? '(RTL)' : ''}
                    </p>
                  </div>
                  {isActive && <Check className="h-4 w-4 text-sandstone" aria-hidden="true" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
