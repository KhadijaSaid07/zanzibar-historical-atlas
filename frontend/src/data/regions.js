/**
 * Configurable geographical hierarchy for Zanzibar:
 * Island -> Region -> District (optional) -> Locality (optional)
 *
 * Strictly reflects the five official administrative regions:
 * - Unguja: Kaskazini Unguja, Kusini Unguja, Mjini Magharibi
 * - Pemba: Kaskazini Pemba, Kusini Pemba
 */

export const ISLAND_ALL = 'all';

export const ISLANDS = [
  {
    id: 'unguja',
    name: 'Unguja',
    regions: [
      { id: 'kaskazini-unguja', name: 'Kaskazini Unguja', islandId: 'unguja', islandName: 'Unguja' },
      { id: 'kusini-unguja', name: 'Kusini Unguja', islandId: 'unguja', islandName: 'Unguja' },
      { id: 'mjini-magharibi', name: 'Mjini Magharibi', islandId: 'unguja', islandName: 'Unguja' },
    ],
  },
  {
    id: 'pemba',
    name: 'Pemba',
    regions: [
      { id: 'kaskazini-pemba', name: 'Kaskazini Pemba', islandId: 'pemba', islandName: 'Pemba' },
      { id: 'kusini-pemba', name: 'Kusini Pemba', islandId: 'pemba', islandName: 'Pemba' },
    ],
  },
];

export const ALL_REGIONS = ISLANDS.flatMap((island) => island.regions);

export function getRegionsByIsland(islandId) {
  if (!islandId || islandId === ISLAND_ALL) {
    return ALL_REGIONS;
  }
  const island = ISLANDS.find((item) => item.id === islandId);
  return island ? island.regions : [];
}
