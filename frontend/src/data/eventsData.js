import { VERIFIED_MEDIA } from './homeData';

/**
 * Documented historical events across Unguja and Pemba.
 * Written in clear, simple English with explicit uncertainty labels and references.
 */

export const EVENT_PERIODS = [
  'Medieval Swahili Era',
  'Portuguese & Early Omani Era',
  'Sultanate Era (19th Century)',
  '20th Century & Heritage Conservation',
];

export const HISTORICAL_EVENTS = [
  {
    id: 'kizimkazi-inscription-1107',
    slug: 'kizimkazi-mihrab-inscription-1107',
    title: 'Carving of the Kizimkazi Mosque Kufic Inscription',
    dateDisplay: '500 AH / 1107 CE',
    uncertaintyStatus: 'confirmed',
    period: 'Medieval Swahili Era',
    islandId: 'unguja',
    island: 'Unguja',
    regionId: 'kusini-unguja',
    region: 'Kusini Unguja',
    location: 'Dimbani, Kizimkazi',
    historicalBackground:
      'By the early 12th century, coastal towns in Zanzibar were active parts of the Indian Ocean trade network, connecting East Africa with Arabia, Persia, and India.',
    detailedDescription:
      'Craftsmen carved a coral-stone inscription in Kufic Arabic script inside the prayer niche (mihrab) of Kizimkazi Dimbani Mosque. The inscription records the date 500 AH (1107 CE) and names the patron Sheikh al-Sayyid Abi Amran al-Hasan.',
    historicalSignificance:
      'It stands as one of the earliest dated Islamic inscriptions in East Africa and proves how long Islam and coral-stone architecture have been rooted in Unguja.',
    associatedPersonalities: [],
    relatedSites: [{ name: 'Kizimkazi Dimbani Mosque', slug: 'kizimkazi-dimbani-mosque' }],
    media: [VERIFIED_MEDIA.kizimkaziCalligraphy],
    references: [
      {
        title: 'The Kufic Inscriptions of Kizimkazi Mosque, Zanzibar',
        author: 'S. Flury (Journal of the Royal Asiatic Society)',
        year: '1922',
      },
    ],
  },
  {
    id: 'msuka-mjini-mosque-1413',
    slug: 'msuka-mjini-mosque-1413',
    title: 'Inscribed Stone Mosque Built at Msuka Mjini',
    dateDisplay: '816 AH / 1413-1414 CE (Inscribed)',
    uncertaintyStatus: 'estimated',
    period: 'Medieval Swahili Era',
    islandId: 'pemba',
    island: 'Pemba',
    regionId: 'kaskazini-pemba',
    region: 'Kaskazini Pemba',
    location: 'Msuka Mjini, Northern Pemba',
    historicalBackground:
      'During the 14th and 15th centuries, stone towns and mosques expanded across Pemba Island as coastal communities grew wealthier through Indian Ocean trade.',
    detailedDescription:
      'Builders in northern Pemba erected a cut coral-stone mosque at Msuka Mjini with an Arabic inscription in the mihrab pointing to 816 AH (1413-1414 CE).',
    historicalSignificance:
      'Highlights the strength of medieval Swahili architecture and community life in Kaskazini Pemba.',
    associatedPersonalities: [],
    relatedSites: [{ name: 'Msuka Mjini Mosque Ruins', slug: 'msuka-mjini-ruins' }],
    media: [],
    references: [
      {
        title: 'The Swahili: The Social Landscape of a Mercantile Society',
        author: 'Mark Horton & John Middleton',
        year: '2000',
      },
    ],
  },
  {
    id: 'omani-old-fort-1699',
    slug: 'construction-of-old-fort-1699',
    title: 'Omani Builders Construct the Old Fort (Ngome Kongwe)',
    dateDisplay: 'Late 17th Century (c. 1699)',
    uncertaintyStatus: 'estimated',
    period: 'Portuguese & Early Omani Era',
    islandId: 'unguja',
    island: 'Unguja',
    regionId: 'mjini-magharibi',
    region: 'Mjini Magharibi',
    location: 'Stone Town Seafront',
    historicalBackground:
      'After Omani forces captured Fort Jesus in Mombasa in 1698, Portuguese control along the northern Swahili coast came to an end.',
    detailedDescription:
      'To guard Zanzibar’s harbour against any return of Portuguese fleets, Omani builders erected a strong coral-stone fort right on the seafront over an earlier Portuguese church site.',
    historicalSignificance:
      'Marked the start of lasting Omani influence in Zanzibar and created Stone Town’s oldest surviving building.',
    associatedPersonalities: [],
    relatedSites: [{ name: 'Old Fort of Zanzibar', slug: 'old-fort-zanzibar' }],
    media: [VERIFIED_MEDIA.oldFortHistorical1920, VERIFIED_MEDIA.oldFortDetail],
    references: [
      {
        title: 'Stone Town of Zanzibar - World Heritage List No. 173',
        author: 'UNESCO World Heritage Centre',
        year: '2000',
      },
    ],
  },
  {
    id: 'zanzibar-capital-1840',
    slug: 'zanzibar-becomes-omani-capital-1840',
    title: 'Zanzibar Becomes Capital of the Omani Sultanate',
    dateDisplay: '1830s - 1840',
    uncertaintyStatus: 'confirmed',
    period: 'Sultanate Era (19th Century)',
    islandId: 'unguja',
    island: 'Unguja',
    regionId: 'mjini-magharibi',
    region: 'Mjini Magharibi',
    location: 'Stone Town & Mtoni, Unguja',
    historicalBackground:
      'Sultan Said bin Sultan saw Zanzibar’s fertile soil, deep harbour, and central position on monsoon trade routes as ideal for leading his maritime realm.',
    detailedDescription:
      'Moving his main royal court from Muscat to Zanzibar, Sultan Said bin Sultan encouraged clove farming on Unguja and Pemba and signed trade treaties with foreign nations, transforming Stone Town into a major Indian Ocean capital.',
    historicalSignificance:
      'Reshaped the economy, architecture, population, and international profile of both Unguja and Pemba for more than a century.',
    associatedPersonalities: [
      { name: 'Sultan Said bin Sultan', slug: 'sultan-said-bin-sultan' },
      { name: 'Sayyida Salme', slug: 'sayyida-salme' },
    ],
    relatedSites: [{ name: 'Stone Town Historic Quarter', slug: 'stone-town-historic-core' }],
    media: [VERIFIED_MEDIA.archiveEngraving1875],
    references: [
      {
        title: 'Stone Town of Zanzibar - World Heritage List No. 173',
        author: 'UNESCO World Heritage Centre',
        year: '2000',
      },
    ],
  },
  {
    id: 'beit-al-ajaib-1883',
    slug: 'inauguration-of-house-of-wonders-1883',
    title: 'Inauguration of Beit al-Ajaib (House of Wonders)',
    dateDisplay: '1883',
    uncertaintyStatus: 'confirmed',
    period: 'Sultanate Era (19th Century)',
    islandId: 'unguja',
    island: 'Unguja',
    regionId: 'mjini-magharibi',
    region: 'Mjini Magharibi',
    location: 'Mizingani Road, Stone Town',
    historicalBackground:
      'During the reign of Sultan Barghash bin Said, Zanzibar invested heavily in modern public buildings, piped water, and seafront architecture.',
    detailedDescription:
      'Completed in 1883 as a grand ceremonial palace, the House of Wonders amazed residents with its wide cast-iron verandas, electric lights, and the first elevator in East Africa.',
    historicalSignificance:
      'Became the most recognizable architectural symbol of Zanzibar and later served as the National Museum of History and Culture.',
    associatedPersonalities: [
      { name: 'Sultan Barghash bin Said', slug: 'sultan-barghash-bin-said' },
    ],
    relatedSites: [{ name: 'House of Wonders', slug: 'house-of-wonders' }],
    media: [VERIFIED_MEDIA.houseOfWonders1907],
    references: [
      {
        title: 'National Museums of Zanzibar Heritage Information',
        author: 'National Museums of Zanzibar',
        year: '2024',
      },
    ],
  },
  {
    id: 'unesco-inscription-2000',
    slug: 'stone-town-unesco-world-heritage-2000',
    title: 'Stone Town Inscribed on the UNESCO World Heritage List',
    dateDisplay: '2000',
    uncertaintyStatus: 'confirmed',
    period: '20th Century & Heritage Conservation',
    islandId: 'unguja',
    island: 'Unguja',
    regionId: 'mjini-magharibi',
    region: 'Mjini Magharibi',
    location: 'Stone Town, Zanzibar City',
    historicalBackground:
      'Local conservationists, architects, and national heritage agencies worked for years to protect Stone Town’s coral-stone buildings, carved doors, and historic lanes.',
    detailedDescription:
      'In 2000, the UNESCO World Heritage Committee added the Stone Town of Zanzibar to the World Heritage List (No. 173), recognizing its living Swahili townscape and multicultural architectural heritage.',
    historicalSignificance:
      'Brought global recognition and international support for conserving Zanzibar’s historic buildings and cultural traditions.',
    associatedPersonalities: [],
    relatedSites: [
      { name: 'Stone Town Historic Quarter', slug: 'stone-town-historic-core' },
      { name: 'Old Fort of Zanzibar', slug: 'old-fort-zanzibar' },
      { name: 'House of Wonders', slug: 'house-of-wonders' },
    ],
    media: [VERIFIED_MEDIA.stoneTownPanorama],
    references: [
      {
        title: 'UNESCO World Heritage Committee, 24th Session (List No. 173)',
        author: 'UNESCO World Heritage Centre',
        year: '2000',
      },
    ],
  },
];
