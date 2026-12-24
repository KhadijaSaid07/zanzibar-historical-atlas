import { PageTransition } from '../components/animations/MotionPrimitives';
import { ArchivesAndComparisonSection } from '../features/home/ArchivesAndComparisonSection';
import { DiscoverAndRegionsSection } from '../features/home/DiscoverAndRegionsSection';
import { HeritageIntroSection } from '../features/home/HeritageIntroSection';
import { HeroSection } from '../features/home/HeroSection';
import { TimelineAndStoriesSection } from '../features/home/TimelineAndStoriesSection';

/**
 * Module 2: Immersive Zanzibar Historical Atlas Homepage.
 * Composes sections 1–12 cleanly; sections 13 (Feedback invitation) and 14 (Footer)
 * are rendered globally by MainLayout.
 */
export function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <HeritageIntroSection />
      <DiscoverAndRegionsSection />
      <TimelineAndStoriesSection />
      <ArchivesAndComparisonSection />
    </PageTransition>
  );
}
