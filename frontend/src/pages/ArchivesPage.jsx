import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Archive,
  ArrowUpRight,
  ExternalLink,
  Lock,
  MapPin,
  RotateCcw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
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
import { ARCHIVE_MATERIAL_TYPES } from '../data/archivesData';
import { ISLAND_ALL, ISLANDS, getRegionsByIsland } from '../data/regions';
import { filterArchiveItems } from '../services/archivesService';

/**
 * Module 8: Digital Archives page with search, filters, attribution details,
 * and respectful licence/permission controls.
 */
export function ArchivesPage() {
  const [search, setSearch] = useState('');
  const [materialType, setMaterialType] = useState('all');
  const [island, setIsland] = useState(ISLAND_ALL);
  const [region, setRegion] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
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
    setMaterialType('all');
    setIsland(ISLAND_ALL);
    setRegion('all');
  };

  const hasFilters =
    search.trim() !== '' || materialType !== 'all' || island !== ISLAND_ALL || region !== 'all';

  const items = useMemo(
    () => filterArchiveItems({ search, materialType, island, region }),
    [search, materialType, island, region]
  );

  return (
    <PageTransition>
      {/* Header & Filters */}
      <section className="bg-coastal-mist pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t('home.archivesEyebrow')}
              title={t('pages.archivesTitle')}
              description={t('pages.archivesDesc')}
              as="h1"
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-8 rounded-[28px] bg-soft-white p-5 shadow-[0_18px_46px_-26px_rgba(15,61,62,0.18)] ring-1 ring-border-warm sm:p-7">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="archive-search" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                  Search Archive
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-olive" aria-hidden="true" />
                  <input
                    id="archive-search"
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Title, creator, year..."
                    className="min-h-[44px] w-full rounded-2xl border border-border-strong bg-ivory py-2 pr-3 pl-10 text-sm text-charcoal"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="archive-type" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                  Material Type
                </label>
                <select
                  id="archive-type"
                  value={materialType}
                  onChange={(e) => setMaterialType(e.target.value)}
                  className="min-h-[44px] w-full rounded-2xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
                >
                  <option value="all">All Material Types</option>
                  {ARCHIVE_MATERIAL_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="archive-island" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                  Island
                </label>
                <select
                  id="archive-island"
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
                <label htmlFor="archive-region" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                  Region
                </label>
                <select
                  id="archive-region"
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
                Showing <strong className="text-charcoal">{items.length}</strong>{' '}
                {items.length === 1 ? 'archive record' : 'archive records'}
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

      {/* Archive Grid */}
      <section className="py-14 sm:py-20">
        <Container>
          {items.length === 0 ? (
            <EmptyState
              icon={Archive}
              title="No archive records match your filter"
              description="Additional manuscripts, maps, newspapers, and audio items will be published once verified and cleared for archival use."
              actionLabel="Show All Archive Items"
              onAction={handleReset}
            />
          ) : (
            <StaggerGroup className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <StaggerItem key={item.id}>
                  <motion.article
                    whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.01 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className="group flex h-full flex-col overflow-hidden rounded-[26px] bg-soft-white p-3.5 shadow-[0_14px_38px_-24px_rgba(15,61,62,0.16)] ring-1 ring-border-warm transition-shadow hover:shadow-[0_26px_54px_-22px_rgba(15,61,62,0.28)] hover:ring-gold/60"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="block w-full overflow-hidden rounded-[20px] bg-surface-tinted text-left cursor-pointer"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={item.media.src}
                          alt={item.media.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                      </div>
                    </button>

                    <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                          {item.materialType}
                        </span>
                        <UncertaintyBadge status={item.dateUncertainty} />
                      </div>

                      <h2 className="mt-2 font-editorial text-xl font-medium text-charcoal group-hover:text-terracotta">
                        <button
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          className="text-left cursor-pointer"
                        >
                          {item.title}
                        </button>
                      </h2>

                      <p className="mt-1.5 text-xs text-olive">
                        {item.creationDate} - {item.creator}
                      </p>

                      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>

                      <div className="mt-4 flex items-center justify-between border-t border-border-warm pt-3.5 text-xs">
                        <span className="inline-flex items-center gap-1 text-olive">
                          <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          <span>{item.licence}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          className="inline-flex items-center gap-1 font-medium text-charcoal hover:text-terracotta cursor-pointer"
                        >
                          <span>Inspect</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </Container>
      </section>

      {/* Archive Record Inspection Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-charcoal/70 backdrop-blur-xs"
            />

            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] bg-soft-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
                    {selectedItem.materialType}
                  </span>
                  <h2 className="mt-1 font-editorial text-2xl font-medium text-charcoal sm:text-3xl">
                    {selectedItem.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close archive record"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-tinted text-charcoal hover:bg-charcoal hover:text-soft-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl bg-surface-tinted">
                <img
                  src={selectedItem.media.src}
                  alt={selectedItem.media.alt}
                  className="max-h-[420px] w-full object-contain bg-charcoal/5"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                {selectedItem.description}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-3 rounded-2xl bg-ivory p-5 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-olive">Creator / Institution</dt>
                  <dd className="mt-0.5 font-medium text-charcoal">{selectedItem.creator}</dd>
                </div>
                <div>
                  <dt className="text-olive">Creation Date</dt>
                  <dd className="mt-0.5 font-medium text-charcoal">{selectedItem.creationDate}</dd>
                </div>
                <div>
                  <dt className="text-olive">Original Source</dt>
                  <dd className="mt-0.5 font-medium text-charcoal">{selectedItem.originalSource}</dd>
                </div>
                <div>
                  <dt className="text-olive">Island &amp; Region</dt>
                  <dd className="mt-0.5 inline-flex items-center gap-1 font-medium text-charcoal">
                    <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>
                      {selectedItem.island} - {selectedItem.region}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-olive">Usage Licence</dt>
                  <dd className="mt-0.5 font-medium text-charcoal">{selectedItem.licence}</dd>
                </div>
                <div>
                  <dt className="text-olive">Upload Date</dt>
                  <dd className="mt-0.5 font-medium text-charcoal">{selectedItem.uploadDate}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-olive">Attribution</dt>
                  <dd className="mt-0.5 font-medium text-charcoal">{selectedItem.attribution}</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                {selectedItem.relatedLink && (
                  <Link
                    to={selectedItem.relatedLink.to}
                    onClick={() => setSelectedItem(null)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-surface-tinted px-4 py-2 text-xs font-medium text-charcoal hover:bg-charcoal hover:text-soft-white"
                  >
                    <span>Related: {selectedItem.relatedLink.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}

                {selectedItem.downloadAllowed ? (
                  <a
                    href={selectedItem.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-2 text-xs font-medium text-soft-white hover:bg-heritage"
                  >
                    <span>View Original Source</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-4 py-2 text-xs text-olive ring-1 ring-border-warm">
                    <Lock className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                    <span>Attribution required - view only</span>
                  </span>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
