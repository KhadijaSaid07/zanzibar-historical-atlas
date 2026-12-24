import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../../components/animations/MotionPrimitives';
import { HistoricalCard } from '../../components/cards/HistoricalCard';
import { Container } from '../../components/common/Container';
import { SectionHeading } from '../../components/common/SectionHeading';
import { useLanguage } from '../../context/LanguageContext';
import {
  FEATURED_HISTORICAL_SITES,
  ISLAND_SHOWCASE,
  REGION_SUMMARIES,
} from '../../data/homeData';
import { ISLAND_ALL, ISLANDS, getRegionsByIsland } from '../../data/regions';

export function DiscoverAndRegionsSection() {
  const [selectedIsland, setSelectedIsland] = useState(ISLAND_ALL);
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();
  const visibleRegions = getRegionsByIsland(selectedIsland);

  const filterOptions = [
    { id: ISLAND_ALL, label: 'All (5)' },
    ...ISLANDS.map((island) => ({
      id: island.id,
      label: `${island.name} (${island.regions.length})`,
    })),
  ];

  return (
    <>
      {/* Section 3: Discover Historical Sites */}
      <section className="bg-coastal-mist py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t('home.sitesEyebrow')}
              title={t('home.sitesTitle')}
              description={t('home.sitesDesc')}
              actionLabel={t('home.sitesAction')}
              actionTo="/historical-sites"
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_HISTORICAL_SITES.map((site) => (
              <StaggerItem key={site.id}>
                <HistoricalCard
                  title={site.title}
                  description={site.description}
                  imageSrc={site.image.src}
                  imageAlt={site.image.alt}
                  imageAttribution={`${site.image.artist} (${site.image.license})`}
                  island={site.island}
                  region={site.region}
                  category={site.category}
                  dateLabel={site.dateLabel}
                  uncertaintyStatus={site.uncertaintyStatus}
                  to={site.to}
                  linkLabel="Explore Site"
                />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Section 4: Explore Unguja and Pemba */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t('home.islandsEyebrow')}
              title={t('home.islandsTitle')}
              description={t('home.islandsDesc')}
              actionLabel={t('home.islandsAction')}
              actionTo="/regions"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {ISLAND_SHOWCASE.map((island, idx) => (
              <Reveal key={island.id} delay={idx * 0.12}>
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                >
                  <Link
                    to={`/regions?island=${island.id}`}
                    className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[32px] bg-charcoal p-7 text-ivory shadow-[0_24px_56px_-22px_rgba(15,61,62,0.38)] sm:min-h-[460px] sm:p-10"
                  >
                    <img
                      src={island.image.src}
                      alt={island.image.alt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0B2D2E] via-[#0F3D3E]/65 to-[#0F3D3E]/15 transition-opacity duration-500 group-hover:via-[#0F3D3E]/50"
                      aria-hidden="true"
                    />

                    <div className="relative z-10 space-y-4">
                      <span className="inline-flex items-center gap-2 rounded-full border border-sandstone/45 bg-charcoal/55 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-sandstone backdrop-blur-xs">
                        {island.subtitle}
                      </span>

                      <div className="flex items-end justify-between gap-4">
                        <h3 className="font-editorial text-4xl font-medium text-ivory sm:text-5xl">
                          Explore <span className="italic text-sandstone">{island.name}</span>
                        </h3>
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-soft-white text-charcoal transition-all duration-300 group-hover:scale-110 group-hover:bg-sandstone">
                          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>

                      <p className="max-w-xl text-sm leading-relaxed text-ivory/90 sm:text-base">
                        {island.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {island.regions.map((regionName) => (
                          <span
                            key={regionName}
                            className="rounded-full bg-soft-white/15 px-3 py-1 text-xs text-ivory backdrop-blur-xs"
                          >
                            {regionName}
                          </span>
                        ))}
                      </div>

                      <p className="pt-1 text-[11px] text-sandstone/85">
                        Photo: {island.image.artist} ({island.image.date}, {island.image.license})
                      </p>
                    </div>
                  </Link>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 5: Browse the Five Administrative Regions */}
      <section className="border-t border-border-warm bg-soft-white py-20 sm:py-24">
        <Container>
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow={t('home.regionsEyebrow')}
              title={t('home.regionsTitle')}
              description={t('home.regionsDesc')}
            />

            <div className="inline-flex flex-wrap gap-1.5 rounded-full bg-surface-tinted p-1.5">
              {filterOptions.map((option) => {
                const isActive = selectedIsland === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedIsland(option.id)}
                    className={`relative min-h-[40px] rounded-full px-5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                      isActive ? 'text-soft-white' : 'text-charcoal hover:text-heritage'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="region-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-charcoal"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleRegions.map((region) => (
              <motion.div
                key={region.id}
                layout
                whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              >
                <Link
                  to={`/regions?island=${region.islandId}&region=${region.id}`}
                  className="group flex h-full flex-col justify-between rounded-[24px] bg-ivory p-6 ring-1 ring-border-warm transition-all duration-300 hover:bg-surface-tinted hover:shadow-[0_20px_44px_-24px_rgba(15,61,62,0.22)] hover:ring-gold/55"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
                        <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>{region.islandName}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-olive transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-terracotta" />
                    </div>
                    <h3 className="mt-3 font-editorial text-2xl font-medium text-charcoal group-hover:text-heritage">
                      {region.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {REGION_SUMMARIES[region.id]?.note}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-border-warm pt-3 text-xs font-medium text-olive">
                    {region.islandName} &rarr; {region.name} &rarr; Historical Sites
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
