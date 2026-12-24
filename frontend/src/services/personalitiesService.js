import { PERSONALITIES } from '../data/personalitiesData';

export function getAllPersonalities() {
  return PERSONALITIES;
}

export function getPersonalityBySlug(slug) {
  return PERSONALITIES.find((p) => p.slug === slug) || null;
}

export function filterPersonalities({ search = '', category = 'all' }) {
  const query = search.trim().toLowerCase();

  return PERSONALITIES.filter((person) => {
    if (category !== 'all' && person.category !== category) return false;
    if (query) {
      const text = [
        person.fullName,
        ...person.alternativeNames,
        person.historicalRole,
        person.shortIntroduction,
      ]
        .join(' ')
        .toLowerCase();
      if (!text.includes(query)) return false;
    }
    return true;
  });
}
