import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { NavLink, useNavigate } from 'react-router-dom';
import { Globe, LayoutDashboard, LogIn, LogOut, MessageSquare, User, X } from 'lucide-react';
import {
  COLLECTIONS_NAV_ITEMS,
  SECONDARY_NAV_ITEMS,
} from '../../data/navigation';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { BrandLogo } from '../common/BrandLogo';
import { Button } from '../common/Button';

export function MobileMenu({ isOpen, onClose }) {
  const prefersReducedMotion = useReducedMotion();
  const { languageCode, setLanguageCode, supportedLanguages, t } = useLanguage();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleMobileLogout = () => {
    logout();
    onClose();
    navigate('/');
  };

  const translatedPrimary = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.sites'), to: '/historical-sites' },
    { label: t('nav.regions'), to: '/regions' },
    { label: t('nav.timeline'), to: '/timeline' },
    { label: t('nav.personalities'), to: '/personalities' },
    { label: t('nav.events'), to: '/events' },
  ];

  const translatedCollections = [
    { label: t('nav.archives'), to: '/archives', description: COLLECTIONS_NAV_ITEMS[0].description },
    { label: t('nav.thenAndNow'), to: '/then-and-now', description: COLLECTIONS_NAV_ITEMS[1].description },
    { label: t('nav.audioStories'), to: '/audio-stories', description: COLLECTIONS_NAV_ITEMS[2].description },
  ];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/45 backdrop-blur-xs"
          />

          {/* Drawer panel */}
          <motion.nav
            initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-ivory shadow-2xl border-l border-border-warm"
          >
            <div className="flex items-center justify-between border-b border-border-warm px-5 py-4">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-soft-white text-charcoal transition-colors hover:border-heritage hover:text-heritage cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6">
              {/* Signed-in Account Summary or Sign In */}
              {isAuthenticated && user ? (
                <div className="mb-5 rounded-2xl border border-border-warm bg-soft-white p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-charcoal text-sm font-semibold text-soft-white">
                      {(user.name || user.email || 'U').trim().charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-charcoal">{user.name}</p>
                      <p className="truncate text-xs text-olive">{user.email}</p>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <NavLink
                      to={isAdmin ? '/admin/dashboard' : '/contributor/dashboard'}
                      onClick={onClose}
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-surface-tinted px-3 text-xs font-medium text-charcoal"
                    >
                      <LayoutDashboard className="h-3.5 w-3.5 text-heritage" />
                      <span>Dashboard</span>
                    </NavLink>
                    <NavLink
                      to={isAdmin ? '/admin/dashboard?section=profile' : '/contributor/dashboard'}
                      onClick={onClose}
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-surface-tinted px-3 text-xs font-medium text-charcoal"
                    >
                      <User className="h-3.5 w-3.5 text-heritage" />
                      <span>Profile</span>
                    </NavLink>
                  </div>
                  <button
                    type="button"
                    onClick={handleMobileLogout}
                    className="mt-2 inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl bg-terracotta/10 px-3 text-xs font-medium text-terracotta cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <div className="mb-5">
                  <Button
                    to="/login"
                    variant="secondary"
                    size="sm"
                    icon={LogIn}
                    iconPosition="left"
                    className="w-full"
                    onClick={onClose}
                  >
                    {t('pages.signIn')}
                  </Button>
                </div>
              )}

              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-olive">
                Explore History
              </p>
              <ul className="space-y-1">
                {translatedPrimary.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-surface-tinted text-heritage'
                            : 'text-charcoal hover:bg-soft-white hover:text-heritage'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="my-5 hairline-divider" />

              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-olive">
                Collections & Stories
              </p>
              <ul className="space-y-1">
                {translatedCollections.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex min-h-[44px] flex-col justify-center rounded-xl px-3.5 py-2 transition-colors ${
                          isActive
                            ? 'bg-surface-tinted text-heritage'
                            : 'text-charcoal hover:bg-soft-white hover:text-heritage'
                        }`
                      }
                    >
                      <span className="text-base font-medium">{item.label}</span>
                      <span className="text-xs text-ink-muted">{item.description}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="my-5 hairline-divider" />

              <ul className="space-y-1">
                {SECONDARY_NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-surface-tinted text-heritage'
                            : 'text-charcoal hover:bg-soft-white hover:text-heritage'
                        }`
                      }
                    >
                      {t('nav.about')}
                    </NavLink>
                  </li>
                ))}
              </ul>

              {/* Language selector */}
              <div className="mt-6 rounded-xl border border-border-warm bg-soft-white p-4">
                <label
                  htmlFor="mobile-language-select"
                  className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-olive"
                >
                  <Globe className="h-3.5 w-3.5 text-heritage" />
                  <span>Language</span>
                </label>
                <select
                  id="mobile-language-select"
                  value={languageCode}
                  onChange={(e) => setLanguageCode(e.target.value)}
                  className="w-full min-h-[42px] rounded-lg border border-border-strong bg-ivory px-3 text-sm text-charcoal"
                >
                  {supportedLanguages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.label} ({lang.nativeLabel})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="border-t border-border-warm bg-soft-white p-5">
              <Button
                to="/feedback"
                variant="primary"
                className="w-full"
                icon={MessageSquare}
                iconPosition="left"
                onClick={onClose}
              >
                Send Feedback
              </Button>
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
