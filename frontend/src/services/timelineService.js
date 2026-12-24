import { TIMELINE_ENTRIES, TIMELINE_PERIODS } from '../data/timelineData';

export function getTimelinePeriods() {
  return TIMELINE_PERIODS;
}

export function filterTimelineEntries({
  periodId = 'all',
  island = 'all',
  order = 'asc',
}) {
  const filtered = TIMELINE_ENTRIES.filter((entry) => {
    if (periodId !== 'all' && entry.periodId !== periodId) return false;
    if (island !== 'all' && entry.island.toLowerCase() !== island.toLowerCase()) return false;
    return true;
  });

  return [...filtered].sort((a, b) =>
    order === 'desc' ? b.sortYear - a.sortYear : a.sortYear - b.sortYear
  );
}
