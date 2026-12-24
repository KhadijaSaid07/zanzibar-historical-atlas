import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, BookOpen, Calendar, Landmark, MapPin, Users } from 'lucide-react';
import { PageTransition, Reveal } from '../components/animations/MotionPrimitives';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { EditorialImage } from '../components/common/EditorialImage';
import { EmptyState } from '../components/common/EmptyState';
import { UncertaintyBadge } from '../components/common/UncertaintyBadge';
import { getEventBySlug } from '../services/eventsService';

/**
 * Module 7: Individual Historical Event Detail Page.
 */
export function EventDetailPage() {
  const { slug } = useParams();
  const event = getEventBySlug(slug);

  if (!event) {
    return (
      <PageTransition>
        <section className="py-16 sm:py-24">
          <Container size="narrow">
            <EmptyState
              icon={Calendar}
              title="Historical event not found"
              description="Return to the Historical Events page to browse all documented events."
              actionLabel="Back to Events"
              actionTo="/events"
            />
          </Container>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="bg-coastal-mist pt-8 pb-14 sm:pt-12 sm:pb-16">
        <Container>
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <Link to="/" className="hover:text-charcoal">
              Home
            </Link>
            <span>/</span>
            <Link to="/events" className="hover:text-charcoal">
              Historical Events
            </Link>
            <span>/</span>
            <span className="font-medium text-charcoal">{event.title}</span>
          </div>

          <Reveal className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-soft-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-terracotta ring-1 ring-border-warm">
                {event.period}
              </span>
              <UncertaintyBadge status={event.uncertaintyStatus} />
            </div>

            <h1 className="font-editorial text-4xl font-medium text-charcoal sm:text-5xl">
              {event.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1.5 font-medium text-heritage">
                <Calendar className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{event.dateDisplay}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>
                  {event.island} - {event.region} ({event.location})
                </span>
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm sm:p-8">
                <h2 className="font-editorial text-2xl font-medium text-charcoal">
                  Historical Background
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {event.historicalBackground}
                </p>
              </div>

              <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm sm:p-8">
                <h2 className="font-editorial text-2xl font-medium text-charcoal">
                  What Happened
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {event.detailedDescription}
                </p>
              </div>

              <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm sm:p-8">
                <h2 className="font-editorial text-2xl font-medium text-charcoal">
                  Historical Significance
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {event.historicalSignificance}
                </p>
              </div>

              {event.media.length > 0 && (
                <div className="space-y-4">
                  <h2 className="font-editorial text-2xl font-medium text-charcoal">
                    Photographs &amp; Documents
                  </h2>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {event.media.map((photo) => (
                      <EditorialImage
                        key={photo.src}
                        src={photo.src}
                        alt={photo.alt}
                        aspect="16/10"
                        caption={`${photo.title} (${photo.date})`}
                        attribution={`${photo.artist} - ${photo.license}`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm">
                <h3 className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-charcoal">
                  <Landmark className="h-4.5 w-4.5 text-gold" aria-hidden="true" />
                  <span>Related Historical Sites</span>
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {event.relatedSites.map((site) => (
                    <Link
                      key={site.slug}
                      to={`/historical-sites/${site.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-surface-tinted px-3.5 py-2 text-xs font-medium text-charcoal hover:bg-charcoal hover:text-soft-white"
                    >
                      <span>{site.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>

              {event.associatedPersonalities.length > 0 && (
                <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm">
                  <h3 className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-charcoal">
                    <Users className="h-4.5 w-4.5 text-gold" aria-hidden="true" />
                    <span>Associated Personalities</span>
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {event.associatedPersonalities.map((person) => (
                      <Link
                        key={person.slug}
                        to={`/personalities/${person.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3.5 py-2 text-xs font-medium text-charcoal ring-1 ring-border-warm hover:bg-charcoal hover:text-soft-white"
                      >
                        <span>{person.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm">
                <h3 className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-charcoal">
                  <BookOpen className="h-4.5 w-4.5 text-gold" aria-hidden="true" />
                  <span>References</span>
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {event.references.map((ref) => (
                    <li key={ref.title} className="rounded-xl bg-ivory p-3.5">
                      <p className="font-medium text-charcoal">{ref.title}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {ref.author} ({ref.year})
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-border-warm pt-8">
            <Button to="/events" variant="secondary" icon={ArrowLeft} iconPosition="left">
              Back to Historical Events
            </Button>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
