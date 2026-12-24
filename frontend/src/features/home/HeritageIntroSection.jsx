import { BookOpen, Landmark, MapPin } from 'lucide-react';
import { ImageReveal, Reveal } from '../../components/animations/MotionPrimitives';
import { Container } from '../../components/common/Container';
import { EditorialImage } from '../../components/common/EditorialImage';
import { useLanguage } from '../../context/LanguageContext';
import { HERITAGE_MARQUEE_ITEMS, VERIFIED_MEDIA } from '../../data/homeData';

/**
 * Editorial kinetic ribbon + Section 2: Introduction to Zanzibar's heritage.
 */
export function HeritageIntroSection() {
  const { t } = useLanguage();
  const calligraphyPhoto = VERIFIED_MEDIA.kizimkaziCalligraphy;
  const facadePhoto = VERIFIED_MEDIA.stoneTownFacade;

  return (
    <>
      {/* Continuous Editorial Heritage Ribbon */}
      <div
        className="overflow-hidden border-y border-sandstone/25 bg-ocean-gallery py-4.5 text-ivory"
        aria-hidden="true"
      >
        <div className="animate-marquee">
          {[0, 1].map((loopIndex) => (
            <div key={loopIndex} className="flex shrink-0 items-center">
              {HERITAGE_MARQUEE_ITEMS.map((item, idx) => (
                <span
                  key={`${loopIndex}-${idx}`}
                  className="inline-flex items-center gap-6 px-6 text-sm tracking-[0.14em] uppercase text-ivory/85 sm:text-base"
                >
                  <span className={idx % 2 === 1 ? 'font-editorial italic normal-case text-sandstone text-lg sm:text-xl' : ''}>
                    {item}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-gold/80" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Introduction to Zanzibar's Heritage */}
      <section id="heritage-intro" className="py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Narrative */}
            <Reveal className="space-y-6 lg:col-span-6">
              <p className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-heritage">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <span>{t('home.heritageEyebrow')}</span>
              </p>

              <h2 className="font-editorial text-3xl font-medium leading-[1.12] text-charcoal sm:text-4xl lg:text-[3rem]">
                {t('home.heritageTitle1')}{' '}
                <span className="italic text-heritage">{t('home.heritageTitle2')}</span>
              </h2>

              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                {t('home.heritageP1')}
              </p>

              <p className="text-base leading-relaxed text-ink-muted">
                {t('home.heritageP2')}
              </p>

              <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
                <div className="rounded-[22px] bg-soft-white p-5 shadow-[0_14px_34px_-22px_rgba(15,61,62,0.18)] ring-1 ring-border-warm transition-all duration-300 hover:-translate-y-1.5 hover:ring-gold/60">
                  <MapPin className="h-5 w-5 text-terracotta" aria-hidden="true" />
                  <p className="mt-3 font-editorial text-xl font-medium text-charcoal">2 Islands</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    Dedicated coverage of both Unguja and Pemba.
                  </p>
                </div>
                <div className="rounded-[22px] bg-soft-white p-5 shadow-[0_14px_34px_-22px_rgba(15,61,62,0.18)] ring-1 ring-border-warm transition-all duration-300 hover:-translate-y-1.5 hover:ring-gold/60">
                  <Landmark className="h-5 w-5 text-heritage" aria-hidden="true" />
                  <p className="mt-3 font-editorial text-xl font-medium text-charcoal">5 Regions</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    Structured by Zanzibar’s official administrative regions.
                  </p>
                </div>
                <div className="rounded-[22px] bg-soft-white p-5 shadow-[0_14px_34px_-22px_rgba(15,61,62,0.18)] ring-1 ring-border-warm transition-all duration-300 hover:-translate-y-1.5 hover:ring-gold/60">
                  <BookOpen className="h-5 w-5 text-gold" aria-hidden="true" />
                  <p className="mt-3 font-editorial text-xl font-medium text-charcoal">Verified</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    Distinguishing confirmed facts from estimates and oral traditions.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Asymmetric Sculpted Photographic Composition */}
            <div className="grid grid-cols-12 gap-4 sm:gap-5 lg:col-span-6">
              <ImageReveal className="col-span-7 rounded-[28px]">
                <EditorialImage
                  src={calligraphyPhoto.src}
                  alt={calligraphyPhoto.alt}
                  aspect="3/4"
                  caption="Kufic calligraphy at Kizimkazi Dimbani Mosque, Kusini Unguja"
                  attribution={`${calligraphyPhoto.artist} (${calligraphyPhoto.date}, ${calligraphyPhoto.license})`}
                  className="rounded-[28px]"
                />
              </ImageReveal>

              <ImageReveal delay={0.14} className="col-span-5 mt-10 sm:mt-16 rounded-[28px]">
                <EditorialImage
                  src={facadePhoto.src}
                  alt={facadePhoto.alt}
                  aspect="3/4"
                  caption="Historic Stone Town streetscape, Mjini Magharibi"
                  attribution={`${facadePhoto.artist} (${facadePhoto.license})`}
                  className="rounded-[28px]"
                />
              </ImageReveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
