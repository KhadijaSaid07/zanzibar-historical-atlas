import { ArrowLeft, Compass } from 'lucide-react';
import { PageTransition, Reveal } from '../components/animations/MotionPrimitives';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { EmptyState } from '../components/common/EmptyState';
import { SectionHeading } from '../components/common/SectionHeading';

/**
 * Clean placeholder view for upcoming modules so every navigation
 * and footer route resolves without errors during progressive development.
 */
export function ModulePlaceholderPage({
  moduleNumber,
  title,
  description,
  isNotFound = false,
}) {
  return (
    <PageTransition>
      <section className="py-16 sm:py-24">
        <Container size="narrow">
          <Reveal>
            <SectionHeading
              eyebrow={isNotFound ? 'Page Not Found' : `Scheduled · Module ${moduleNumber}`}
              title={title}
              description={description}
              as="h1"
            />
          </Reveal>

          <Reveal delay={0.12} className="mt-10">
            <EmptyState
              icon={Compass}
              title={
                isNotFound
                  ? 'We could not find the page you requested'
                  : `${title} is scheduled for Module ${moduleNumber}`
              }
              description={
                isNotFound
                  ? 'The link may have moved or is not yet available. Return to the foundation overview to continue exploring.'
                  : 'Following our progressive module-by-module build plan, this section will be designed, researched, and implemented in its dedicated module.'
              }
              actionLabel="Return Home"
              actionTo="/"
            />
          </Reveal>

          <div className="mt-8">
            <Button to="/" variant="ghost" icon={ArrowLeft} iconPosition="left">
              Back to Home
            </Button>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
