import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { BrandMark } from '../common/BrandLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu } from './MobileMenu';
import { UserAccountMenu } from './UserAccountMenu';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();

  const primaryLinks = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.sites'), to: '/historical-sites' },
    { label: t('nav.regions'), to: '/regions' },
    { label: t('nav.timeline'), to: '/timeline' },
    { label: t('nav.personalities'), to: '/personalities' },
    { label: t('nav.events'), to: '/events' },
  ];

  const collectionLinks = [
    {
      label: t('nav.archives'),
      to: '/archives',
      description: 'Historical photos, inscriptions, maps, and documents.',
    },
    {
      label: t('nav.thenAndNow'),
      to: '/then-and-now',
      description: 'Compare historical and present-day photos side by side.',
    },
    {
      label: t('nav.audioStories'),
      to: '/audio-stories',
      description: 'Narrated historical stories and written transcripts.',
    },
  ];

  const isHomeHero = location.pathname === '/' && !isScrolled;
  const isCollectionActive = collectionLinks.some((item) => location.pathname === item.to);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setCollectionsOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!collectionsOpen) return;
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setCollectionsOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setCollectionsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [collectionsOpen]);

  const surfaceClass = isHomeHero ? 'pill-surface-dark' : 'pill-surface';

  const getPillLinkClass = (isActive) => {
    if (isActive) {
      return isHomeHero
        ? 'bg-ivory text-charcoal shadow-xs'
        : 'bg-charcoal text-ivory shadow-xs';
    }
    return isHomeHero
      ? 'text-ivory/90 hover:bg-ivory/12 hover:text-ivory'
      : 'text-charcoal/85 hover:bg-surface-tinted hover:text-heritage';
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="mx-auto flex max-w-[92rem] items-center justify-between gap-2.5">
          {/* Floating Brand Pill */}
          <Link
            to="/"
            aria-label="Zanzibar Historical Atlas Home"
            className={`pointer-events-auto inline-flex h-[54px] shrink-0 items-center gap-2.5 rounded-full pr-4 pl-2 transition-all duration-300 ${surfaceClass}`}
          >
            <BrandMark className="h-9 w-9 shrink-0" />
            <span className="flex flex-col leading-none">
              <span
                className={`font-editorial text-[15px] font-semibold tracking-tight sm:text-base ${
                  isHomeHero ? 'text-ivory' : 'text-charcoal'
                }`}
              >
                Zanzibar Atlas
              </span>
              <span
                className={`mt-0.5 text-[9.5px] uppercase tracking-[0.16em] ${
                  isHomeHero ? 'text-sandstone' : 'text-olive'
                }`}
              >
                Unguja - Pemba
              </span>
            </span>
          </Link>

          {/* Floating Desktop Navigation Pill */}
          <nav
            aria-label="Main navigation"
            className={`pointer-events-auto hidden h-[54px] items-center rounded-full p-1.5 transition-all duration-300 lg:flex ${surfaceClass}`}
          >
            <div className="flex items-center gap-0.5 xl:gap-1">
              {primaryLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `inline-flex h-[42px] items-center rounded-full px-3 text-[13px] font-medium whitespace-nowrap transition-all duration-200 xl:px-3.5 ${getPillLinkClass(
                      isActive
                    )}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setCollectionsOpen((prev) => !prev)}
                  aria-expanded={collectionsOpen}
                  aria-haspopup="true"
                  className={`inline-flex h-[42px] items-center gap-1 rounded-full px-3 text-[13px] font-medium whitespace-nowrap transition-all duration-200 xl:px-3.5 cursor-pointer ${getPillLinkClass(
                    isCollectionActive || collectionsOpen
                  )}`}
                >
                  <span>{t('nav.collections')}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      collectionsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {collectionsOpen && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-0 mt-3 w-72 rounded-[24px] border border-border-warm bg-soft-white p-2.5 shadow-[0_24px_56px_-16px_rgba(15,61,62,0.3)]"
                    >
                      {collectionLinks.map((item) => (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          onClick={() => setCollectionsOpen(false)}
                          className={({ isActive }) =>
                            `block rounded-2xl px-4 py-3 transition-colors ${
                              isActive
                                ? 'bg-surface-tinted text-heritage'
                                : 'text-charcoal hover:bg-ivory'
                            }`
                          }
                        >
                          <span className="block font-editorial text-[15px] font-medium">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-ink-muted">
                            {item.description}
                          </span>
                        </NavLink>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `inline-flex h-[42px] items-center rounded-full px-3 text-[13px] font-medium whitespace-nowrap transition-all duration-200 xl:px-3.5 ${getPillLinkClass(
                    isActive
                  )}`
                }
              >
                {t('nav.about')}
              </NavLink>
            </div>
          </nav>

          {/* Right: Language Switcher + User Account Menu + Mobile Menu Trigger */}
          <div className="pointer-events-auto flex items-center gap-2">
            <div className="hidden lg:flex lg:items-center lg:gap-2">
              <LanguageSwitcher isDark={isHomeHero} />
              <UserAccountMenu isDark={isHomeHero} />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`flex h-[50px] w-[50px] items-center justify-center rounded-full transition-all duration-300 lg:hidden cursor-pointer ${surfaceClass} ${
                isHomeHero ? 'text-ivory' : 'text-charcoal'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
