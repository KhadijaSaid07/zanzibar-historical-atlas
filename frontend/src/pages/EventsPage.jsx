import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Calendar, MapPin, RotateCcw, Search } from 'lucide-react';
import {
  PageTransition,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/animations/MotionPrimitives';
import { Container } from '../components/common/Container';
import { EmptyState } from '../components/common/EmptyState';
import { SectionHeading } from '../components/common/SectionHeading';
import { UncertaintyBadge } from '../components/common/UncertaintyBadge';
import { useLanguage } from '../context/LanguageContext';
import { EVENT_PERIODS } from '../data/eventsData';
import { ISLAND_ALL, ISLANDS, getRegionsByIsland } from '../data/regions';
import { filterEvents } from '../services/eventsService';

/**
 * Module 7: Historical Events listing page with search and period/island/region filters.
 */
export function EventsPage() {
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState('all');
  const [island, setIsland] = useState(ISLAND_ALL);
  const [region, setRegion] = useState('all');
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();

  const availableRegions = getRegionsByIsland(island);

  const handleIslandChange = (nextIsland) => {
    setIsland(nextIsland);
    if (region !== 'all') {
      const validIds = getRegionsByIsland(nextIsland).map((r) => r.id);
      if (!validIds.includes(region)) setRegion('all');
    }
  };

  const handleReset = () => {
    setSearch('');
    setPeriod('all');
    setIsland(ISLAND_ALL);
    setRegion('all');
  };

  const hasFilters =
    search.trim() !== '' || period !== 'all' || island !== ISLAND_ALL || region !== 'all';

  const events = useMemo(
    () => filterEvents({ search, period, island, region }),
    [search, period, island, region]
  );

  return (
    <PageTransition>
      <section className="bg-coastal-mist pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t('home.eventsEyebrow')}
              title={t('pages.eventsTitle')}
              description={t('pages.eventsDesc')}
              as="h1"
            />
          </Reveal>

          <Reveal delay={0.1} className="mt-8 rounded-[28px] bg-soft-white p-5 shadow-[0_18px_46px_-26px_rgba(15,61,62,0.18)] ring-1 ring-border-warm sm:p-7">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="relative md:col-span-2 lg:col-span-1">
                <label htmlFor="events-search" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                  Search
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-olive" aria-hidden="true" />
                  <input
                    id="events-search"
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search events..."
                    className="min-h-[44px] w-full rounded-2xl border border-border-strong bg-ivory py-2 pr-3 pl-10 text-sm text-charcoal"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="events-period" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                  Period
                </label>
                <select
                  id="events-period"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="min-h-[44px] w-full rounded-2xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
                >
                  <option value="all">All Periods</option>
                  {EVENT_PERIODS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="events-island" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                  Island
                </label>
                <select
                  id="events-island"
                  value={island}
                  onChange={(e) => handleIslandChange(e.target.value)}
                  className="min-h-[44px] w-full rounded-2xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
                >
                  <option value={ISLAND_ALL}>All Islands</option>
                  {ISLANDS.map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="events-region" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                  Region
                </label>
                <select
                  id="events-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="min-h-[44px] w-full rounded-2xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
                >
                  <option value="all">All Regions</option>
                  {availableRegions.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border-warm pt-4 text-xs text-ink-muted">
              <span>
                Showing <strong className="text-charcoal">{events.length}</strong>{' '}
                {events.length === 1 ? 'event' : 'events'}
              </span>
              {hasFilters && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface-tinted px-3.5 py-1.5 font-medium text-charcoal hover:bg-charcoal hover:text-soft-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear Filters</span>
                </button>
              )}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          {events.length === 0 ? (
            <EmptyState
              icon={Calendar}
              title="No matching historical events found"
              description="Try clearing a filter to browse all documented events across Unguja and Pemba."
              actionLabel="Reset Filters"
              onAction={handleReset}
            />
          ) : (
            <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {events.map((event) => (
                <StaggerItem key={event.id}>
                  <motion.article
                    whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.01 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className="group flex h-full flex-col justify-between rounded-[26px] bg-soft-white p-7 shadow-[0_14px_38px_-24px_rgba(15,61,62,0.16)] ring-1 ring-border-warm transition-shadow hover:shadow-[0_26px_54px_-22px_rgba(15,61,62,0.26)] hover:ring-gold/60"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-heritage">
                          <Calendar className="h-4 w-4 text-gold" aria-hidden="true" />
                          <span>{event.dateDisplay}</span>
                        </span>
                        <UncertaintyBadge status={event.uncertaintyStatus} />
                      </div>

                      <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                        {event.period}
                      </p>

                      <h2 className="mt-2 font-editorial text-2xl font-medium text-charcoal group-hover:text-terracotta">
                        <Link to={`/events/${event.slug}`}>{event.title}</Link>
                      </h2>

                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-olive">
                        <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>
                          {event.island} - {event.region}
                        </span>
                      </p>

                      <p className="mt-3.5 text-sm leading-relaxed text-ink-muted">
                        {event.detailedDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-border-warm pt-4">
                      <span className="text-xs text-olive">{event.location}</span>
                      <Link
                        to={`/events/${event.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal group-hover:text-terracotta"
                      >
                        <span>Read Full Event</span>
                        <ArrowUpRight className="h-4 w-4 text-terracotta transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </motion.article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </Container>
      </section>
    </PageTransition>
  );
}
