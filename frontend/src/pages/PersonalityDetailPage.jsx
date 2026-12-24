import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Award, BookOpen, Calendar, Landmark, User } from 'lucide-react';
import { PageTransition, Reveal } from '../components/animations/MotionPrimitives';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { EditorialImage } from '../components/common/EditorialImage';
import { EmptyState } from '../components/common/EmptyState';
import { UncertaintyBadge } from '../components/common/UncertaintyBadge';
import { getPersonalityBySlug } from '../services/personalitiesService';

/**
 * Module 6: Individual Historical Personality Profile Page.
 */
export function PersonalityDetailPage() {
  const { slug } = useParams();
  const person = getPersonalityBySlug(slug);

  if (!person) {
    return (
      <PageTransition>
        <section className="py-16 sm:py-24">
          <Container size="narrow">
            <EmptyState
              icon={User}
              title="Personality profile not found"
              description="Return to the Historical Personalities directory to explore all published profiles."
              actionLabel="Back to Personalities"
              actionTo="/personalities"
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
            <Link to="/personalities" className="hover:text-charcoal">
              Personalities
            </Link>
            <span>/</span>
            <span className="font-medium text-charcoal">{person.fullName}</span>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <Reveal className="space-y-5 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-soft-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta ring-1 ring-border-warm">
                  {person.category}
                </span>
                <UncertaintyBadge status={person.dateUncertainty} />
              </div>

              <h1 className="font-editorial text-4xl font-medium text-charcoal sm:text-5xl">
                {person.fullName}
              </h1>

              {person.alternativeNames.length > 0 && (
                <p className="text-sm text-ink-muted">
                  <strong className="text-charcoal">Also known as:</strong>{' '}
                  {person.alternativeNames.join(', ')}
                </p>
              )}

              <p className="text-base font-medium text-heritage">{person.historicalRole}</p>

              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                {person.shortIntroduction}
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-soft-white p-4 ring-1 ring-border-warm">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                    <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>Birth</span>
                  </p>
                  <p className="mt-1 text-sm font-medium text-charcoal">{person.birthInfo}</p>
                </div>
                <div className="rounded-2xl bg-soft-white p-4 ring-1 ring-border-warm">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                    <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>Death</span>
                  </p>
                  <p className="mt-1 text-sm font-medium text-charcoal">{person.deathInfo}</p>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-4">
              <EditorialImage
                src={person.portraits[0]?.src}
                alt={person.fullName}
                aspect="3/4"
                placeholderLabel={`${person.fullName} - Verified portrait pending`}
                className="rounded-[26px]"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm sm:p-8">
                <h2 className="font-editorial text-2xl font-medium text-charcoal">Biography</h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">{person.biography}</p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm">
                  <h3 className="font-editorial text-xl font-medium text-charcoal">
                    Contributions
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                    {person.contributions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm">
                  <h3 className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-charcoal">
                    <Award className="h-4.5 w-4.5 text-gold" aria-hidden="true" />
                    <span>Achievements</span>
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                    {person.achievements.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm">
                <h3 className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-charcoal">
                  <Landmark className="h-4.5 w-4.5 text-gold" aria-hidden="true" />
                  <span>Associated Historical Sites</span>
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {person.associatedSites.map((site) => (
                    <Link
                      key={site.slug}
                      to={`/historical-sites/${site.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-surface-tinted px-3.5 py-2 text-xs font-medium text-charcoal transition-colors hover:bg-charcoal hover:text-soft-white"
                    >
                      <span>{site.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm">
                <h3 className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-charcoal">
                  <BookOpen className="h-4.5 w-4.5 text-gold" aria-hidden="true" />
                  <span>Supporting Sources</span>
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {person.sources.map((src) => (
                    <li key={src.title} className="rounded-xl bg-ivory p-3.5">
                      <p className="font-medium text-charcoal">{src.title}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {src.author} ({src.year}) - {src.type}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-border-warm pt-8">
            <Button to="/personalities" variant="secondary" icon={ArrowLeft} iconPosition="left">
              Back to Personalities
            </Button>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
