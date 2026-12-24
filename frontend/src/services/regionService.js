import { EVENTS_PREVIEW, VERIFIED_MEDIA } from '../data/homeData';
import { HISTORICAL_SITES } from '../data/historicalSites';
import { ALL_REGIONS, ISLANDS } from '../data/regions';

/**
 * Region metadata and API-ready helper service for Module 4.
 * Site counts are always calculated dynamically from actual published records.
 */

const REGION_DETAILS = {
  'kaskazini-unguja': {
    introduction:
      'Kaskazini Unguja covers the northern part of Unguja Island, known for its coastal fishing villages, maritime traditions, and early stone ruins such as Fukuchani.',
    photo: null,
  },
  'kusini-unguja': {
    introduction:
      'Kusini Unguja spans the central and southern areas of Unguja Island, preserving early Swahili coastal heritage including the Kizimkazi Dimbani Mosque and Unguja Ukuu.',
    photo: VERIFIED_MEDIA.kizimkaziEntrance,
  },
  'mjini-magharibi': {
    introduction:
      'Mjini Magharibi is the western urban region of Unguja and home to Stone Town, the Old Fort, the House of Wonders, and Zanzibar’s historic seafront.',
    photo: VERIFIED_MEDIA.stoneTownPanorama,
  },
  'kaskazini-pemba': {
    introduction:
      'Kaskazini Pemba covers the northern half of Pemba Island, with fertile green hills, clove landscapes, and medieval stone mosque ruins such as Msuka Mjini.',
    photo: VERIFIED_MEDIA.archivePlantation1920,
  },
  'kusini-pemba': {
    introduction:
      'Kusini Pemba covers southern Pemba around Chake Chake and Mkoani, preserving major medieval Swahili archaeological sites including Pujini and Ras Mkumbuu.',
    photo: null,
  },
};

const ISLAND_DETAILS = {
  unguja: {
    subtitle: '3 Administrative Regions',
    introduction:
      'The main southern island of Zanzibar, home to UNESCO-listed Stone Town, early mosques, royal palaces, and coastal forts.',
    photo: VERIFIED_MEDIA.stoneTownFacade,
  },
  pemba: {
    subtitle: '2 Administrative Regions',
    introduction:
      'Known as the Green Island, Pemba holds rich medieval Swahili ruins, ancient mosques, and centuries of spice and maritime heritage.',
    photo: VERIFIED_MEDIA.archivePlantation1920,
  },
};

export function getIslandsWithCounts() {
  return ISLANDS.map((island) => {
    const sitesCount = HISTORICAL_SITES.filter((site) => site.islandId === island.id).length;
    return {
      ...island,
      ...ISLAND_DETAILS[island.id],
      sitesCount,
    };
  });
}

export function getRegionsWithDetails(islandId) {
  const list = islandId ? ALL_REGIONS.filter((r) => r.islandId === islandId) : ALL_REGIONS;
  return list.map((region) => {
    const sites = HISTORICAL_SITES.filter((site) => site.regionId === region.id);
    const events = EVENTS_PREVIEW.filter(
      (event) => event.region.toLowerCase() === region.name.toLowerCase()
    );
    return {
      ...region,
      ...(REGION_DETAILS[region.id] || { introduction: '', photo: null }),
      sites,
      sitesCount: sites.length,
      relatedEvents: events,
    };
  });
}
