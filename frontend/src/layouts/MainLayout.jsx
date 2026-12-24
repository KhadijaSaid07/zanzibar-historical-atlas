import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ChatButton } from '../components/common/ChatButton';
import { Footer } from '../components/footer/Footer';
import { Navbar } from '../components/navigation/Navbar';

export function MainLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {!isHome && <div className="h-20 bg-[#E4F0EE] sm:h-22" aria-hidden="true" />}
        <Outlet />
      </main>

      <Footer />
      <ChatButton />
    </div>
  );
}
