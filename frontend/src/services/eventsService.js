import { HISTORICAL_EVENTS } from '../data/eventsData';

export function getAllEvents() {
  return HISTORICAL_EVENTS;
}

export function getEventBySlug(slug) {
  return HISTORICAL_EVENTS.find((ev) => ev.slug === slug) || null;
}

export function filterEvents({
  search = '',
  period = 'all',
  island = 'all',
  region = 'all',
}) {
  const query = search.trim().toLowerCase();

  return HISTORICAL_EVENTS.filter((event) => {
    if (period !== 'all' && event.period !== period) return false;
    if (island !== 'all' && event.islandId !== island) return false;
    if (region !== 'all' && event.regionId !== region) return false;

    if (query) {
      const text = [
        event.title,
        event.dateDisplay,
        event.island,
        event.region,
        event.location,
        event.detailedDescription,
      ]
        .join(' ')
        .toLowerCase();
      if (!text.includes(query)) return false;
    }

    return true;
  });
}
