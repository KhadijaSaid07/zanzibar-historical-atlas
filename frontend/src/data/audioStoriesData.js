import { VERIFIED_MEDIA } from './homeData';

/**
 * Curated Audio Storytelling scripts & metadata.
 * Note: audioUrl is null until verified studio or field recordings are uploaded
 * through the administrator interface. Visitors can read the full transcript or
 * use the clearly labelled browser Read-Aloud preview.
 */
export const AUDIO_STORIES = [
  {
    id: 'audio-old-fort',
    title: 'Inside Ngome Kongwe: Stone Town’s Oldest Standing Building',
    island: 'Unguja',
    region: 'Mjini Magharibi',
    durationLabel: '2 min read / narration',
    recordingStatus: 'Transcript ready - Verified studio/field audio pending upload',
    narrator: 'Zanzibar Historical Atlas Editorial Desk (Read-Aloud Preview)',
    source: 'Based on UNESCO World Heritage List No. 173 & Francis Barrow Pearce (1920)',
    audioUrl: null,
    image: VERIFIED_MEDIA.oldFortDetail,
    description:
      'Hear the story of how Omani builders raised the thick coral-stone walls of the Old Fort at the end of the 17th century, and how it changed from a harbour fortress into a cultural gathering space.',
    relatedLinks: [
      { label: 'Old Fort of Zanzibar', to: '/historical-sites/old-fort-zanzibar' },
      { label: 'Old Fort Construction Event', to: '/events/construction-of-old-fort-1699' },
    ],
    transcript:
      'Standing along the seafront of Stone Town, Ngome Kongwe - the Old Fort - is the oldest surviving building in the historic quarter. After Omani forces ended Portuguese control along the coast in 1698, builders used local coral stone and lime mortar to raise thick defensive walls and rounded towers over an earlier Portuguese site. Over the next three centuries, the fort served as a garrison, a prison, and even a depot for the old Bububu railway. Today, its open courtyard welcomes artists, musicians, and families from across Zanzibar.',
  },
  {
    id: 'audio-kizimkazi',
    title: 'Carved in Coral: The 1107 CE Inscription of Kizimkazi Mosque',
    island: 'Unguja',
    region: 'Kusini Unguja',
    durationLabel: '2 min read / narration',
    recordingStatus: 'Transcript ready - Verified studio/field audio pending upload',
    narrator: 'Zanzibar Historical Atlas Editorial Desk (Read-Aloud Preview)',
    source: 'Based on S. Flury (1922) epigraphic study & Kizimkazi Dimbani site records',
    audioUrl: null,
    image: VERIFIED_MEDIA.kizimkaziCalligraphy,
    description:
      'Discover why a quiet coastal mosque in southern Unguja holds one of East Africa’s most important early Islamic inscriptions, carved more than nine hundred years ago.',
    relatedLinks: [
      { label: 'Kizimkazi Dimbani Mosque', to: '/historical-sites/kizimkazi-dimbani-mosque' },
      { label: 'Kizimkazi Inscription Event', to: '/events/kizimkazi-mihrab-inscription-1107' },
    ],
    transcript:
      'In the coastal village of Dimbani in Kusini Unguja stands Kizimkazi Mosque, still used every day for prayer. Although its outer walls were rebuilt in the eighteenth century, the curved prayer niche inside preserves finely carved coral-stone panels in Kufic Arabic script. Dated to the year 500 AH, or 1107 CE, the inscription names the patron Sheikh al-Sayyid Abi Amran al-Hasan and stands as lasting proof of Zanzibar’s deep maritime ties across the Indian Ocean.',
  },
  {
    id: 'audio-house-of-wonders',
    title: 'Beit al-Ajaib: Why People Called It the House of Wonders',
    island: 'Unguja',
    region: 'Mjini Magharibi',
    durationLabel: '2 min read / narration',
    recordingStatus: 'Transcript ready - Verified studio/field audio pending upload',
    narrator: 'Zanzibar Historical Atlas Editorial Desk (Read-Aloud Preview)',
    source: 'Based on UNESCO World Heritage Centre & National Museums of Zanzibar',
    audioUrl: null,
    image: VERIFIED_MEDIA.houseOfWonders1907,
    description:
      'Learn how Sultan Barghash bin Said’s 1883 ceremonial palace brought electric lights, wide cast-iron verandas, and East Africa’s first elevator to the Stone Town seafront.',
    relatedLinks: [
      { label: 'House of Wonders', to: '/historical-sites/house-of-wonders' },
      { label: 'Sultan Barghash bin Said', to: '/personalities/sultan-barghash-bin-said' },
    ],
    transcript:
      'When Beit al-Ajaib opened on Mizingani Road in 1883, visitors from across the islands gathered in amazement. Commissioned by Sultan Barghash bin Said as a ceremonial palace, it was the tallest building on the seafront, the first building in Zanzibar to have electric lighting, and the first in East Africa with a mechanical elevator. Though damaged in 1896 and again during conservation works in 2020, Beit al-Ajaib remains one of Zanzibar’s most cherished historical landmarks.',
  },
];
