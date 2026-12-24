import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Camera, MapPin, ShieldCheck } from 'lucide-react';
import { PageTransition, Reveal } from '../components/animations/MotionPrimitives';
import { Button } from '../components/common/Button';
import { ComparisonSlider } from '../components/common/ComparisonSlider';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { THEN_AND_NOW_COMPARISONS } from '../data/thenAndNowData';

/**
 * Module 9: Then and Now interactive photograph comparison page.
 */
export function ThenAndNowPage() {
  const [activeId, setActiveId] = useState(THEN_AND_NOW_COMPARISONS[0].id);
  const { t } = useLanguage();
  const activeComparison =
    THEN_AND_NOW_COMPARISONS.find((item) => item.id === activeId) || THEN_AND_NOW_COMPARISONS[0];

  return (
    <PageTransition>
      {/* Header & Comparison Selector */}
      <section className="bg-coastal-mist pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t('home.thenNowEyebrow')}
              title={t('pages.thenNowTitle')}
              description={t('pages.thenNowDesc')}
              as="h1"
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-8 flex flex-wrap gap-3">
            {THEN_AND_NOW_COMPARISONS.map((item) => {
              const isSelected = item.id === activeComparison.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`min-h-[44px] rounded-full px-5 py-2 text-sm font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-charcoal text-soft-white shadow-sm ring-2 ring-gold'
                      : 'bg-soft-white text-charcoal ring-1 ring-border-warm hover:bg-surface-tinted'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </Reveal>
        </Container>
      </section>

      {/* Active Comparison Showcase */}
      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Slider */}
            <div className="lg:col-span-7">
              <ComparisonSlider
                key={activeComparison.id}
                thenImage={activeComparison.thenPhoto}
                nowImage={activeComparison.nowPhoto}
                thenLabel={`Then - ${activeComparison.thenDate}`}
                nowLabel={`Now - ${activeComparison.nowDate}`}
                title={activeComparison.title}
              />
              <p className="mt-3 text-center text-xs text-olive">
                Drag the handle or use left/right arrow keys to compare.
              </p>
            </div>

            {/* Metadata & Background */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-[26px] bg-soft-white p-6 shadow-[0_14px_38px_-24px_rgba(15,61,62,0.16)] ring-1 ring-border-warm sm:p-7">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
                  <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>
                    {activeComparison.island} - {activeComparison.region}
                  </span>
                </p>

                <h2 className="mt-2 font-editorial text-3xl font-medium text-charcoal">
                  {activeComparison.title}
                </h2>
                <p className="mt-1 text-xs text-olive">{activeComparison.locality}</p>

                <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {activeComparison.background}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-ivory p-4 text-xs">
                    <p className="inline-flex items-center gap-1.5 font-semibold text-charcoal">
                      <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>Historical Photo</span>
                    </p>
                    <p className="mt-1 text-ink-muted">Date: {activeComparison.thenDate}</p>
                    <p className="mt-0.5 text-ink-muted">
                      Creator: {activeComparison.thenPhoto.artist}
                    </p>
                    <p className="mt-0.5 text-olive">
                      Source: {activeComparison.thenPhoto.source}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-ivory p-4 text-xs">
                    <p className="inline-flex items-center gap-1.5 font-semibold text-charcoal">
                      <Camera className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>Present-Day Photo</span>
                    </p>
                    <p className="mt-1 text-ink-muted">Date: {activeComparison.nowDate}</p>
                    <p className="mt-0.5 text-ink-muted">
                      Photographer: {activeComparison.nowPhoto.artist}
                    </p>
                    <p className="mt-0.5 text-olive">
                      Source: {activeComparison.nowPhoto.source}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-surface-tinted p-4 text-xs text-ink-muted">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-heritage" aria-hidden="true" />
                  <p>{activeComparison.usageRights}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to={`/historical-sites/${activeComparison.relatedSiteSlug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4.5 py-2.5 text-xs font-medium text-soft-white hover:bg-heritage"
                  >
                    <span>View Site Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="rounded-[24px] bg-ocean-gallery p-6 text-ivory">
                <h3 className="font-editorial text-xl font-medium text-ivory">
                  Have a Matched Historical &amp; Modern Photo?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ivory/80">
                  We only publish genuine comparisons of the same location. Share verified
                  historical photographs from Unguja or Pemba to expand this collection.
                </p>
                <div className="mt-4">
                  <Button to="/contribute" variant="light" size="sm">
                    Contribute a Photograph
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
