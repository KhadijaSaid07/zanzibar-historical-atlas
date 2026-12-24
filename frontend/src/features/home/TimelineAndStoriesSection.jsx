import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Calendar, MapPin, User } from 'lucide-react';
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../../components/animations/MotionPrimitives';
import { Button } from '../../components/common/Button';
import { Container } from '../../components/common/Container';
import { SectionHeading } from '../../components/common/SectionHeading';
import { UncertaintyBadge } from '../../components/common/UncertaintyBadge';
import { useLanguage } from '../../context/LanguageContext';
import {
  EVENTS_PREVIEW,
  PERSONALITIES_PREVIEW,
  TIMELINE_PREVIEW,
} from '../../data/homeData';

/**
 * Sections 6, 7, and 8:
 * - Historical timeline preview (dark museum-gallery band)
 * - Historical personalities
 * - Important historical events
 */
export function TimelineAndStoriesSection() {
  const { t } = useLanguage();
  return (
    <>
      {/* Section 6: Historical Timeline Preview (Ocean Teal Gallery Contrast) */}
      <section className="bg-ocean-gallery py-22 text-ivory sm:py-28">
        <Container>
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-gold">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <span>{t('home.timelineEyebrow')}</span>
              </p>
              <h2 className="font-editorial text-3xl font-medium leading-[1.12] text-ivory sm:text-4xl lg:text-[2.85rem]">
                {t('home.timelineTitle1')}{' '}
                <span className="italic text-sandstone">{t('home.timelineTitle2')}</span>
              </h2>
              <p className="text-base leading-relaxed text-ivory/75">
                {t('home.timelineDesc')}
              </p>
            </div>

            <Button to="/timeline" variant="outline-light" size="md" icon={ArrowRight}>
              {t('home.timelineAction')}
            </Button>
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TIMELINE_PREVIEW.map((entry, idx) => (
              <StaggerItem key={entry.title}>
                <article className="flex h-full flex-col justify-between rounded-[24px] border border-sandstone/25 bg-charcoal-soft/75 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-sandstone hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)]">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-editorial text-2xl font-medium text-sandstone">
                        {entry.date}
                      </span>
                      <span className="text-xs font-mono text-ivory/40">0{idx + 1}</span>
                    </div>
                    <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
                      {entry.period}
                    </p>
                    <h3 className="mt-4 font-editorial text-xl font-medium leading-snug text-ivory">
                      {entry.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ivory/75">{entry.summary}</p>
                  </div>

                  <div className="mt-6 border-t border-sandstone/15 pt-4">
                    <span className="inline-block rounded-full border border-sandstone/30 px-2.5 py-0.5 text-[11px] text-sandstone">
                      {entry.status === 'confirmed' ? 'Confirmed' : 'Estimated'}
                    </span>
                    <p className="mt-2 text-[11px] text-ivory/55">Source: {entry.source}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Section 7: Historical Personalities */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t('home.peopleEyebrow')}
              title={t('home.peopleTitle')}
              description={t('home.peopleDesc')}
              actionLabel={t('home.peopleAction')}
              actionTo="/personalities"
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PERSONALITIES_PREVIEW.map((person) => (
              <StaggerItem key={person.id}>
                <article className="group flex h-full flex-col justify-between rounded-[26px] bg-soft-white p-7 shadow-[0_14px_38px_-24px_rgba(15,61,62,0.16)] ring-1 ring-border-warm transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_26px_54px_-22px_rgba(15,61,62,0.26)] hover:ring-gold/55">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-tinted text-heritage">
                        <User className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <UncertaintyBadge status={person.status} />
                    </div>

                    <p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-heritage">
                      {person.role}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-2xl font-medium text-charcoal group-hover:text-heritage">
                      {person.name}
                    </h3>
                    <p className="mt-1 text-xs text-olive">{person.lifespan}</p>
                    <p className="mt-4 text-sm leading-relaxed text-ink-muted">{person.summary}</p>
                  </div>

                  <div className="mt-6 border-t border-border-warm pt-4">
                    <Link
                      to="/personalities"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-colors hover:text-heritage"
                    >
                      <span>Read Profile</span>
                      <ArrowUpRight className="h-4 w-4 text-heritage transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Section 8: Important Historical Events */}
      <section className="border-y border-border-warm bg-soft-white py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t('home.eventsEyebrow')}
              title={t('home.eventsTitle')}
              description={t('home.eventsDesc')}
              actionLabel={t('home.eventsAction')}
              actionTo="/events"
            />
          </Reveal>

          <div className="mt-10 divide-y divide-border-warm">
            {EVENTS_PREVIEW.map((event) => (
              <Reveal key={event.id}>
                <Link
                  to="/events"
                  className="group grid grid-cols-1 gap-4 py-7 transition-all duration-300 hover:translate-x-1.5 hover:bg-surface-tinted/75 sm:px-5 md:grid-cols-12 md:items-center md:gap-6 rounded-2xl"
                >
                  <div className="md:col-span-3">
                    <span className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-heritage sm:text-2xl">
                      <Calendar className="h-4 w-4 text-gold" aria-hidden="true" />
                      <span>{event.date}</span>
                    </span>
                    <div className="mt-2 flex items-center gap-2">
                      <UncertaintyBadge status={event.status} />
                    </div>
                  </div>

                  <div className="md:col-span-7">
                    <h3 className="font-editorial text-xl font-medium text-charcoal transition-colors group-hover:text-heritage sm:text-2xl">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{event.summary}</p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-olive">
                      <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>
                        {event.island} · {event.region}
                      </span>
                    </p>
                  </div>

                  <div className="flex md:col-span-2 md:justify-end">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-strong text-charcoal transition-all duration-300 group-hover:border-heritage group-hover:bg-heritage group-hover:text-soft-white">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
