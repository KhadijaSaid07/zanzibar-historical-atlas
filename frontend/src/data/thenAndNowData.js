import { VERIFIED_MEDIA } from './homeData';

/**
 * Verified same-location Then and Now comparisons.
 * Only genuine matched locations are included - never unrelated images.
 */
export const THEN_AND_NOW_COMPARISONS = [
  {
    id: 'old-fort-1920-2021',
    title: 'Old Fort of Zanzibar (Ngome Kongwe)',
    island: 'Unguja',
    region: 'Mjini Magharibi',
    locality: 'Stone Town Seafront, Forodhani',
    relatedSiteSlug: 'old-fort-zanzibar',
    thenDate: '1920',
    nowDate: '2021',
    thenPhoto: VERIFIED_MEDIA.oldFortHistorical1920,
    nowPhoto: VERIFIED_MEDIA.oldFortCourtyard,
    background:
      'Built by Omani Arabs in the late 17th century, the Old Fort guarded the Stone Town harbour for centuries. Comparing Francis Barrow Pearce’s 1920 photograph with modern photography shows how its thick coral-stone walls and battlements have been preserved as a living cultural centre.',
    usageRights:
      'Historical image: Public Domain (Francis Barrow Pearce, 1920). Present-day image: CC BY-SA 4.0 (Erasmus Kamugisha, 2021), Wikimedia Commons.',
  },
  {
    id: 'stone-town-1875-2012',
    title: 'Stone Town Waterfront & Historic Quarter',
    island: 'Unguja',
    region: 'Mjini Magharibi',
    locality: 'Stone Town, Zanzibar City',
    relatedSiteSlug: 'stone-town-historic-core',
    thenDate: '1875 (Archival Illustration)',
    nowDate: '2012',
    thenPhoto: VERIFIED_MEDIA.archiveEngraving1875,
    nowPhoto: VERIFIED_MEDIA.stoneTownPanorama,
    background:
      'In the late 19th century, Stone Town was already a busy Indian Ocean capital lined with coral-stone houses. Comparing this 1875 archival print with a modern waterfront view highlights how the historic skyline and dense townscape continue into the present day.',
    usageRights:
      'Historical image: Public Domain / Internet Archive Book Images (1875). Present-day image: CC BY-SA 3.0 (Wegmann, 2012), Wikimedia Commons.',
  },
];
