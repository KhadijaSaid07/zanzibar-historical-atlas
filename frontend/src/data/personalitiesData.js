/**
 * Documented historical personalities connected to Zanzibar's history.
 * Written in clear, simple English with explicit certainty labels and traceable sources.
 * Portraits use honest placeholders until verified public-domain portraits are attached.
 */

export const PERSONALITY_CATEGORIES = [
  'Rulers & Leaders',
  'Writers & Scholars',
  'Arts & Cultural Heritage',
];

export const PERSONALITIES = [
  {
    id: 'sayyida-salme',
    slug: 'sayyida-salme',
    fullName: 'Sayyida Salme',
    alternativeNames: ['Emily Ruete', 'Bibi Salme'],
    category: 'Writers & Scholars',
    historicalRole: 'Zanzibari Princess and Memoirist',
    historicalPeriod: 'Sultanate Era (19th Century)',
    birthInfo: '30 August 1844, Beit el-Mtoni, Unguja, Zanzibar',
    deathInfo: '29 February 1924, Jena, Germany',
    dateUncertainty: 'confirmed',
    portraits: [],
    shortIntroduction:
      'Daughter of Sultan Said bin Sultan who wrote "Memoirs of an Arabian Princess from Zanzibar" (1886), one of the earliest published autobiographies by an East African and Arab woman.',
    biography:
      'Born at Mtoni Palace on Unguja Island, Sayyida Salme grew up inside the royal court of Zanzibar, where she taught herself to write Arabic and observed daily palace life, trade, and customs. After moving to Germany in 1867 with her husband Heinrich Ruete, she wrote her famous memoirs to preserve her memories of Zanzibar for her children and readers around the world.',
    contributions: [
      'Authored "Memoirs of an Arabian Princess from Zanzibar" (first published in German in 1886).',
      'Preserved detailed first-hand records of 19th-century palace life, architecture, and society in Unguja.',
    ],
    achievements: [
      'One of the earliest known published autobiographies written by an Arab and Zanzibari woman.',
      'Her book remains a primary historical source studied by historians worldwide.',
    ],
    associatedSites: [
      { name: 'Stone Town Historic Quarter', slug: 'stone-town-historic-core' },
      { name: 'House of Wonders', slug: 'house-of-wonders' },
    ],
    relatedEvents: ['Zanzibar Becomes the Main Capital of the Omani Sultanate (1830s-1840)'],
    sources: [
      {
        title: 'Memoirs of an Arabian Princess from Zanzibar',
        author: 'Emily Ruete (Sayyida Salme)',
        year: '1886 / 1888',
        type: 'Primary Historical Source',
      },
    ],
  },
  {
    id: 'sultan-barghash',
    slug: 'sultan-barghash-bin-said',
    fullName: 'Sultan Barghash bin Said',
    alternativeNames: ['Sayyid Barghash bin Said Al-Busaidi'],
    category: 'Rulers & Leaders',
    historicalRole: 'Sultan of Zanzibar (r. 1870-1888)',
    historicalPeriod: 'Sultanate Era (19th Century)',
    birthInfo: '1837, Zanzibar',
    deathInfo: '26 March 1888, Zanzibar',
    dateUncertainty: 'confirmed',
    portraits: [],
    shortIntroduction:
      'Second Sultan of Zanzibar, remembered for building iconic Stone Town landmarks including the House of Wonders (Beit al-Ajaib), public water pipes, and Maruhubi Palace.',
    biography:
      'Barghash bin Said ruled Zanzibar from 1870 until his death in 1888. Influenced by his travels to Bombay, London, and Cairo, he modernized Stone Town with piped fresh water, public baths, printing presses, and grand seafront architecture. During his reign, the 1873 treaty formally closed the open slave market in Zanzibar.',
    contributions: [
      'Commissioned the House of Wonders (Beit al-Ajaib), completed in 1883.',
      'Built piped freshwater supply works, Hamamni Persian Baths, and Maruhubi Palace.',
      'Introduced the first printing press in Zanzibar.',
    ],
    achievements: [
      'Shaped much of the iconic Stone Town waterfront that stands today.',
      'Signed the 1873 treaty closing the public slave market in Zanzibar.',
    ],
    associatedSites: [
      { name: 'House of Wonders', slug: 'house-of-wonders' },
      { name: 'Stone Town Historic Quarter', slug: 'stone-town-historic-core' },
      { name: 'Old Fort of Zanzibar', slug: 'old-fort-zanzibar' },
    ],
    relatedEvents: ['Inauguration of the House of Wonders (1883)'],
    sources: [
      {
        title: 'Stone Town of Zanzibar - World Heritage List No. 173',
        author: 'UNESCO World Heritage Centre',
        year: '2000',
        type: 'Institutional Record',
      },
    ],
  },
  {
    id: 'bi-kidude',
    slug: 'bi-kidude',
    fullName: 'Bi Kidude',
    alternativeNames: ['Fatuma binti Baraka'],
    category: 'Arts & Cultural Heritage',
    historicalRole: 'Taarab Singer and Unyago Cultural Custodian',
    historicalPeriod: '20th Century & Heritage Conservation',
    birthInfo: 'Mfagimaringo, Zanzibar (exact birth year disputed; often estimated around the 1910s)',
    deathInfo: '17 April 2013, Zanzibar',
    dateUncertainty: 'disputed',
    portraits: [],
    shortIntroduction:
      'Beloved Zanzibari singer, drummer, and teacher who carried Swahili Taarab and Unyago traditions to international stages for decades.',
    biography:
      'Fatuma binti Baraka, universally known as Bi Kidude, grew up listening to the legendary Siti binti Saad and became one of Zanzibar’s most iconic cultural voices. Singing in Kiswahili and playing the msondo drum, she performed across East Africa, Europe, and Japan, inspiring generations of musicians.',
    contributions: [
      'Preserved and performed classic Swahili Taarab songs and traditional Unyago rhythms.',
      'Mentored young Zanzibari musicians and represented Zanzibar at international cultural festivals.',
    ],
    achievements: [
      'Awarded the prestigious WOMEX (World Music Expo) Award in 2005 for lifetime contribution to music and culture.',
      'Honoured as a national cultural icon of Zanzibar and Tanzania.',
    ],
    associatedSites: [
      { name: 'Stone Town Historic Quarter', slug: 'stone-town-historic-core' },
    ],
    relatedEvents: [],
    sources: [
      {
        title: 'WOMEX Award Archive - Bi Kidude (2005)',
        author: 'WOMEX / World Music Expo',
        year: '2005',
        type: 'Cultural Record',
      },
    ],
  },
  {
    id: 'siti-binti-saad',
    slug: 'siti-binti-saad',
    fullName: 'Siti binti Saad',
    alternativeNames: ['Mtumwa (childhood name)'],
    category: 'Arts & Cultural Heritage',
    historicalRole: 'Pioneering Taarab Vocalist',
    historicalPeriod: '20th Century & Heritage Conservation',
    birthInfo: 'c. 1880, Fumba, Unguja, Zanzibar (Estimated)',
    deathInfo: '8 July 1950, Zanzibar',
    dateUncertainty: 'estimated',
    portraits: [],
    shortIntroduction:
      'Pioneering Zanzibari singer from Fumba who transformed Taarab by singing in Kiswahili and became one of the first East African musicians recorded on gramophone in 1928.',
    biography:
      'Born in the village of Fumba in Unguja, Siti binti Saad moved to Ng’ambo in Zanzibar City where her powerful voice quickly won admiration across all parts of society. At a time when court Taarab was sung mainly in Arabic, she sang in everyday Kiswahili about real community life, dignity, and social justice.',
    contributions: [
      'Made Kiswahili the heart of popular Zanzibari Taarab music.',
      'Recorded hundreds of songs in Bombay (Mumbai) starting in 1928 with His Master’s Voice.',
    ],
    achievements: [
      'Widely regarded as the mother of Swahili Taarab music.',
      'Inspired later generations of East African musicians including Bi Kidude.',
    ],
    associatedSites: [
      { name: 'Stone Town Historic Quarter', slug: 'stone-town-historic-core' },
    ],
    relatedEvents: [],
    sources: [
      {
        title: 'Wasifu wa Siti binti Saad',
        author: 'Shaaban Robert',
        year: '1958',
        type: 'Biographical Publication',
      },
    ],
  },
  {
    id: 'sultan-said-bin-sultan',
    slug: 'sultan-said-bin-sultan',
    fullName: 'Sultan Said bin Sultan',
    alternativeNames: ['Sayyid Said bin Sultan Al-Busaidi'],
    category: 'Rulers & Leaders',
    historicalRole: 'Sultan of Muscat and Oman (r. 1806-1856)',
    historicalPeriod: 'Sultanate Era (19th Century)',
    birthInfo: '5 June 1791, Sumail, Oman',
    deathInfo: '19 October 1856, at sea near Seychelles',
    dateUncertainty: 'confirmed',
    portraits: [],
    shortIntroduction:
      'Ruler who moved his main royal capital to Zanzibar in the 1830s-1840s and expanded clove plantations across Unguja and Pemba.',
    biography:
      'Said bin Sultan strengthened Omani maritime ties across the Western Indian Ocean and established Zanzibar as the economic and diplomatic hub of his realm. Under his rule, Zanzibar signed commercial treaties with the United States, Britain, and France and became the world’s leading producer of cloves.',
    contributions: [
      'Established Zanzibar as the primary political and trade capital in the 1830s-1840s.',
      'Promoted clove cultivation across Unguja and Pemba.',
    ],
    achievements: [
      'Built Mtoni Palace and Beit al-Sahel along the Unguja coast.',
      'Opened international trade treaties linking Zanzibar to global shipping routes.',
    ],
    associatedSites: [
      { name: 'Stone Town Historic Quarter', slug: 'stone-town-historic-core' },
    ],
    relatedEvents: ['Zanzibar Becomes the Main Capital of the Omani Sultanate (1830s-1840)'],
    sources: [
      {
        title: 'Stone Town of Zanzibar - World Heritage List No. 173',
        author: 'UNESCO World Heritage Centre',
        year: '2000',
        type: 'Institutional Record',
      },
    ],
  },
];
