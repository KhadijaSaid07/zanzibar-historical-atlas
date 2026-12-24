import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Calendar, History, MapPin, Users } from 'lucide-react';
import { PageTransition, Reveal } from '../components/animations/MotionPrimitives';
import { Container } from '../components/common/Container';
import { EmptyState } from '../components/common/EmptyState';
import { SectionHeading } from '../components/common/SectionHeading';
import { UncertaintyBadge } from '../components/common/UncertaintyBadge';
import { useLanguage } from '../context/LanguageContext';
import { filterTimelineEntries, getTimelinePeriods } from '../services/timelineService';

/**
 * Module 5: Interactive Historical Timeline.
 */
export function TimelinePage() {
  const periods = getTimelinePeriods();
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();

  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [selectedIsland, setSelectedIsland] = useState('all');
  const [order, setOrder] = useState('asc');

  const entries = useMemo(
    () =>
      filterTimelineEntries({
        periodId: selectedPeriod,
        island: selectedIsland,
        order,
      }),
    [selectedPeriod, selectedIsland, order]
  );

  const activePeriodObj = periods.find((p) => p.id === selectedPeriod);

  return (
    <PageTransition>
      {/* Header & Period Controls */}
      <section className="bg-coastal-mist pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t('home.timelineEyebrow')}
              title={t('pages.timelineTitle')}
              description={t('pages.timelineDesc')}
              as="h1"
            />
          </Reveal>

          <Reveal delay={0.1} className="mt-8 space-y-4">
            {/* Period Filter Pills */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedPeriod('all')}
                className={`relative min-h-[42px] rounded-full px-4.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  selectedPeriod === 'all'
                    ? 'text-soft-white'
                    : 'bg-soft-white text-charcoal ring-1 ring-border-warm hover:bg-surface-tinted'
                }`}
              >
                {selectedPeriod === 'all' && (
                  <motion.span
                    layoutId="timeline-period-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-charcoal"
                  />
                )}
                <span className="relative z-10">All Periods</span>
              </button>

              {periods.map((period) => {
                const isActive = selectedPeriod === period.id;
                return (
                  <button
                    key={period.id}
                    type="button"
                    onClick={() => setSelectedPeriod(period.id)}
                    className={`relative min-h-[42px] rounded-full px-4.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'text-soft-white'
                        : 'bg-soft-white text-charcoal ring-1 ring-border-warm hover:bg-surface-tinted'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="timeline-period-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-charcoal"
                      />
                    )}
                    <span className="relative z-10">{period.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Island & Order Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-soft-white p-4 ring-1 ring-border-warm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-olive">
                  Island:
                </span>
                {['all', 'Unguja', 'Pemba'].map((isl) => (
                  <button
                    key={isl}
                    type="button"
                    onClick={() => setSelectedIsland(isl)}
                    className={`min-h-[36px] rounded-full px-3.5 text-xs font-medium transition-colors cursor-pointer ${
                      selectedIsland === isl
                        ? 'bg-heritage text-soft-white'
                        : 'bg-ivory text-charcoal hover:bg-surface-tinted'
                    }`}
                  >
                    {isl === 'all' ? 'All Islands' : isl}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="timeline-order" className="text-xs font-medium text-olive">
                  Order:
                </label>
                <select
                  id="timeline-order"
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                  className="min-h-[38px] rounded-full border border-border-strong bg-ivory px-3.5 text-xs font-medium text-charcoal"
                >
                  <option value="asc">Oldest First</option>
                  <option value="desc">Newest First</option>
                </select>
              </div>
            </div>

            {activePeriodObj && (
              <div className="rounded-2xl bg-ocean-gallery px-6 py-4 text-ivory">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sandstone">
                  {activePeriodObj.span}
                </p>
                <p className="mt-1 text-sm text-ivory/90">{activePeriodObj.summary}</p>
              </div>
            )}
          </Reveal>
        </Container>
      </section>

      {/* Vertical Timeline List */}
      <section className="py-14 sm:py-20">
        <Container size="narrow">
          {entries.length === 0 ? (
            <EmptyState
              icon={History}
              title="No timeline entries for this filter"
              description="Try choosing All Periods or All Islands to view the full chronological history of Unguja and Pemba."
              actionLabel="Show All Entries"
              onAction={() => {
                setSelectedPeriod('all');
                setSelectedIsland('all');
              }}
            />
          ) : (
            <div className="relative space-y-8 pl-7 sm:pl-10">
              {/* Vertical Gold Spine */}
              <div
                className="absolute top-2 bottom-2 left-2.5 w-0.5 bg-gradient-to-b from-gold via-border-strong to-gold/40 sm:left-3.5"
                aria-hidden="true"
              />

              {entries.map((entry, index) => (
                <Reveal key={entry.id} delay={Math.min(index * 0.05, 0.25)}>
                  <motion.article
                    whileHover={prefersReducedMotion ? undefined : { x: 6 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="relative rounded-[26px] bg-soft-white p-6 shadow-[0_14px_38px_-24px_rgba(15,61,62,0.16)] ring-1 ring-border-warm transition-shadow hover:shadow-[0_24px_50px_-24px_rgba(15,61,62,0.26)] hover:ring-gold/60 sm:p-8"
                  >
                    {/* Timeline Node Dot */}
                    <span
                      className="absolute top-7 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-soft-white bg-terracotta shadow-sm sm:-left-[33px]"
                      aria-hidden="true"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-heritage sm:text-2xl">
                        <Calendar className="h-4.5 w-4.5 text-gold" aria-hidden="true" />
                        <span>{entry.dateDisplay}</span>
                      </span>
                      <UncertaintyBadge status={entry.uncertaintyStatus} />
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-olive">
                      <span className="font-semibold uppercase tracking-[0.14em] text-terracotta">
                        {entry.periodName}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>
                          {entry.island} - {entry.region}
                        </span>
                      </span>
                    </div>

                    <h2 className="mt-3 font-editorial text-2xl font-medium text-charcoal">
                      {entry.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {entry.description}
                    </p>

                    {/* Related Sites & Personalities */}
                    <div className="mt-5 flex flex-wrap gap-3 border-t border-border-warm pt-4">
                      {entry.relatedSites.map((site) => (
                        <Link
                          key={site.slug}
                          to={`/historical-sites/${site.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface-tinted px-3.5 py-1.5 text-xs font-medium text-charcoal transition-colors hover:bg-charcoal hover:text-soft-white"
                        >
                          <span>{site.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ))}

                      {entry.relatedPersonalities.map((person) => (
                        <span
                          key={person}
                          className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3.5 py-1.5 text-xs text-ink-muted ring-1 ring-border-warm"
                        >
                          <Users className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          <span>{person}</span>
                        </span>
                      ))}
                    </div>

                    {/* Source Reference */}
                    {entry.references.length > 0 && (
                      <div className="mt-4 flex items-start gap-2 text-xs text-olive">
                        <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                        <span>
                          Source: {entry.references[0].title} - {entry.references[0].author} (
                          {entry.references[0].year})
                        </span>
                      </div>
                    )}
                  </motion.article>
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </section>
    </PageTransition>
  );
}
