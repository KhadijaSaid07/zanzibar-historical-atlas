import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import { HISTORICAL_PERIODS, SITE_CATEGORIES } from '../../data/historicalSites';
import { ISLAND_ALL, ISLANDS, getRegionsByIsland } from '../../data/regions';

/**
 * Search, island/region, category, period, and sort controls for Historical Sites.
 */
export function SitesFilterBar({
  search,
  onSearchChange,
  island,
  onIslandChange,
  region,
  onRegionChange,
  category,
  onCategoryChange,
  period,
  onPeriodChange,
  sortBy,
  onSortChange,
  onReset,
  hasActiveFilters,
  totalCount,
}) {
  const availableRegions = getRegionsByIsland(island);

  const islandTabs = [
    { id: ISLAND_ALL, label: 'All Islands' },
    ...ISLANDS.map((item) => ({ id: item.id, label: item.name })),
  ];

  return (
    <div className="rounded-[28px] bg-soft-white p-5 shadow-[0_18px_46px_-26px_rgba(15,61,62,0.18)] ring-1 ring-border-warm sm:p-7">
      {/* Top row: Search + Island quick toggle */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-olive"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by site name, local name, or place..."
            aria-label="Search historical sites"
            className="min-h-[48px] w-full rounded-full border border-border-strong bg-ivory py-2.5 pr-4 pl-11 text-sm text-charcoal placeholder:text-ink-subtle transition-colors focus:border-heritage focus:bg-soft-white"
          />
        </div>

        <div className="inline-flex flex-wrap gap-1.5 rounded-full bg-surface-tinted p-1.5">
          {islandTabs.map((tab) => {
            const isActive = island === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onIslandChange(tab.id)}
                className={`relative min-h-[40px] rounded-full px-4.5 py-2 text-xs font-medium transition-colors sm:text-sm cursor-pointer ${
                  isActive ? 'text-soft-white' : 'text-charcoal hover:text-heritage'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="sites-island-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-charcoal"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter selects */}
      <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label
            htmlFor="filter-region"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-olive"
          >
            Region
          </label>
          <select
            id="filter-region"
            value={region}
            onChange={(e) => onRegionChange(e.target.value)}
            className="min-h-[44px] w-full rounded-2xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal transition-colors hover:border-heritage"
          >
            <option value="all">
              {island === ISLAND_ALL ? 'All 5 Regions' : `All Regions in ${island === 'unguja' ? 'Unguja' : 'Pemba'}`}
            </option>
            {availableRegions.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} ({item.islandName})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-category"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-olive"
          >
            Category
          </label>
          <select
            id="filter-category"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="min-h-[44px] w-full rounded-2xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal transition-colors hover:border-heritage"
          >
            <option value="all">All Categories</option>
            {SITE_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-period"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-olive"
          >
            Historical Period
          </label>
          <select
            id="filter-period"
            value={period}
            onChange={(e) => onPeriodChange(e.target.value)}
            className="min-h-[44px] w-full rounded-2xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal transition-colors hover:border-heritage"
          >
            <option value="all">All Periods</option>
            {HISTORICAL_PERIODS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-sort"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-olive"
          >
            Sort By
          </label>
          <select
            id="filter-sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="min-h-[44px] w-full rounded-2xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal transition-colors hover:border-heritage"
          >
            <option value="alphabetical-asc">Name (A to Z)</option>
            <option value="alphabetical-desc">Name (Z to A)</option>
            <option value="recent">Recently Added</option>
          </select>
        </div>
      </div>

      {/* Results count & reset */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-warm pt-4 text-xs text-ink-muted">
        <p className="inline-flex items-center gap-2">
          <SlidersHorizontal className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          <span>
            Showing <strong className="font-semibold text-charcoal">{totalCount}</strong>{' '}
            {totalCount === 1 ? 'historical site' : 'historical sites'}
          </span>
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-full bg-surface-tinted px-3.5 py-1.5 text-xs font-medium text-charcoal transition-colors hover:bg-charcoal hover:text-soft-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
