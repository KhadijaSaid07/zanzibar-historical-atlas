import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, LayoutDashboard, LogIn, LogOut, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Reusable user account dropdown for all navbars (public header & admin header).
 * Displays the signed-in user's name with Dashboard, Profile, and Sign Out actions.
 */
export function UserAccountMenu({ isDark = false, compact = false, onSelectProfile }) {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  if (!isAuthenticated || !user) {
    return (
      <Link
        to="/login"
        className={`inline-flex items-center gap-1.5 rounded-full font-medium transition-all duration-200 ${
          compact ? 'h-9 px-3.5 text-xs' : 'h-[54px] px-4 text-[13px]'
        } ${
          isDark
            ? 'pill-surface-dark text-ivory hover:bg-ivory hover:text-charcoal'
            : 'pill-surface text-charcoal hover:bg-charcoal hover:text-ivory'
        }`}
      >
        <LogIn className="h-4 w-4" aria-hidden="true" />
        <span>{t('pages.signIn')}</span>
      </Link>
    );
  }

  const initial = (user.name || user.email || 'U').trim().charAt(0).toUpperCase();
  const dashboardPath = isAdmin ? '/admin/dashboard' : '/contributor/dashboard';
  const profilePath = isAdmin
    ? '/admin/dashboard?section=profile'
    : '/contributor/dashboard?section=profile';

  const handleProfileClick = () => {
    setOpen(false);
    if (onSelectProfile) {
      onSelectProfile();
    } else {
      navigate(profilePath);
    }
  };

  const handleLogout = () => {
    setOpen(false);
    logout();
    navigate('/');
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`inline-flex shrink-0 items-center gap-1.5 sm:gap-2 rounded-full transition-all duration-200 cursor-pointer ${
          compact
            ? 'h-10 border border-border-warm bg-ivory pr-2 sm:pr-3 pl-1.5 text-xs text-charcoal hover:border-heritage'
            : `h-[54px] pr-3.5 pl-2 text-[13px] ${
                isDark ? 'pill-surface-dark text-ivory' : 'pill-surface text-charcoal'
              }`
        }`}
      >
        <span
          className={`flex shrink-0 items-center justify-center rounded-full font-semibold ${
            compact ? 'h-7 w-7 text-xs' : 'h-9 w-9 text-sm'
          } ${
            isDark
              ? 'bg-sandstone text-charcoal'
              : 'bg-charcoal text-soft-white'
          }`}
        >
          {initial}
        </span>
        <span
          className={`truncate font-medium ${
            compact ? 'hidden sm:inline max-w-[130px]' : 'max-w-[120px]'
          }`}
        >
          {user.name}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 z-50 mt-2.5 w-64 rounded-[22px] border border-border-warm bg-soft-white p-2 shadow-[0_24px_56px_-16px_rgba(14,56,58,0.28)]"
          >
            <div className="border-b border-border-warm px-3.5 py-2.5">
              <p className="truncate text-sm font-semibold text-charcoal">{user.name}</p>
              <p className="truncate text-xs text-olive">{user.email}</p>
              <span className="mt-1.5 inline-block rounded-full bg-surface-tinted px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-heritage">
                {user.role}
              </span>
            </div>

            <div className="mt-1.5 space-y-0.5">
              <Link
                to={dashboardPath}
                onClick={() => setOpen(false)}
                className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-ivory hover:text-heritage"
              >
                <LayoutDashboard className="h-4 w-4 text-heritage" aria-hidden="true" />
                <span>{isAdmin ? 'Admin Dashboard' : 'My Dashboard'}</span>
              </Link>

              <button
                type="button"
                onClick={handleProfileClick}
                className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-charcoal transition-colors hover:bg-ivory hover:text-heritage cursor-pointer"
              >
                <User className="h-4 w-4 text-heritage" aria-hidden="true" />
                <span>Profile</span>
              </button>

              <div className="my-1 hairline-divider" />

              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-terracotta transition-colors hover:bg-terracotta/10 cursor-pointer"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
