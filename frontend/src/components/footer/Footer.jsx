import { Link } from 'react-router-dom';
import { ArrowRight, Globe, MessageCircle, MessageSquare } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { BrandLogo } from '../common/BrandLogo';
import { Button } from '../common/Button';
import { Container } from '../common/Container';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { languageCode, setLanguageCode, supportedLanguages, t } = useLanguage();

  const navLinks = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.sites'), to: '/historical-sites' },
    { label: t('nav.regions'), to: '/regions' },
    { label: t('nav.timeline'), to: '/timeline' },
    { label: t('nav.personalities'), to: '/personalities' },
    { label: t('nav.events'), to: '/events' },
    { label: t('nav.about'), to: '/about' },
  ];

  const collectionLinks = [
    { label: t('nav.archives'), to: '/archives' },
    { label: t('nav.thenAndNow'), to: '/then-and-now' },
    { label: t('nav.audioStories'), to: '/audio-stories' },
    { label: t('footer.contributions'), to: '/contribute' },
    { label: t('footer.feedback'), to: '/feedback' },
  ];

  return (
    <footer className="mt-auto bg-ocean-gallery text-ivory">
      {/* Visible Visitor Feedback Invitation Band */}
      <div className="border-t border-border-warm bg-ivory text-charcoal">
        <Container className="py-14 sm:py-16">
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-charcoal via-heritage to-[#1B686B] px-7 py-10 text-ivory shadow-[0_24px_56px_-22px_rgba(14,56,58,0.45)] sm:px-12 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative max-w-2xl space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-sandstone">
                <MessageSquare className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{t('footer.feedbackTag')}</span>
              </p>
              <h2 className="font-editorial text-2xl font-medium text-ivory sm:text-3xl lg:text-[2.1rem]">
                {t('footer.feedbackHeading')}
              </h2>
              <p className="text-sm leading-relaxed text-ivory/85 sm:text-base">
                {t('footer.feedbackSubtext')}
              </p>
            </div>
            <div className="relative mt-6 flex flex-wrap items-center gap-3 shrink-0 lg:mt-0">
              <Button to="/feedback" variant="light" size="lg" icon={ArrowRight}>
                {t('footer.sendFeedback')}
              </Button>
              <Button
                href="https://wa.me/255675788310"
                target="_blank"
                rel="noopener noreferrer"
                variant="outline-light"
                size="lg"
                icon={MessageCircle}
                iconPosition="left"
              >
                +255 675 788 310
              </Button>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Ocean-Teal Gallery Footer */}
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-5 lg:col-span-4">
            <Link to="/" className="inline-block">
              <BrandLogo showTagline tone="light" size="md" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ivory/75">
              {t('hero.description')}
            </p>
            <p className="text-xs leading-relaxed text-sandstone/90">
              Unguja (Kaskazini Unguja, Kusini Unguja, Mjini Magharibi) &amp; Pemba
              (Kaskazini Pemba, Kusini Pemba).
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-sandstone">
              {t('footer.navigation')}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-ivory/80 transition-colors duration-200 hover:text-sandstone"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-sandstone">
              {t('footer.collections')}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {collectionLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-ivory/80 transition-colors duration-200 hover:text-sandstone"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 lg:col-span-3">
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-sandstone">
                {t('footer.language')}
              </h3>
              <div className="mt-4">
                <label htmlFor="footer-language-select" className="sr-only">
                  {t('footer.language')}
                </label>
                <div className="relative">
                  <Globe
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-sandstone"
                    aria-hidden="true"
                  />
                  <select
                    id="footer-language-select"
                    value={languageCode}
                    onChange={(e) => setLanguageCode(e.target.value)}
                    className="min-h-[44px] w-full rounded-full border border-sandstone/35 bg-charcoal-soft py-2 pr-4 pl-10 text-sm text-ivory transition-colors hover:border-sandstone"
                  >
                    {supportedLanguages.map((lang) => (
                      <option key={lang.code} value={lang.code} className="bg-charcoal text-ivory">
                        {lang.label} ({lang.nativeLabel})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-sandstone/25 bg-charcoal-soft/75 p-4 text-xs leading-relaxed text-ivory/80">
              <p className="font-medium text-ivory">{t('footer.directChat')}</p>
              <a
                href="https://wa.me/255675788310"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-sandstone transition-colors hover:text-ivory"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>+255 675 788 310</span>
              </a>
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-sandstone/15">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs text-ivory/70 sm:flex-row">
          <p>&copy; {currentYear} Zanzibar Historical Atlas.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link to="/privacy-policy" className="transition-colors hover:text-sandstone">
              {t('footer.privacy')}
            </Link>
            <Link to="/terms" className="transition-colors hover:text-sandstone">
              {t('footer.terms')}
            </Link>
            <Link to="/feedback" className="transition-colors hover:text-sandstone">
              {t('footer.feedback')}
            </Link>
            <Link to="/login" className="transition-colors hover:text-sandstone">
              {t('pages.signIn')}
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
