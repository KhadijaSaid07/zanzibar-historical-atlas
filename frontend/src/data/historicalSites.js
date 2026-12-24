import { VERIFIED_MEDIA } from './homeData';

/**
 * Documented historical sites across Unguja and Pemba (all 5 administrative regions).
 * Written in clear, simple English with explicit uncertainty labels and traceable sources.
 * Sites without verified photography yet use null image arrays so EditorialImage
 * displays an honest placeholder instead of unrelated or unverified photos.
 */

export const SITE_CATEGORIES = [
  'Fortification',
  'Palace & Landmark',
  'Religious Heritage',
  'Historic Town',
  'Archaeological Site',
];

export const HISTORICAL_PERIODS = [
  'Medieval Swahili Era',
  'Portuguese & Early Omani Era',
  'Sultanate Era (19th Century)',
];

export const HISTORICAL_SITES = [
  {
    id: 'old-fort-zanzibar',
    slug: 'old-fort-zanzibar',
    name: 'Old Fort of Zanzibar',
    alternativeNames: ['Ngome Kongwe', 'Arab Fort'],
    islandId: 'unguja',
    island: 'Unguja',
    regionId: 'mjini-magharibi',
    region: 'Mjini Magharibi',
    district: 'Mjini (Urban District)',
    locality: 'Stone Town Seafront, Forodhani',
    category: 'Fortification',
    period: 'Portuguese & Early Omani Era',
    dateDisplay: 'Late 17th Century (c. 1699)',
    dateUncertainty: 'estimated',
    shortDescription:
      'A heavy coral-stone fort built on the Stone Town seafront by Omani Arabs after the end of Portuguese rule. It is the oldest surviving building in Stone Town.',
    introduction:
      'The Old Fort, known locally as Ngome Kongwe, stands right on the seafront of Stone Town next to the House of Wonders. Built with thick coral-stone walls and tall rounded towers, it protected the harbour for centuries and today serves as a cultural centre.',
    historicalBackground:
      'In 1698, Omani forces ended Portuguese control along much of the East African coast. Soon after, Omani builders constructed this fort over the site of an earlier Portuguese church and settlement to guard Zanzibar against attacks from the sea.',
    originAndEstablishment:
      'Built by Omani Arabs around 1699-1701 using coral rag and lime mortar. Later rulers added inner courtyards, higher battlements, and prison rooms during the 18th and 19th centuries.',
    foundersOrPersonalities: [
      { name: 'Omani Al-Busaidi & Yaarubi builders', role: 'Builders and later expanders (exact architect unknown)' },
    ],
    historicalPurpose:
      'Originally built as a military fort to protect the harbour. In the 19th century, parts of it were used as a prison and barracks, and in the early 20th century as a depot for the Bububu railway.',
    historicalSignificance:
      'Ngome Kongwe is the oldest standing structure in Stone Town and a key part of the Stone Town UNESCO World Heritage Site. It marks the shift from Portuguese presence to Omani rule in Zanzibar.',
    connectedEvents: [
      'End of Portuguese control on the Swahili coast (1698)',
      'Inauguration of the Zanzibar-Bububu railway depot nearby (early 1900s)',
      'Inscription of Stone Town on the UNESCO World Heritage List (2000)',
    ],
    currentCondition:
      'Standing and open to the public. Restored in the 1990s with an open-air amphitheatre used for festivals, art exhibitions, and community events.',
    historicalPhotos: [VERIFIED_MEDIA.oldFortHistorical1920],
    presentPhotos: [VERIFIED_MEDIA.oldFortDetail, VERIFIED_MEDIA.oldFortCourtyard],
    relatedPersonalities: ['Sultan Barghash bin Said'],
    relatedEvents: ['UNESCO World Heritage Inscription of Stone Town (2000)'],
    relatedArchives: ['Bastion of Old Arab Fort, Zanzibar (1920)'],
    audioStory: null,
    references: [
      {
        title: 'Stone Town of Zanzibar - World Heritage List No. 173',
        author: 'UNESCO World Heritage Centre',
        year: '2000',
        type: 'Institutional Record',
        url: 'https://whc.unesco.org/en/list/173/',
        supports: 'Architectural overview, Omani construction period, and heritage status.',
      },
      {
        title: 'Zanzibar: The Island Metropolis of Eastern Africa',
        author: 'Francis Barrow Pearce',
        year: '1920',
        type: 'Historical Publication',
        url: 'https://archive.org/',
        supports: 'Early 20th-century archival photograph and description of the fort bastions.',
      },
    ],
    addedAt: '2026-12-20',
    lastUpdated: '2026-12-23',
  },
  {
    id: 'house-of-wonders',
    slug: 'house-of-wonders',
    name: 'House of Wonders',
    alternativeNames: ['Beit al-Ajaib'],
    islandId: 'unguja',
    island: 'Unguja',
    regionId: 'mjini-magharibi',
    region: 'Mjini Magharibi',
    district: 'Mjini (Urban District)',
    locality: 'Mizingani Road, Stone Town',
    category: 'Palace & Landmark',
    period: 'Sultanate Era (19th Century)',
    dateDisplay: '1883',
    dateUncertainty: 'confirmed',
    shortDescription:
      'A grand ceremonial palace built by Sultan Barghash bin Said in 1883. It was the first building in Zanzibar with electricity and the first in East Africa with an elevator.',
    introduction:
      'Beit al-Ajaib, meaning "House of Wonders", is the largest and tallest historic building on the Stone Town waterfront. Local people gave it this name because of its wide cast-iron verandas, electric lights, and mechanical lift.',
    historicalBackground:
      'Built during a period of major growth in Zanzibar under Sultan Barghash bin Said, the palace hosted official ceremonies and receptions. It was damaged during the brief Anglo-Zanzibar War of 1896 and later repaired with a new clock tower.',
    originAndEstablishment:
      'Completed in 1883 on the site of an earlier palace associated with Queen Fatuma, an earlier ruler of Unguja. Designed to blend Swahili, Omani, Indian, and European building methods.',
    foundersOrPersonalities: [
      { name: 'Sultan Barghash bin Said', role: 'Commissioner and Sultan of Zanzibar (r. 1870-1888)' },
    ],
    historicalPurpose:
      'Built as a ceremonial palace and reception hall. Later used as government offices during the British Protectorate and then as the National Museum of History and Culture.',
    historicalSignificance:
      'One of East Africa’s most famous historic landmarks, showing Zanzibar’s wealth, engineering ambition, and global connections in the late 19th century.',
    connectedEvents: [
      'Completion and inauguration of Beit al-Ajaib (1883)',
      'Anglo-Zanzibar War bombardment and later restoration (1896-1897)',
      'Partial structural collapse during conservation works (December 2020)',
    ],
    currentCondition:
      'Under major restoration and conservation following a partial collapse of the front facade in December 2020.',
    historicalPhotos: [VERIFIED_MEDIA.houseOfWonders1907],
    presentPhotos: [],
    relatedPersonalities: ['Sultan Barghash bin Said', 'Sayyida Salme (Emily Ruete)'],
    relatedEvents: ['Inauguration of Beit al-Ajaib (1883)'],
    relatedArchives: ['Beit al-Ajaib Seafront Photograph (1907)'],
    audioStory: null,
    references: [
      {
        title: 'Stone Town of Zanzibar - World Heritage List No. 173',
        author: 'UNESCO World Heritage Centre',
        year: '2000',
        type: 'Institutional Record',
        url: 'https://whc.unesco.org/en/list/173/',
        supports: '1883 completion date, architectural significance, and conservation status.',
      },
      {
        title: 'National Museums of Zanzibar Collections & Heritage Information',
        author: 'National Museums of Zanzibar',
        year: '2024',
        type: 'Museum Record',
        url: 'https://www.nationalmuseumszanzibar.go.tz/',
        supports: 'Role of Beit al-Ajaib as a ceremonial palace and national museum.',
      },
    ],
    addedAt: '2026-12-21',
    lastUpdated: '2026-12-23',
  },
  {
    id: 'kizimkazi-dimbani-mosque',
    slug: 'kizimkazi-dimbani-mosque',
    name: 'Kizimkazi Dimbani Mosque',
    alternativeNames: ['Shirazi Mosque of Kizimkazi', 'Msikiti wa Kizimkazi'],
    islandId: 'unguja',
    island: 'Unguja',
    regionId: 'kusini-unguja',
    region: 'Kusini Unguja',
    district: 'Kusini District',
    locality: 'Dimbani, Kizimkazi',
    category: 'Religious Heritage',
    period: 'Medieval Swahili Era',
    dateDisplay: '500 AH / 1107 CE (Mihrab Inscription)',
    dateUncertainty: 'confirmed',
    shortDescription:
      'A historic coastal mosque in southern Unguja preserving a carved Kufic inscription dated 500 AH (1107 CE), one of the oldest dated Islamic inscriptions in East Africa.',
    introduction:
      'Located in the fishing village of Dimbani in southern Unguja, Kizimkazi Mosque is a living place of worship and one of the most important early heritage sites on the East African coast.',
    historicalBackground:
      'Although the present walls and roof were rebuilt in the 18th century, the inner prayer niche (mihrab) still holds beautifully carved coral-stone panels with floral Kufic Arabic script dated to the year 500 AH (1107 CE).',
    originAndEstablishment:
      'The carved inscription names Sheikh al-Sayyid Abi Amran al-Hasan as the patron who ordered the building of the mosque in 500 AH (1107 CE).',
    foundersOrPersonalities: [
      { name: 'Sheikh al-Sayyid Abi Amran al-Hasan', role: 'Named in the 500 AH (1107 CE) Kufic inscription' },
    ],
    historicalPurpose:
      'A Friday mosque and spiritual centre for the early coastal Swahili Muslim community of southern Unguja.',
    historicalSignificance:
      'Provides direct physical proof of early Islam, skilled coral carving, and Indian Ocean trade connections in Zanzibar more than 900 years ago.',
    connectedEvents: [
      'Carving of the Kufic mihrab inscription (500 AH / 1107 CE)',
      '18th-century rebuilding of the outer mosque structure (c. 1770s)',
    ],
    currentCondition:
      'Well maintained and still in active daily use as a mosque. Visitors are welcomed respectfully outside prayer times.',
    historicalPhotos: [],
    presentPhotos: [VERIFIED_MEDIA.kizimkaziEntrance, VERIFIED_MEDIA.kizimkaziCalligraphy],
    relatedPersonalities: [],
    relatedEvents: ['Dating of the Kizimkazi Mosque Mihrab Inscription (500 AH / 1107 CE)'],
    relatedArchives: ['Kufic Calligraphy Detail, Kizimkazi Mosque (2023)'],
    audioStory: null,
    references: [
      {
        title: 'The Kufic Inscriptions of Kizimkazi Mosque, Zanzibar',
        author: 'S. Flury (Journal of the Royal Asiatic Society)',
        year: '1922',
        type: 'Peer-Reviewed Journal',
        url: 'https://www.jstor.org/',
        supports: 'Reading and dating of the 500 AH (1107 CE) Kufic mihrab inscription.',
      },
    ],
    addedAt: '2026-12-22',
    lastUpdated: '2026-12-23',
  },
  {
    id: 'stone-town-historic-core',
    slug: 'stone-town-historic-core',
    name: 'Stone Town Historic Quarter',
    alternativeNames: ['Mji Mkongwe'],
    islandId: 'unguja',
    island: 'Unguja',
    regionId: 'mjini-magharibi',
    region: 'Mjini Magharibi',
    district: 'Mjini (Urban District)',
    locality: 'Stone Town',
    category: 'Historic Town',
    period: 'Sultanate Era (19th Century)',
    dateDisplay: '19th Century Urban Core (UNESCO 2000)',
    dateUncertainty: 'confirmed',
    shortDescription:
      'The historic heart of Zanzibar City, famous for its coral-stone houses, carved wooden doors, narrow lanes, and blend of Swahili, Arab, Indian, and European styles.',
    introduction:
      'Stone Town, or Mji Mkongwe, is a living historic town built mostly from local coral stone and mangrove timber. Its winding streets, shaded verandas, and bustling markets reflect centuries of Indian Ocean trade.',
    historicalBackground:
      'While fishing settlements existed here earlier, Stone Town grew rapidly in the 1830s and 1840s after Sultan Said bin Sultan made Zanzibar his main capital. Merchants, sailors, and craftspeople from across the region built homes, mosques, temples, and shops here.',
    originAndEstablishment:
      'Developed mainly during the 19th century on a triangular peninsula jutting into the Indian Ocean, keeping its narrow pedestrian street pattern almost unchanged.',
    foundersOrPersonalities: [
      { name: 'Sultan Said bin Sultan', role: 'Established Zanzibar as the Omani Sultanate capital in the 1830s-1840s' },
    ],
    historicalPurpose:
      'Commercial, political, and cultural capital of the Zanzibar Sultanate and a major Indian Ocean port.',
    historicalSignificance:
      'Inscribed by UNESCO in 2000 as an outstanding example of a Swahili coastal trading town that preserves its historic townscape and diverse cultural traditions.',
    connectedEvents: [
      'Growth as capital of the Omani Sultanate (1830s-1840s)',
      'UNESCO World Heritage List inscription (2000)',
    ],
    currentCondition:
      'Active historic city neighbourhood with ongoing conservation efforts managed by the Stone Town Conservation and Development Authority.',
    historicalPhotos: [VERIFIED_MEDIA.archiveEngraving1875, VERIFIED_MEDIA.archiveOldHarem1920],
    presentPhotos: [VERIFIED_MEDIA.stoneTownPanorama, VERIFIED_MEDIA.stoneTownFacade],
    relatedPersonalities: ['Sultan Barghash bin Said', 'Sayyida Salme (Emily Ruete)', 'Bi Kidude (Fatuma binti Baraka)'],
    relatedEvents: ['UNESCO World Heritage Inscription of Stone Town (2000)'],
    relatedArchives: ['19th-Century Illustration of Zanzibar (1875)'],
    audioStory: null,
    references: [
      {
        title: 'Stone Town of Zanzibar - World Heritage List No. 173',
        author: 'UNESCO World Heritage Centre',
        year: '2000',
        type: 'Institutional Record',
        url: 'https://whc.unesco.org/en/list/173/',
        supports: 'Urban history, architectural fusion, and 2000 World Heritage inscription.',
      },
    ],
    addedAt: '2026-12-23',
    lastUpdated: '2026-12-23',
  },
  {
    id: 'pujini-ruins',
    slug: 'pujini-ruins',
    name: 'Pujini Ruins (Mkama Ndume)',
    alternativeNames: ['Mkama Ndume Ruins', 'Pujini Fortified Town'],
    islandId: 'pemba',
    island: 'Pemba',
    regionId: 'kusini-pemba',
    region: 'Kusini Pemba',
    district: 'Chake Chake District',
    locality: 'Pujini (Eastern Pemba)',
    category: 'Archaeological Site',
    period: 'Medieval Swahili Era',
    dateDisplay: '15th to 16th Century',
    dateUncertainty: 'estimated',
    shortDescription:
      'A walled medieval Swahili palace complex on the eastern coast of Pemba, linked by local oral tradition to the ruler known as Mkama Ndume.',
    introduction:
      'Hidden near a tidal creek on the eastern side of Pemba, Pujini is one of the very few fortified medieval Swahili towns in East Africa. Visitors can still see thick outer ramparts, an inner palace area, and an underground shrine chamber.',
    historicalBackground:
      'Archaeological excavations show Pujini flourished in the 15th and early 16th centuries as a wealthy coastal centre trading in ceramics, beads, and local goods before being abandoned in the 16th century.',
    originAndEstablishment:
      'Archaeological studies date the main stone structures to the 15th century. Local Pemba oral tradition remembers a fierce ruler named Mkama Ndume who built the fort, though historians treat oral accounts carefully alongside physical evidence.',
    foundersOrPersonalities: [
      { name: 'Mkama Ndume (Oral Tradition)', role: 'Remembered in Pemba oral history; independent written confirmation is limited' },
    ],
    historicalPurpose:
      'Fortified residential compound, ceremonial centre, and protected coastal settlement.',
    historicalSignificance:
      'Pujini is unique in East African archaeology for its defensive earthen and coral ramparts and its preserved subterranean ritual chamber.',
    connectedEvents: [
      'Flourishing of medieval Swahili coastal towns in Pemba (15th century)',
      'Abandonment of the site during the 16th century (Estimated)',
    ],
    currentCondition:
      'Protected archaeological ruins managed as a heritage site in Kusini Pemba.',
    historicalPhotos: [],
    presentPhotos: [],
    relatedPersonalities: [],
    relatedEvents: [],
    relatedArchives: [],
    audioStory: null,
    references: [
      {
        title: 'The Swahili: The Social Landscape of a Mercantile Society',
        author: 'Mark Horton & John Middleton',
        year: '2000',
        type: 'Academic Book',
        url: 'https://www.jstor.org/',
        supports: '15th-16th century dating and archaeological layout of Pujini.',
      },
      {
        title: 'Archaeological Excavations at Pujini, Pemba',
        author: 'Adria LaViolette (Azania / Archaeological Research)',
        year: '1996',
        type: 'Peer-Reviewed Journal',
        url: 'https://www.jstor.org/',
        supports: 'Excavation findings, rampart structure, and oral tradition context.',
      },
    ],
    addedAt: '2026-12-19',
    lastUpdated: '2026-12-23',
  },
  {
    id: 'ras-mkumbuu-ruins',
    slug: 'ras-mkumbuu-ruins',
    name: 'Ras Mkumbuu Ruins',
    alternativeNames: ['Ndagoni Ruins'],
    islandId: 'pemba',
    island: 'Pemba',
    regionId: 'kusini-pemba',
    region: 'Kusini Pemba',
    district: 'Chake Chake District',
    locality: 'Ras Mkumbuu Peninsula, near Ndagoni',
    category: 'Archaeological Site',
    period: 'Medieval Swahili Era',
    dateDisplay: '14th to 16th Century (Earlier layers c. 10th-11th c.)',
    dateUncertainty: 'estimated',
    shortDescription:
      'Medieval Swahili stone ruins on a narrow peninsula in western Pemba, featuring a large pillared Friday mosque, stone houses, and pillar tombs.',
    introduction:
      'Located at the tip of the Ras Mkumbuu peninsula west of Chake Chake, this archaeological site preserves the remains of a major medieval Swahili town overlooking the Pemba Channel.',
    historicalBackground:
      'Excavations revealed a large congregational mosque with stone pillars, several merchant houses, and tall pillar tombs decorated with imported porcelain bowls. Earlier wooden settlement layers beneath the stone town date back several centuries earlier.',
    originAndEstablishment:
      'The standing coral-stone mosque and pillar tombs are generally dated by archaeologists to the 14th-15th centuries, built over an older coastal trading settlement.',
    foundersOrPersonalities: [],
    historicalPurpose:
      'Coastal trading town, port settlement, and religious centre in medieval Pemba.',
    historicalSignificance:
      'Ras Mkumbuu is one of the most extensively studied archaeological sites in Pemba and has been linked by some scholars to the medieval town of Qanbalu mentioned in early Arabic accounts (a link that remains debated among historians).',
    connectedEvents: [
      'Growth of medieval Swahili stone towns in Pemba (14th-15th century)',
      'Archaeological surveys by James Kirkman (1958) and Mark Horton (1980s-1990s)',
    ],
    currentCondition:
      'Standing coral-stone ruins exposed to coastal weather; protected heritage site.',
    historicalPhotos: [],
    presentPhotos: [],
    relatedPersonalities: [],
    relatedEvents: [],
    relatedArchives: [],
    audioStory: null,
    references: [
      {
        title: 'Excavations at Ras Mkumbuu on the Island of Pemba',
        author: 'James S. Kirkman (Tanganyika Notes and Records)',
        year: '1959',
        type: 'Archaeological Report',
        url: 'https://www.jstor.org/',
        supports: 'Dating and architectural survey of the mosque, houses, and pillar tombs.',
      },
    ],
    addedAt: '2026-12-18',
    lastUpdated: '2026-12-23',
  },
  {
    id: 'fukuchani-ruins',
    slug: 'fukuchani-ruins',
    name: 'Fukuchani Ruins',
    alternativeNames: ['Fukuchani Historic House'],
    islandId: 'unguja',
    island: 'Unguja',
    regionId: 'kaskazini-unguja',
    region: 'Kaskazini Unguja',
    district: 'Kaskazini A District',
    locality: 'Fukuchani',
    category: 'Archaeological Site',
    period: 'Portuguese & Early Omani Era',
    dateDisplay: '16th Century',
    dateUncertainty: 'estimated',
    shortDescription:
      'Historic coral-stone ruins in northern Unguja featuring a rectangular fortified house with defensive wall openings, dated by archaeologists to the 16th century.',
    introduction:
      'Situated near the northwestern coast of Unguja, the Fukuchani Ruins consist of a well-built coral-stone house surrounded by a perimeter wall with small loopholes.',
    historicalBackground:
      'The site is often associated with the Portuguese period in Zanzibar during the 16th century, though historians note that local Swahili builders and traders also used similar coral-rag construction.',
    originAndEstablishment:
      'Estimated to have been constructed in the 16th century. Exact builders and original occupants remain unconfirmed.',
    foundersOrPersonalities: [],
    historicalPurpose:
      'Believed to have served as a fortified coastal residence or trading post.',
    historicalSignificance:
      'One of the few surviving 16th-century stone structures in Kaskazini Unguja, offering insight into early coastal architecture outside Stone Town.',
    connectedEvents: ['16th-century Indian Ocean coastal trade and Portuguese presence'],
    currentCondition:
      'Open-air ruins preserved as a local historical landmark in northern Unguja.',
    historicalPhotos: [],
    presentPhotos: [],
    relatedPersonalities: [],
    relatedEvents: [],
    relatedArchives: [],
    audioStory: null,
    references: [
      {
        title: 'Zanzibar Heritage & Archaeological Inventory Studies',
        author: 'Department of Museums and Antiquities, Zanzibar',
        year: '2015',
        type: 'Government / Institutional Record',
        url: 'https://www.nationalmuseumszanzibar.go.tz/',
        supports: 'Location in Kaskazini Unguja and 16th-century estimated date.',
      },
    ],
    addedAt: '2026-12-17',
    lastUpdated: '2026-12-23',
  },
  {
    id: 'msuka-mjini-ruins',
    slug: 'msuka-mjini-ruins',
    name: 'Msuka Mjini Mosque Ruins',
    alternativeNames: ['Msuka Mjini Historic Mosque'],
    islandId: 'pemba',
    island: 'Pemba',
    regionId: 'kaskazini-pemba',
    region: 'Kaskazini Pemba',
    district: 'Micheweni District',
    locality: 'Msuka Mjini (Northern Pemba)',
    category: 'Archaeological Site',
    period: 'Medieval Swahili Era',
    dateDisplay: '15th Century (Inscribed 816 AH / 1413-1414 CE)',
    dateUncertainty: 'estimated',
    shortDescription:
      'Medieval mosque ruins at the northern tip of Pemba, known for an inscribed coral-stone mihrab dating to the early 15th century.',
    introduction:
      'Located in northern Pemba, Msuka Mjini preserves the stone walls and mihrab of a medieval Swahili mosque that once served an active northern coastal community.',
    historicalBackground:
      'Archaeological surveys recorded an Arabic inscription inside the mihrab pointing to 816 AH (1413-1414 CE), placing Msuka Mjini among the well-documented 15th-century mosques of Pemba.',
    originAndEstablishment:
      'Built of cut coral stone in the early 15th century by local Swahili craftspeople in northern Pemba.',
    foundersOrPersonalities: [],
    historicalPurpose: 'Community mosque for a medieval coastal settlement in Kaskazini Pemba.',
    historicalSignificance:
      'Demonstrates the wide spread of medieval Swahili stone architecture all the way to the northern tip of Pemba.',
    connectedEvents: ['15th-century growth of Swahili stone mosques in Pemba'],
    currentCondition:
      'Ruined coral-stone mosque walls and mihrab; preserved as an archaeological site.',
    historicalPhotos: [],
    presentPhotos: [],
    relatedPersonalities: [],
    relatedEvents: [],
    relatedArchives: [],
    audioStory: null,
    references: [
      {
        title: 'The Swahili: The Social Landscape of a Mercantile Society',
        author: 'Mark Horton & John Middleton',
        year: '2000',
        type: 'Academic Book',
        url: 'https://www.jstor.org/',
        supports: '15th-century dating and architectural documentation of Msuka Mjini.',
      },
    ],
    addedAt: '2026-12-16',
    lastUpdated: '2026-12-23',
  },
];
