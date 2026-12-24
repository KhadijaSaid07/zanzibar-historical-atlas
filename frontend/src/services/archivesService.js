import { ARCHIVE_ITEMS } from '../data/archivesData';

export function getAllArchiveItems() {
  return ARCHIVE_ITEMS;
}

export function filterArchiveItems({
  search = '',
  materialType = 'all',
  island = 'all',
  region = 'all',
}) {
  const query = search.trim().toLowerCase();

  return ARCHIVE_ITEMS.filter((item) => {
    if (materialType !== 'all' && item.materialType !== materialType) return false;
    if (island !== 'all' && item.islandId !== island) return false;
    if (region !== 'all' && item.regionId !== region) return false;

    if (query) {
      const text = [
        item.title,
        item.description,
        item.creator,
        item.materialType,
        item.originalSource,
        item.creationDate,
      ]
        .join(' ')
        .toLowerCase();
      if (!text.includes(query)) return false;
    }

    return true;
  });
}
