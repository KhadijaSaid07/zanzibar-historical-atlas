import { HISTORICAL_SITES } from '../data/historicalSites';

/**
 * API-ready service layer for Historical Sites.
 * Currently reads local curated records; prepared to switch cleanly
 * to Spring Boot REST endpoints in Module 17.
 */

export function getAllHistoricalSites() {
  return HISTORICAL_SITES;
}

export function getHistoricalSiteBySlug(slug) {
  return HISTORICAL_SITES.find((site) => site.slug === slug) || null;
}

export function filterHistoricalSites({
  search = '',
  island = 'all',
  region = 'all',
  category = 'all',
  period = 'all',
  sortBy = 'alphabetical-asc',
}) {
  const query = search.trim().toLowerCase();

  const filtered = HISTORICAL_SITES.filter((site) => {
    if (island !== 'all' && site.islandId !== island) return false;
    if (region !== 'all' && site.regionId !== region) return false;
    if (category !== 'all' && site.category !== category) return false;
    if (period !== 'all' && site.period !== period) return false;

    if (query) {
      const searchable = [
        site.name,
        ...site.alternativeNames,
        site.region,
        site.island,
        site.locality,
        site.shortDescription,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (sortBy === 'alphabetical-desc') {
      return b.name.localeCompare(a.name);
    }
    if (sortBy === 'recent') {
      return new Date(b.addedAt) - new Date(a.addedAt);
    }
    return a.name.localeCompare(b.name);
  });
}
