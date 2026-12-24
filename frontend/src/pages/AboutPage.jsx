import { BookOpen, Compass, Eye, Heart, MapPin, ShieldCheck, Target, Users } from 'lucide-react';
import { PageTransition, Reveal } from '../components/animations/MotionPrimitives';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { UncertaintyBadge } from '../components/common/UncertaintyBadge';
import { useLanguage } from '../context/LanguageContext';
import { ISLANDS } from '../data/regions';

const OBJECTIVES = [
  'Document historical sites, personalities, events, photographs, and archives across both Unguja and Pemba.',
  'Organize every place clearly under Zanzibar’s five official administrative regions.',
  'Separate confirmed historical facts from estimates, disputed dates, and oral traditions.',
  'Provide multilingual access in English, Kiswahili, French, Arabic, Urdu, and Turkish.',
  'Welcome community contributions and visitor feedback with administrator review before publication.',
];

/**
 * Module 14: About Zanzibar Historical Atlas page.
 */
export function AboutPage() {
  const { t } = useLanguage();
  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-coastal-mist pt-10 pb-14 sm:pt-14 sm:pb-18">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t('nav.about')}
              title={t('pages.aboutTitle')}
              description={t('pages.aboutDesc')}
              as="h1"
            />
          </Reveal>
        </Container>
      </section>

      {/* Purpose, Vision & Mission */}
      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Reveal>
              <div className="flex h-full flex-col rounded-[26px] bg-soft-white p-7 ring-1 ring-border-warm">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-tinted text-heritage">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-editorial text-2xl font-medium text-charcoal">
                  Project Purpose
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Zanzibar Historical Atlas brings together reliable historical records about
                  Zanzibar’s buildings, archaeological sites, people, events, and archives in one
                  easy-to-use digital museum for students, researchers, residents, and global
                  visitors.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col rounded-[26px] bg-soft-white p-7 ring-1 ring-border-warm">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-tinted text-terracotta">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-editorial text-2xl font-medium text-charcoal">Vision</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  A trusted, accessible, and multilingual digital archive where Zanzibar’s history
                  across Unguja and Pemba is accurately preserved for present and future
                  generations.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="flex h-full flex-col rounded-[26px] bg-ocean-gallery p-7 text-ivory">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-charcoal-soft text-sandstone">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-editorial text-2xl font-medium text-ivory">Mission</h2>
                <p className="mt-3 text-sm leading-relaxed text-ivory/85">
                  To research, verify, organize, and present historical places, personalities,
                  photographs, and oral histories with clear sources, honest date labels, and
                  respect for cultural heritage.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Objectives & Why Preservation Matters */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Reveal className="rounded-[28px] bg-soft-white p-7 ring-1 ring-border-warm sm:p-9 lg:col-span-7">
              <h2 className="font-editorial text-2xl font-medium text-charcoal sm:text-3xl">
                Core Objectives
              </h2>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                {OBJECTIVES.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="rounded-[28px] bg-soft-white p-7 ring-1 ring-border-warm sm:p-9 lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
                <Heart className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Why It Matters</span>
              </span>
              <h2 className="mt-2 font-editorial text-2xl font-medium text-charcoal">
                Preserving Zanzibar’s Heritage
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Coastal weather, urban change, and passing generations put physical monuments and
                oral memory at risk. Digital preservation ensures that historical landmarks,
                photographs, and documented stories remain open for learning even as places change
                over time.
              </p>
            </Reveal>
          </div>

          {/* Coverage of Unguja & Pemba */}
          <div className="mt-12 rounded-[28px] bg-coastal-mist p-7 sm:p-9">
            <h2 className="inline-flex items-center gap-2 font-editorial text-2xl font-medium text-charcoal sm:text-3xl">
              <MapPin className="h-5 w-5 text-gold" aria-hidden="true" />
              <span>Coverage: Unguja and Pemba (Five Regions)</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ink-muted">
              Every historical record is structured by Island, Region, District, and Locality using
              Zanzibar’s five official administrative regions:
            </p>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {ISLANDS.map((island) => (
                <div key={island.id} className="rounded-2xl bg-soft-white p-6 ring-1 ring-border-warm">
                  <h3 className="font-editorial text-xl font-medium text-charcoal">
                    {island.name} ({island.regions.length} Regions)
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                    {island.regions.map((region) => (
                      <li key={region.id} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-heritage" />
                        <span>{region.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Research & Verification Approach */}
          <div className="mt-12 rounded-[28px] bg-soft-white p-7 ring-1 ring-border-warm sm:p-9">
            <h2 className="inline-flex items-center gap-2 font-editorial text-2xl font-medium text-charcoal sm:text-3xl">
              <ShieldCheck className="h-5 w-5 text-heritage" aria-hidden="true" />
              <span>Research &amp; Verification Approach</span>
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Accuracy comes before quantity. We consult authoritative sources such as the UNESCO
              World Heritage Centre, National Museums of Zanzibar, peer-reviewed archaeological
              studies, and public archival collections. Whenever dates or accounts are uncertain,
              we label them clearly instead of guessing:
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <UncertaintyBadge status="confirmed" />
              <UncertaintyBadge status="estimated" />
              <UncertaintyBadge status="disputed" />
              <UncertaintyBadge status="oral_tradition" />
              <UncertaintyBadge status="unknown" />
            </div>
          </div>

          {/* Team & Acknowledgements */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[26px] bg-soft-white p-7 ring-1 ring-border-warm">
              <h3 className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-charcoal">
                <Users className="h-5 w-5 text-gold" aria-hidden="true" />
                <span>Project Team</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Official team member names, roles, and institutional partners will be published
                here once formally supplied.
              </p>
            </div>

            <div className="rounded-[26px] bg-soft-white p-7 ring-1 ring-border-warm">
              <h3 className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-charcoal">
                <BookOpen className="h-5 w-5 text-gold" aria-hidden="true" />
                <span>Acknowledgements</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                We gratefully acknowledge the historians, archaeologists, museum curators,
                Wikimedia Commons photographers, archival institutions, and local communities of
                Unguja and Pemba whose work keeps Zanzibar’s history alive.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/contact" variant="primary">
              Contact Us
            </Button>
            <Button to="/contribute" variant="secondary">
              Contribute Historical Material
            </Button>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
