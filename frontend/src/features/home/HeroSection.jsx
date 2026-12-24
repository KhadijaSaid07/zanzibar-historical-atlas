import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Compass } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Container } from '../../components/common/Container';
import { useLanguage } from '../../context/LanguageContext';
import { VERIFIED_MEDIA } from '../../data/homeData';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Section 1: Full-bleed editorial Hero with subtle scroll parallax
 * and refined Zanzibar Historical Atlas typography.
 */
export function HeroSection() {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  const heroImage = VERIFIED_MEDIA.stoneTownPanorama;

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[92svh] w-full items-end overflow-hidden bg-charcoal pt-28 pb-16 sm:pb-24"
    >
      {/* Background Zanzibar Architectural Photograph with subtle parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: imageY, scale: imageScale }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <img
          src={heroImage.src}
          alt={heroImage.alt}
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
        {/* Deep ocean teal to charcoal vignette for crisp ivory legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B2D2E] via-[#0F3D3E]/60 to-[#0F3D3E]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B2D2E]/80 via-[#0F3D3E]/30 to-transparent"
          aria-hidden="true"
        />
      </motion.div>

      {/* Hero Editorial Content */}
      <Container size="wide" className="relative z-10">
        <div className="max-w-4xl">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-sandstone/35 bg-charcoal/45 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.26em] text-sandstone backdrop-blur-md"
          >
            <Compass className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{t('hero.title')}</span>
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            className="mt-6 font-editorial text-4xl font-medium leading-[1.06] tracking-tight text-ivory sm:text-6xl lg:text-[4.5rem]"
          >
            {t('hero.headingLine1')}{' '}
            <span className="block italic text-sandstone">
              {t('hero.headingLine2')}
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: EASE }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg lg:text-[1.15rem]"
          >
            {t('hero.description')}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <Button href="#heritage-intro" variant="light" size="lg" icon={ArrowDown}>
              {t('hero.exploreHistory')}
            </Button>
            <Button to="/historical-sites" variant="outline-light" size="lg" icon={ArrowRight}>
              {t('hero.discoverSites')}
            </Button>
          </motion.div>
        </div>

        {/* Bottom Attribution & Coverage Bar */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-14 flex flex-col justify-between gap-3 border-t border-sandstone/20 pt-5 text-xs text-ivory/70 sm:flex-row sm:items-center"
        >
          <span>Unguja &amp; Pemba - Zanzibar, Tanzania - Five Administrative Regions</span>
          <span>
            Photograph: {heroImage.title} - {heroImage.artist} ({heroImage.date},{' '}
            {heroImage.license})
          </span>
        </motion.div>
      </Container>
    </section>
  );
}
