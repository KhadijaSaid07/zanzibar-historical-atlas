import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar, ChevronRight, Compass, Landmark, MapPin } from 'lucide-react';
import {
  PageTransition,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/animations/MotionPrimitives';
import { HistoricalCard } from '../components/cards/HistoricalCard';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { EditorialImage } from '../components/common/EditorialImage';
import { EmptyState } from '../components/common/EmptyState';
import { SectionHeading } from '../components/common/SectionHeading';
import { UncertaintyBadge } from '../components/common/UncertaintyBadge';
import { useLanguage } from '../context/LanguageContext';
import { getIslandsWithCounts, getRegionsWithDetails } from '../services/regionService';

/**
 * Module 4: Explore by Island and Region.
 * Replaces an interactive map with clear Island -> Region -> Historical Sites navigation.
 */
export function ExploreRegionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();

  const islands = getIslandsWithCounts();

  const initialIsland = searchParams.get('island') || 'unguja';
  const [selectedIslandId, setSelectedIslandId] = useState(
    islands.some((i) => i.id === initialIsland) ? initialIsland : 'unguja'
  );

  const regionsForIsland = getRegionsWithDetails(selectedIslandId);
  const paramRegion = searchParams.get('region');
  const [selectedRegionId, setSelectedRegionId] = useState(
    regionsForIsland.some((r) => r.id === paramRegion)
      ? paramRegion
      : regionsForIsland[0]?.id || ''
  );

  useEffect(() => {
    const valid = regionsForIsland.some((r) => r.id === selectedRegionId);
    if (!valid && regionsForIsland.length > 0) {
      setSelectedRegionId(regionsForIsland[0].id);
    }
  }, [selectedIslandId, regionsForIsland, selectedRegionId]);

  const handleSelectIsland = (islandId) => {
    setSelectedIslandId(islandId);
    const nextRegions = getRegionsWithDetails(islandId);
    const firstRegionId = nextRegions[0]?.id || '';
    setSelectedRegionId(firstRegionId);
    setSearchParams({ island: islandId, region: firstRegionId });
  };

  const handleSelectRegion = (regionId) => {
    setSelectedRegionId(regionId);
    setSearchParams({ island: selectedIslandId, region: regionId });
  };

  const activeIsland = islands.find((i) => i.id === selectedIslandId) || islands[0];
  const activeRegion =
    regionsForIsland.find((r) => r.id === selectedRegionId) || regionsForIsland[0];

  return (
    <PageTransition>
      {/* Header & Two Large Island Visual Sections */}
      <section className="bg-coastal-mist pt-10 pb-16 sm:pt-14 sm:pb-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Unguja & Pemba"
              title={t('pages.regionsTitle')}
              description={t('pages.regionsDesc')}
              as="h1"
            />
          </Reveal>

          {/* Two Large Island Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {islands.map((island) => {
              const isSelected = island.id === selectedIslandId;
              return (
                <motion.button
                  key={island.id}
                  type="button"
                  onClick={() => handleSelectIsland(island.id)}
                  whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.01 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  aria-pressed={isSelected}
                  className={`group relative flex min-h-[300px] w-full flex-col justify-end overflow-hidden rounded-[30px] bg-charcoal p-7 text-left text-ivory transition-all cursor-pointer sm:min-h-[340px] sm:p-9 ${
                    isSelected
                      ? 'ring-4 ring-gold shadow-[0_26px_58px_-20px_rgba(15,61,62,0.5)]'
                      : 'opacity-90 ring-1 ring-border-warm hover:opacity-100'
                  }`}
                >
                  {island.photo && (
                    <img
                      src={island.photo.src}
                      alt={island.photo.alt}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                    />
                  )}
                  <div
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isSelected
                        ? 'bg-gradient-to-t from-[#0A292A] via-[#0F3D3E]/65 to-[#0F3D3E]/20'
                        : 'bg-gradient-to-t from-[#0A292A] via-[#0F3D3E]/75 to-[#0F3D3E]/40'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-sandstone/45 bg-charcoal/60 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-sandstone backdrop-blur-xs">
                        {island.subtitle}
                      </span>
                      <span className="rounded-full bg-soft-white/15 px-3 py-1 text-xs font-medium text-ivory backdrop-blur-xs">
                        {island.sitesCount} {island.sitesCount === 1 ? 'Site' : 'Sites'}
                      </span>
                    </div>

                    <h2 className="font-editorial text-3xl font-medium text-ivory sm:text-4xl">
                      Explore <span className="italic text-sandstone">{island.name}</span>
                    </h2>

                    <p className="max-w-lg text-sm leading-relaxed text-ivory/85">
                      {island.introduction}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Regions Selector for Selected Island */}
      <section className="border-b border-border-warm bg-soft-white py-12 sm:py-16">
        <Container>
          {/* Clear Browsing Path */}
          <nav
            aria-label="Location path"
            className="mb-8 flex flex-wrap items-center gap-2 text-sm text-ink-muted"
          >
            <span className="font-medium text-charcoal">{activeIsland.name}</span>
            <ChevronRight className="h-4 w-4 text-gold" aria-hidden="true" />
            <span className="font-medium text-heritage">{activeRegion?.name}</span>
            <ChevronRight className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Historical Sites ({activeRegion?.sitesCount || 0})</span>
          </nav>

          <h2 className="font-editorial text-2xl font-medium text-charcoal sm:text-3xl">
            Regions of {activeIsland.name}
          </h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            Select a region below to view its historical background, sites, and events.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {regionsForIsland.map((region) => {
              const isSelected = region.id === activeRegion?.id;
              return (
                <motion.button
                  key={region.id}
                  type="button"
                  onClick={() => handleSelectRegion(region.id)}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                  aria-pressed={isSelected}
                  className={`flex flex-col justify-between rounded-[22px] p-5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-charcoal text-ivory shadow-[0_18px_38px_-18px_rgba(15,61,62,0.55)] ring-2 ring-gold'
                      : 'bg-ivory text-charcoal ring-1 ring-border-warm hover:bg-surface-tinted hover:ring-gold/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${
                          isSelected ? 'text-sandstone' : 'text-terracotta'
                        }`}
                      >
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{region.islandName}</span>
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          isSelected
                            ? 'bg-soft-white/15 text-ivory'
                            : 'bg-soft-white text-charcoal ring-1 ring-border-warm'
                        }`}
                      >
                        {region.sitesCount} {region.sitesCount === 1 ? 'site' : 'sites'}
                      </span>
                    </div>
                    <h3
                      className={`mt-2.5 font-editorial text-2xl font-medium ${
                        isSelected ? 'text-ivory' : 'text-charcoal'
                      }`}
                    >
                      {region.name}
                    </h3>
                  </div>

                  <p
                    className={`mt-3 text-xs leading-relaxed ${
                      isSelected ? 'text-ivory/80' : 'text-ink-muted'
                    }`}
                  >
                    {region.introduction}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Active Region Details, Historical Sites & Related Events */}
      {activeRegion && (
        <section className="py-14 sm:py-20">
          <Container>
            {/* Region Overview Banner */}
            <div className="grid grid-cols-1 items-center gap-8 rounded-[30px] bg-soft-white p-6 shadow-[0_18px_46px_-26px_rgba(15,61,62,0.16)] ring-1 ring-border-warm sm:p-9 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                  <Landmark className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>
                    {activeRegion.islandName} - {activeRegion.name}
                  </span>
                </p>
                <h2 className="font-editorial text-3xl font-medium text-charcoal sm:text-4xl">
                  {activeRegion.name}
                </h2>
                <p className="text-base leading-relaxed text-ink-muted">
                  {activeRegion.introduction}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <span className="rounded-full bg-surface-tinted px-4 py-1.5 text-xs font-medium text-charcoal">
                    Published Sites: {activeRegion.sitesCount}
                  </span>
                  <Button
                    to={`/historical-sites?island=${activeRegion.islandId}&region=${activeRegion.id}`}
                    variant="secondary"
                    size="sm"
                    icon={ArrowRight}
                  >
                    Filter in Sites Directory
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <EditorialImage
                  src={activeRegion.photo?.src}
                  alt={activeRegion.photo?.alt || `${activeRegion.name}, ${activeRegion.islandName}`}
                  aspect="16/10"
                  caption={activeRegion.photo?.title}
                  attribution={
                    activeRegion.photo
                      ? `${activeRegion.photo.artist} (${activeRegion.photo.date}, ${activeRegion.photo.license})`
                      : undefined
                  }
                  placeholderLabel={`${activeRegion.name} - Regional photograph pending`}
                />
              </div>
            </div>

            {/* Historical Sites in This Region */}
            <div className="mt-14">
              <h3 className="font-editorial text-2xl font-medium text-charcoal sm:text-3xl">
                Historical Sites in {activeRegion.name}
              </h3>

              {activeRegion.sites.length === 0 ? (
                <div className="mt-6">
                  <EmptyState
                    icon={Compass}
                    title={`No verified historical sites published in ${activeRegion.name} yet`}
                    description="We do not invent entries to fill empty regions. If you know a historical place here, please share it with our team."
                    actionLabel="Suggest a Site"
                    actionTo="/feedback"
                  />
                </div>
              ) : (
                <StaggerGroup className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {activeRegion.sites.map((site) => {
                    const primaryPhoto = site.presentPhotos[0] || site.historicalPhotos[0] || null;
                    return (
                      <StaggerItem key={site.id}>
                        <HistoricalCard
                          title={site.name}
                          description={site.shortDescription}
                          imageSrc={primaryPhoto?.src}
                          imageAlt={primaryPhoto?.alt || site.name}
                          imageAttribution={
                            primaryPhoto
                              ? `${primaryPhoto.artist} (${primaryPhoto.license})`
                              : undefined
                          }
                          placeholderLabel={`${site.name} - Photo pending verification`}
                          island={site.island}
                          region={site.region}
                          category={site.category}
                          dateLabel={site.dateDisplay}
                          uncertaintyStatus={site.dateUncertainty}
                          to={`/historical-sites/${site.slug}`}
                          linkLabel="View Details"
                        />
                      </StaggerItem>
                    );
                  })}
                </StaggerGroup>
              )}
            </div>

            {/* Related Historical Events in This Region */}
            {activeRegion.relatedEvents.length > 0 && (
              <div className="mt-16 rounded-[28px] bg-coastal-mist p-6 sm:p-9">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                      Regional History
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl font-medium text-charcoal">
                      Related Historical Events in {activeRegion.name}
                    </h3>
                  </div>
                  <Link
                    to="/events"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-heritage hover:text-charcoal"
                  >
                    <span>All Historical Events</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {activeRegion.relatedEvents.map((event) => (
                    <article
                      key={event.id}
                      className="rounded-2xl bg-soft-white p-5 ring-1 ring-border-warm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-editorial text-lg font-medium text-heritage">
                          <Calendar className="h-4 w-4 text-gold" aria-hidden="true" />
                          <span>{event.date}</span>
                        </span>
                        <UncertaintyBadge status={event.status} />
                      </div>
                      <h4 className="mt-2 font-editorial text-xl font-medium text-charcoal">
                        {event.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{event.summary}</p>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </Container>
        </section>
      )}
    </PageTransition>
  );
}
