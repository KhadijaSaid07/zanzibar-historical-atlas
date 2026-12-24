/**
 * Configurable historical periods and documented chronological entries for Zanzibar.
 * Periods are kept separate so administrators can manage them cleanly in Module 16.
 */

export const TIMELINE_PERIODS = [
  {
    id: 'medieval-swahili',
    name: 'Medieval Swahili Era',
    span: 'c. 10th - 15th Century',
    summary: 'Growth of coastal stone towns, early mosques, and Indian Ocean maritime trade across Unguja and Pemba.',
  },
  {
    id: 'portuguese-early-omani',
    name: 'Portuguese & Early Omani Era',
    span: '16th - 18th Century',
    summary: 'Portuguese coastal presence followed by Omani naval control and the building of coastal forts.',
  },
  {
    id: 'sultanate-era',
    name: 'Sultanate Era',
    span: '19th Century',
    summary: 'Zanzibar becomes the capital of the Omani Sultanate, expanding Stone Town architecture, clove trade, and diplomacy.',
  },
  {
    id: 'twentieth-century-modern',
    name: '20th Century & Heritage Conservation',
    span: '1900 - Present',
    summary: 'Modern political change, independence, union, and international recognition of Zanzibar’s cultural heritage.',
  },
];

export const TIMELINE_ENTRIES = [
  {
    id: 'tl-kizimkazi-1107',
    sortYear: 1107,
    periodId: 'medieval-swahili',
    periodName: 'Medieval Swahili Era',
    dateDisplay: '500 AH / 1107 CE',
    uncertaintyStatus: 'confirmed',
    island: 'Unguja',
    region: 'Kusini Unguja',
    title: 'Kufic Inscription Carved at Kizimkazi Dimbani Mosque',
    description:
      'A carved coral-stone inscription inside the mihrab of Kizimkazi Mosque records its patron and the date 500 AH (1107 CE). It is one of the oldest dated Islamic inscriptions in East Africa.',
    relatedSites: [{ name: 'Kizimkazi Dimbani Mosque', slug: 'kizimkazi-dimbani-mosque' }],
    relatedPersonalities: ['Sheikh al-Sayyid Abi Amran al-Hasan (named in inscription)'],
    references: [
      {
        title: 'The Kufic Inscriptions of Kizimkazi Mosque, Zanzibar',
        author: 'S. Flury (Journal of the Royal Asiatic Society)',
        year: '1922',
      },
    ],
  },
  {
    id: 'tl-ras-mkumbuu-14th',
    sortYear: 1350,
    periodId: 'medieval-swahili',
    periodName: 'Medieval Swahili Era',
    dateDisplay: '14th - 15th Century',
    uncertaintyStatus: 'estimated',
    island: 'Pemba',
    region: 'Kusini Pemba',
    title: 'Stone Town and Pillared Mosque Flourish at Ras Mkumbuu',
    description:
      'Archaeological digs on the Ras Mkumbuu peninsula show a thriving Swahili stone town with a large pillared Friday mosque, merchant houses, and pillar tombs overlooking the Pemba Channel.',
    relatedSites: [{ name: 'Ras Mkumbuu Ruins', slug: 'ras-mkumbuu-ruins' }],
    relatedPersonalities: [],
    references: [
      {
        title: 'Excavations at Ras Mkumbuu on the Island of Pemba',
        author: 'James S. Kirkman',
        year: '1959',
      },
    ],
  },
  {
    id: 'tl-msuka-mjini-1413',
    sortYear: 1413,
    periodId: 'medieval-swahili',
    periodName: 'Medieval Swahili Era',
    dateDisplay: '816 AH / 1413-1414 CE (Inscribed)',
    uncertaintyStatus: 'estimated',
    island: 'Pemba',
    region: 'Kaskazini Pemba',
    title: 'Mosque Built at Msuka Mjini in Northern Pemba',
    description:
      'Local Swahili builders constructed a cut coral-stone mosque at the northern tip of Pemba. Archaeological surveys recorded an inscription inside the mihrab pointing to 816 AH.',
    relatedSites: [{ name: 'Msuka Mjini Mosque Ruins', slug: 'msuka-mjini-ruins' }],
    relatedPersonalities: [],
    references: [
      {
        title: 'The Swahili: The Social Landscape of a Mercantile Society',
        author: 'Mark Horton & John Middleton',
        year: '2000',
      },
    ],
  },
  {
    id: 'tl-pujini-15th',
    sortYear: 1460,
    periodId: 'medieval-swahili',
    periodName: 'Medieval Swahili Era',
    dateDisplay: '15th - Early 16th Century',
    uncertaintyStatus: 'estimated',
    island: 'Pemba',
    region: 'Kusini Pemba',
    title: 'Fortified Complex Built at Pujini',
    description:
      'A walled coral-stone compound grew on the eastern coast of Pemba. Local oral traditions connect the site to a ruler called Mkama Ndume, while archaeologists date its main stone buildings to the 15th century.',
    relatedSites: [{ name: 'Pujini Ruins (Mkama Ndume)', slug: 'pujini-ruins' }],
    relatedPersonalities: ['Mkama Ndume (Oral Tradition)'],
    references: [
      {
        title: 'Archaeological Excavations at Pujini, Pemba',
        author: 'Adria LaViolette',
        year: '1996',
      },
    ],
  },
  {
    id: 'tl-fukuchani-16th',
    sortYear: 1550,
    periodId: 'portuguese-early-omani',
    periodName: 'Portuguese & Early Omani Era',
    dateDisplay: '16th Century',
    uncertaintyStatus: 'estimated',
    island: 'Unguja',
    region: 'Kaskazini Unguja',
    title: 'Coastal Stone Structure Built at Fukuchani',
    description:
      'A fortified rectangular coral-stone house with defensive wall openings was built near the northern coast of Unguja during the era of Portuguese coastal presence.',
    relatedSites: [{ name: 'Fukuchani Ruins', slug: 'fukuchani-ruins' }],
    relatedPersonalities: [],
    references: [
      {
        title: 'Zanzibar Heritage & Archaeological Inventory Studies',
        author: 'Department of Museums and Antiquities, Zanzibar',
        year: '2015',
      },
    ],
  },
  {
    id: 'tl-old-fort-1699',
    sortYear: 1699,
    periodId: 'portuguese-early-omani',
    periodName: 'Portuguese & Early Omani Era',
    dateDisplay: 'Late 17th Century (c. 1699)',
    uncertaintyStatus: 'estimated',
    island: 'Unguja',
    region: 'Mjini Magharibi',
    title: 'Construction of the Old Fort (Ngome Kongwe)',
    description:
      'After Omani forces ended Portuguese rule on the coast in 1698, they built the Old Fort on the Stone Town waterfront to guard the harbour. It remains the oldest standing building in Stone Town.',
    relatedSites: [{ name: 'Old Fort of Zanzibar', slug: 'old-fort-zanzibar' }],
    relatedPersonalities: [],
    references: [
      {
        title: 'Stone Town of Zanzibar - World Heritage List No. 173',
        author: 'UNESCO World Heritage Centre',
        year: '2000',
      },
    ],
  },
  {
    id: 'tl-capital-1840',
    sortYear: 1840,
    periodId: 'sultanate-era',
    periodName: 'Sultanate Era',
    dateDisplay: '1830s - 1840',
    uncertaintyStatus: 'confirmed',
    island: 'Unguja',
    region: 'Mjini Magharibi',
    title: 'Zanzibar Becomes the Main Capital of the Omani Sultanate',
    description:
      'Sultan Said bin Sultan moved his primary court from Muscat to Zanzibar, turning Stone Town into a major centre of diplomacy, clove production, and Indian Ocean shipping.',
    relatedSites: [{ name: 'Stone Town Historic Quarter', slug: 'stone-town-historic-core' }],
    relatedPersonalities: ['Sultan Said bin Sultan', 'Sayyida Salme (Emily Ruete)'],
    references: [
      {
        title: 'Stone Town of Zanzibar - World Heritage List No. 173',
        author: 'UNESCO World Heritage Centre',
        year: '2000',
      },
    ],
  },
  {
    id: 'tl-house-of-wonders-1883',
    sortYear: 1883,
    periodId: 'sultanate-era',
    periodName: 'Sultanate Era',
    dateDisplay: '1883',
    uncertaintyStatus: 'confirmed',
    island: 'Unguja',
    region: 'Mjini Magharibi',
    title: 'Inauguration of the House of Wonders (Beit al-Ajaib)',
    description:
      'Built by Sultan Barghash bin Said as a ceremonial palace, Beit al-Ajaib was the first building in Zanzibar with electricity and the first in East Africa with an elevator.',
    relatedSites: [{ name: 'House of Wonders', slug: 'house-of-wonders' }],
    relatedPersonalities: ['Sultan Barghash bin Said'],
    references: [
      {
        title: 'National Museums of Zanzibar Heritage Information',
        author: 'National Museums of Zanzibar',
        year: '2024',
      },
    ],
  },
  {
    id: 'tl-unesco-2000',
    sortYear: 2000,
    periodId: 'twentieth-century-modern',
    periodName: '20th Century & Heritage Conservation',
    dateDisplay: '2000',
    uncertaintyStatus: 'confirmed',
    island: 'Unguja',
    region: 'Mjini Magharibi',
    title: 'Stone Town Inscribed on the UNESCO World Heritage List',
    description:
      'UNESCO recognized Stone Town for its living Swahili townscape and unique blend of African, Arab, Indian, and European architectural traditions.',
    relatedSites: [
      { name: 'Stone Town Historic Quarter', slug: 'stone-town-historic-core' },
      { name: 'Old Fort of Zanzibar', slug: 'old-fort-zanzibar' },
      { name: 'House of Wonders', slug: 'house-of-wonders' },
    ],
    relatedPersonalities: [],
    references: [
      {
        title: 'UNESCO World Heritage Committee, 24th Session (List No. 173)',
        author: 'UNESCO World Heritage Centre',
        year: '2000',
      },
    ],
  },
];
