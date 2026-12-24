/**
 * Primary navigation and footer link definitions.
 * Shared across desktop header, mobile drawer, and footer.
 */

export const PRIMARY_NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Historical Sites', to: '/historical-sites' },
  { label: 'Explore by Region', to: '/regions' },
  { label: 'Timeline', to: '/timeline' },
  { label: 'Personalities', to: '/personalities' },
  { label: 'Events', to: '/events' },
];

export const COLLECTIONS_NAV_ITEMS = [
  {
    label: 'Digital Archives',
    to: '/archives',
    description: 'Photographs, manuscripts, maps, and historical documents.',
  },
  {
    label: 'Then and Now',
    to: '/then-and-now',
    description: 'Side-by-side comparisons of historical and present-day views.',
  },
  {
    label: 'Audio Stories',
    to: '/audio-stories',
    description: 'Curated historical narrations and documented oral traditions.',
  },
];

export const SECONDARY_NAV_ITEMS = [
  { label: 'About', to: '/about' },
];

export const ALL_NAV_ITEMS = [
  ...PRIMARY_NAV_ITEMS,
  ...COLLECTIONS_NAV_ITEMS,
  ...SECONDARY_NAV_ITEMS,
];

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English', dir: 'ltr' },
  { code: 'sw', label: 'Kiswahili', nativeLabel: 'Kiswahili', dir: 'ltr' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', dir: 'rtl' },
  { code: 'ur', label: 'Urdu (Pakistan)', nativeLabel: 'اردو', dir: 'rtl' },
  { code: 'tr', label: 'Turkish', nativeLabel: 'Türkçe', dir: 'ltr' },
];

export const HISTORICAL_UNCERTAINTY_LABELS = {
  confirmed: { label: 'Confirmed', tone: 'olive' },
  estimated: { label: 'Estimated', tone: 'gold' },
  disputed: { label: 'Disputed', tone: 'terracotta' },
  oral_tradition: { label: 'Oral Tradition', tone: 'heritage' },
  unknown: { label: 'Unknown', tone: 'sandstone' },
};
