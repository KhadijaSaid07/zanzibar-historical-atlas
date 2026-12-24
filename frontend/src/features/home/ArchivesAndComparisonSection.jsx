import { useState } from 'react';
import {
  ArrowRight,
  AudioLines,
  BookMarked,
  MoveHorizontal,
  Users,
} from 'lucide-react';
import {
  ImageReveal,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../../components/animations/MotionPrimitives';
import { Button } from '../../components/common/Button';
import { Container } from '../../components/common/Container';
import { SectionHeading } from '../../components/common/SectionHeading';
import { useLanguage } from '../../context/LanguageContext';
import { ARCHIVE_PREVIEW_ITEMS, VERIFIED_MEDIA } from '../../data/homeData';

/**
 * Sections 9, 10, 11, and 12:
 * - Historical photographs and archives
 * - Then and Now interactive comparison preview
 * - Audio storytelling preview
 * - Community contributions
 */
export function ArchivesAndComparisonSection() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const { t } = useLanguage();

  const thenPhoto = VERIFIED_MEDIA.oldFortHistorical1920;
  const nowPhoto = VERIFIED_MEDIA.oldFortCourtyard;

  return (
    <>
      {/* Section 9: Historical Photographs & Digital Archives */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t('home.archivesEyebrow')}
              title={t('home.archivesTitle')}
              description={t('home.archivesDesc')}
              actionLabel={t('home.archivesAction')}
              actionTo="/archives"
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ARCHIVE_PREVIEW_ITEMS.map((item) => (
              <StaggerItem key={item.id}>
                <figure className="group m-0 flex h-full flex-col overflow-hidden rounded-[24px] bg-soft-white p-3 shadow-[0_14px_38px_-24px_rgba(15,61,62,0.16)] ring-1 ring-border-warm transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_26px_54px_-22px_rgba(15,61,62,0.26)] hover:ring-gold/55">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-surface-tinted">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  </div>
                  <figcaption className="flex flex-1 flex-col px-2.5 pt-4 pb-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-heritage">
                      <span>{item.type}</span>
                      <span className="font-mono text-olive">{item.year}</span>
                    </div>
                    <h3 className="mt-2 font-editorial text-lg font-medium leading-snug text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-auto pt-3 text-[11px] text-ink-muted">
                      {item.creator} · {item.license}
                    </p>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Section 10: Then and Now Interactive Preview */}
      <section className="bg-coastal-mist py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="space-y-5 lg:col-span-5">
              <p className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-heritage">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <span>{t('home.thenNowEyebrow')}</span>
              </p>
              <h2 className="font-editorial text-3xl font-medium leading-[1.12] text-charcoal sm:text-4xl">
                {t('home.thenNowTitle1')}{' '}
                <span className="italic text-heritage">{t('home.thenNowTitle2')}</span>
              </h2>
              <p className="text-base leading-relaxed text-ink-muted">
                {t('home.thenNowDesc')}
              </p>

              <div className="space-y-2 rounded-[20px] bg-soft-white p-5 text-xs leading-relaxed text-ink-muted ring-1 ring-border-warm">
                <p>
                  <strong className="text-charcoal">Then (1920):</strong> {thenPhoto.title} -{' '}
                  {thenPhoto.artist} ({thenPhoto.license})
                </p>
                <p>
                  <strong className="text-charcoal">Now (2021):</strong> {nowPhoto.title} -{' '}
                  {nowPhoto.artist} ({nowPhoto.license})
                </p>
              </div>

              <div className="pt-2">
                <Button to="/then-and-now" variant="primary" icon={ArrowRight}>
                  {t('home.thenNowAction')}
                </Button>
              </div>
            </Reveal>

            <ImageReveal className="rounded-[28px] lg:col-span-7">
              <div className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-[28px] bg-charcoal shadow-[0_24px_56px_-22px_rgba(36,35,31,0.34)]">
                {/* Present-day base layer */}
                <img
                  src={nowPhoto.src}
                  alt={nowPhoto.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />

                {/* Historical clipped overlay */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  <img
                    src={thenPhoto.src}
                    alt={thenPhoto.alt}
                    loading="lazy"
                    className="h-full w-full object-cover sepia-[0.18]"
                  />
                </div>

                {/* Vertical divider & handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-ivory shadow-md"
                  style={{ left: `${sliderPosition}%` }}
                  aria-hidden="true"
                >
                  <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-sandstone bg-ivory text-charcoal shadow-lg">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>

                {/* Corner era pills */}
                <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-charcoal/80 px-3 py-1 text-xs font-medium text-ivory backdrop-blur-xs">
                  Then · 1920
                </span>
                <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-charcoal/80 px-3 py-1 text-xs font-medium text-ivory backdrop-blur-xs">
                  Now · 2021
                </span>

                {/* Accessible interactive range control */}
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  aria-label="Compare 1920 historical photograph with present-day photograph of the Old Fort"
                  className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>
            </ImageReveal>
          </div>
        </Container>
      </section>

      {/* Section 11 (Audio Storytelling Preview) & Section 12 (Community Contributions) */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {/* Section 11: Audio Storytelling Preview */}
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-[32px] bg-soft-white p-8 shadow-[0_18px_46px_-26px_rgba(36,35,31,0.18)] sm:p-10">
                <div className="space-y-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-tinted text-heritage">
                    <AudioLines className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-heritage">
                    {t('home.audioEyebrow')}
                  </p>
                  <h2 className="font-editorial text-3xl font-medium leading-tight text-charcoal">
                    {t('home.audioTitle')}
                  </h2>
                  <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                    {t('home.audioDesc')}
                  </p>
                  <div className="flex items-center gap-3 rounded-2xl bg-ivory px-4 py-3 text-xs text-ink-muted">
                    <BookMarked className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>
                      Explore narrated historical stories and full written transcripts from Unguja
                      and Pemba.
                    </span>
                  </div>
                </div>

                <div className="mt-8">
                  <Button to="/audio-stories" variant="secondary" icon={ArrowRight}>
                    {t('home.audioAction')}
                  </Button>
                </div>
              </div>
            </Reveal>

            {/* Section 12: Community Contributions */}
            <Reveal delay={0.1}>
              <div className="flex h-full flex-col justify-between rounded-[32px] bg-ocean-gallery p-8 text-ivory shadow-[0_24px_56px_-24px_rgba(15,61,62,0.45)] sm:p-10">
                <div className="space-y-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-charcoal-soft text-gold">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
                    {t('home.contribEyebrow')}
                  </p>
                  <h2 className="font-editorial text-3xl font-medium leading-tight text-ivory">
                    {t('home.contribTitle')}
                  </h2>
                  <p className="text-sm leading-relaxed text-ivory/80 sm:text-base">
                    {t('home.contribDesc')}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button to="/contribute" variant="light" icon={ArrowRight}>
                    {t('home.contribAction')}
                  </Button>
                  <Button to="/about" variant="outline-light">
                    Our Verification Approach
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
