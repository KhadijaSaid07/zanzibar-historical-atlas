import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Search, User } from 'lucide-react';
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
import { PERSONALITY_CATEGORIES } from '../data/personalitiesData';
import { filterPersonalities } from '../services/personalitiesService';

/**
 * Module 6: Historical Personalities listing page.
 */
export function PersonalitiesPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();

  const people = useMemo(
    () => filterPersonalities({ search, category }),
    [search, category]
  );

  return (
    <PageTransition>
      <section className="bg-coastal-mist pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t('home.peopleEyebrow')}
              title={t('pages.personalitiesTitle')}
              description={t('pages.personalitiesDesc')}
              as="h1"
            />
          </Reveal>

          <Reveal delay={0.1} className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 max-w-xl">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-olive"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or role..."
                aria-label="Search historical personalities"
                className="min-h-[48px] w-full rounded-full border border-border-strong bg-soft-white py-2.5 pr-4 pl-11 text-sm text-charcoal placeholder:text-ink-subtle"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {['all', ...PERSONALITY_CATEGORIES].map((cat) => {
                const isActive = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`relative min-h-[42px] rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm cursor-pointer ${
                      isActive
                        ? 'text-soft-white'
                        : 'bg-soft-white text-charcoal ring-1 ring-border-warm hover:bg-surface-tinted'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="personality-cat-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-charcoal"
                      />
                    )}
                    <span className="relative z-10">{cat === 'all' ? 'All' : cat}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          {people.length === 0 ? (
            <EmptyState
              icon={User}
              title="No matching personalities found"
              description="Try another name or select All categories to browse everyone."
              actionLabel="Reset Search"
              onAction={() => {
                setSearch('');
                setCategory('all');
              }}
            />
          ) : (
            <StaggerGroup className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {people.map((person) => (
                <StaggerItem key={person.id}>
                  <motion.article
                    whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.01 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className="group flex h-full flex-col justify-between rounded-[26px] bg-soft-white p-7 shadow-[0_14px_38px_-24px_rgba(15,61,62,0.16)] ring-1 ring-border-warm transition-shadow hover:shadow-[0_26px_54px_-22px_rgba(15,61,62,0.28)] hover:ring-gold/60"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-tinted text-heritage">
                          <User className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <UncertaintyBadge status={person.dateUncertainty} />
                      </div>

                      <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                        {person.category}
                      </p>

                      <h2 className="mt-1.5 font-editorial text-2xl font-medium text-charcoal group-hover:text-terracotta">
                        <Link to={`/personalities/${person.slug}`}>{person.fullName}</Link>
                      </h2>

                      {person.alternativeNames.length > 0 && (
                        <p className="mt-1 text-xs text-olive">
                          Also known as: {person.alternativeNames.join(', ')}
                        </p>
                      )}

                      <p className="mt-2 text-xs font-medium text-heritage">
                        {person.historicalRole}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                        {person.shortIntroduction}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-border-warm pt-4">
                      <span className="text-xs text-olive">{person.historicalPeriod}</span>
                      <Link
                        to={`/personalities/${person.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-colors group-hover:text-terracotta"
                      >
                        <span>Read Profile</span>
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
