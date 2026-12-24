import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass } from 'lucide-react';
import {
  PageTransition,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/animations/MotionPrimitives';
import { HistoricalCard } from '../components/cards/HistoricalCard';
import { Container } from '../components/common/Container';
import { EmptyState } from '../components/common/EmptyState';
import { SectionHeading } from '../components/common/SectionHeading';
import { SitesFilterBar } from '../features/historical-sites/SitesFilterBar';
import { useLanguage } from '../context/LanguageContext';
import { ISLAND_ALL, getRegionsByIsland } from '../data/regions';
import { filterHistoricalSites } from '../services/historicalSitesService';

/**
 * Module 3: Historical Sites discovery & listing page.
 */
export function HistoricalSitesPage() {
  const [searchParams] = useSearchParams();
  const { t } = useLanguage();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [island, setIsland] = useState(searchParams.get('island') || ISLAND_ALL);
  const [region, setRegion] = useState(searchParams.get('region') || 'all');
  const [category, setCategory] = useState('all');
  const [period, setPeriod] = useState('all');
  const [sortBy, setSortBy] = useState('alphabetical-asc');

  const handleIslandChange = (nextIsland) => {
    setIsland(nextIsland);
    if (region !== 'all') {
      const validRegions = getRegionsByIsland(nextIsland).map((r) => r.id);
      if (!validRegions.includes(region)) {
        setRegion('all');
      }
    }
  };

  const handleReset = () => {
    setSearch('');
    setIsland(ISLAND_ALL);
    setRegion('all');
    setCategory('all');
    setPeriod('all');
    setSortBy('alphabetical-asc');
  };

  const hasActiveFilters =
    search.trim() !== '' ||
    island !== ISLAND_ALL ||
    region !== 'all' ||
    category !== 'all' ||
    period !== 'all';

  const sites = useMemo(
    () =>
      filterHistoricalSites({
        search,
        island,
        region,
        category,
        period,
        sortBy,
      }),
    [search, island, region, category, period, sortBy]
  );

  return (
    <PageTransition>
      {/* Page Header */}
      <section className="bg-coastal-mist pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Unguja & Pemba"
              title={t('pages.sitesTitle')}
              description={t('pages.sitesDesc')}
              as="h1"
            />
          </Reveal>

          <Reveal delay={0.1} className="mt-8">
            <SitesFilterBar
              search={search}
              onSearchChange={setSearch}
              island={island}
              onIslandChange={handleIslandChange}
              region={region}
              onRegionChange={setRegion}
              category={category}
              onCategoryChange={setCategory}
              period={period}
              onPeriodChange={setPeriod}
              sortBy={sortBy}
              onSortChange={setSortBy}
              onReset={handleReset}
              hasActiveFilters={hasActiveFilters}
              totalCount={sites.length}
            />
          </Reveal>
        </Container>
      </section>

      {/* Sites Grid */}
      <section className="py-14 sm:py-20">
        <Container>
          {sites.length === 0 ? (
            <EmptyState
              icon={Compass}
              title="No matching historical sites found"
              description="Try changing your search word or clearing one of the filters to explore all documented sites across Unguja and Pemba."
              actionLabel="Reset All Filters"
              onAction={handleReset}
            />
          ) : (
            <StaggerGroup className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {sites.map((site) => {
                const primaryPhoto = site.presentPhotos[0] || site.historicalPhotos[0] || null;
                return (
                  <StaggerItem key={site.id}>
                    <HistoricalCard
                      title={site.name}
                      description={site.shortDescription}
                      imageSrc={primaryPhoto?.src}
                      imageAlt={primaryPhoto?.alt || site.name}
                      imageAttribution={
                        primaryPhoto ? `${primaryPhoto.artist} (${primaryPhoto.license})` : undefined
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
        </Container>
      </section>
    </PageTransition>
  );
}
