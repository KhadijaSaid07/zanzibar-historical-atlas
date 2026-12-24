import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  AudioLines,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  History,
  Images,
  Landmark,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { ImageReveal, PageTransition, Reveal } from '../components/animations/MotionPrimitives';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { EditorialImage } from '../components/common/EditorialImage';
import { EmptyState } from '../components/common/EmptyState';
import { UncertaintyBadge } from '../components/common/UncertaintyBadge';
import { getHistoricalSiteBySlug } from '../services/historicalSitesService';

const DETAIL_TABS = [
  { id: 'history', label: 'History & Background', icon: History },
  { id: 'location', label: 'Location & Condition', icon: MapPin },
  { id: 'photos', label: 'Photos & Audio', icon: Images },
  { id: 'sources', label: 'Sources & Related', icon: BookOpen },
];

/**
 * Module 3: Individual Historical Site Detail Page.
 * Organizes all 23 historical record fields into clear, readable tabs.
 */
export function HistoricalSiteDetailPage() {
  const { slug } = useParams();
  const site = getHistoricalSiteBySlug(slug);
  const [activeTab, setActiveTab] = useState('history');

  if (!site) {
    return (
      <PageTransition>
        <section className="py-16 sm:py-24">
          <Container size="narrow">
            <EmptyState
              icon={Landmark}
              title="Historical site not found"
              description="We could not find a published historical site with that link. Browse all sites across Unguja and Pemba instead."
              actionLabel="Back to Historical Sites"
              actionTo="/historical-sites"
            />
          </Container>
        </section>
      </PageTransition>
    );
  }

  const heroPhoto = site.presentPhotos[0] || site.historicalPhotos[0] || null;

  return (
    <PageTransition>
      {/* Top Breadcrumb & Hero Header */}
      <section className="bg-coastal-mist pt-8 pb-14 sm:pt-12 sm:pb-18">
        <Container>
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <Link to="/" className="hover:text-charcoal">
              Home
            </Link>
            <span>/</span>
            <Link to="/historical-sites" className="hover:text-charcoal">
              Historical Sites
            </Link>
            <span>/</span>
            <span className="font-medium text-charcoal">{site.name}</span>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <Reveal className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-soft-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta ring-1 ring-border-warm">
                  {site.category}
                </span>
                <UncertaintyBadge status={site.dateUncertainty} />
              </div>

              <h1 className="font-editorial text-4xl font-medium leading-[1.08] text-charcoal sm:text-5xl">
                {site.name}
              </h1>

              {site.alternativeNames.length > 0 && (
                <p className="text-sm text-ink-muted">
                  <strong className="font-medium text-charcoal">Also known as:</strong>{' '}
                  {site.alternativeNames.join(', ')}
                </p>
              )}

              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                {site.introduction}
              </p>

              {/* Quick Fact Chips */}
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                <div className="rounded-2xl bg-soft-white p-4 ring-1 ring-border-warm">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                    <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>Location</span>
                  </p>
                  <p className="mt-1 font-medium text-charcoal">
                    {site.island} - {site.region}
                  </p>
                  {site.locality && <p className="text-xs text-ink-muted">{site.locality}</p>}
                </div>

                <div className="rounded-2xl bg-soft-white p-4 ring-1 ring-border-warm">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                    <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>Historical Date &amp; Period</span>
                  </p>
                  <p className="mt-1 font-medium text-charcoal">{site.dateDisplay}</p>
                  <p className="text-xs text-ink-muted">{site.period}</p>
                </div>
              </div>
            </Reveal>

            {/* Right Lead Photo */}
            <ImageReveal className="rounded-[28px] lg:col-span-5">
              <EditorialImage
                src={heroPhoto?.src}
                alt={heroPhoto?.alt || site.name}
                aspect="4/3"
                priority
                caption={heroPhoto?.title}
                attribution={
                  heroPhoto
                    ? `${heroPhoto.artist} (${heroPhoto.date}, ${heroPhoto.license} - ${heroPhoto.source})`
                    : undefined
                }
                placeholderLabel={`${site.name} - Verified photo pending`}
                className="rounded-[28px]"
              />
            </ImageReveal>
          </div>
        </Container>
      </section>

      {/* Tabbed Reading Area */}
      <section className="py-12 sm:py-16">
        <Container>
          {/* Tab Bar */}
          <div
            role="tablist"
            aria-label="Historical site sections"
            className="mb-10 flex flex-wrap gap-2 rounded-[22px] bg-surface-tinted p-2"
          >
            {DETAIL_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-soft-white' : 'text-charcoal hover:text-heritage'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="site-detail-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-2xl bg-charcoal"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: History & Background */}
          {activeTab === 'history' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-8">
                <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm sm:p-8">
                  <h2 className="font-editorial text-2xl font-medium text-charcoal">
                    Historical Background
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-muted">
                    {site.historicalBackground}
                  </p>
                </div>

                <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm sm:p-8">
                  <h2 className="font-editorial text-2xl font-medium text-charcoal">
                    Origin &amp; Establishment
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-muted">
                    {site.originAndEstablishment}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm">
                    <h3 className="font-editorial text-xl font-medium text-charcoal">
                      Historical Purpose
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {site.historicalPurpose}
                    </p>
                  </div>

                  <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm">
                    <h3 className="font-editorial text-xl font-medium text-charcoal">
                      Why It Matters
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {site.historicalSignificance}
                    </p>
                  </div>
                </div>
              </div>

              {/* Side Column: Founders & Connected Events */}
              <div className="space-y-6 lg:col-span-4">
                <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm">
                  <h3 className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-charcoal">
                    <Users className="h-4.5 w-4.5 text-gold" aria-hidden="true" />
                    <span>Founders &amp; Key People</span>
                  </h3>
                  {site.foundersOrPersonalities.length > 0 ? (
                    <ul className="mt-4 space-y-3">
                      {site.foundersOrPersonalities.map((person) => (
                        <li
                          key={person.name}
                          className="rounded-xl bg-ivory p-3.5 text-sm"
                        >
                          <p className="font-medium text-charcoal">{person.name}</p>
                          <p className="mt-0.5 text-xs text-ink-muted">{person.role}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm text-ink-muted">
                      Original founders are not confirmed in surviving written records.
                    </p>
                  )}
                </div>

                <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm">
                  <h3 className="font-editorial text-xl font-medium text-charcoal">
                    Connected Historical Events
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                    {site.connectedEvents.map((eventText) => (
                      <li key={eventText} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        <span>{eventText}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Location & Condition */}
          {activeTab === 'location' && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm sm:p-8">
                <h2 className="font-editorial text-2xl font-medium text-charcoal">
                  Geographical Classification
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                  Clear island and region record for Zanzibar (Unguja and Pemba):
                </p>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex justify-between gap-4 border-b border-border-warm pb-3">
                    <dt className="text-olive">Island</dt>
                    <dd className="font-medium text-charcoal">{site.island}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-border-warm pb-3">
                    <dt className="text-olive">Region</dt>
                    <dd className="font-medium text-charcoal">{site.region}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-border-warm pb-3">
                    <dt className="text-olive">District</dt>
                    <dd className="font-medium text-charcoal">
                      {site.district || 'Under verification'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-olive">Locality</dt>
                    <dd className="font-medium text-charcoal">
                      {site.locality || 'Under verification'}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <Button
                    to={`/historical-sites?island=${site.islandId}&region=${site.regionId}`}
                    variant="secondary"
                    size="sm"
                  >
                    See More Sites in {site.region}
                  </Button>
                </div>
              </div>

              <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm sm:p-8">
                <h2 className="font-editorial text-2xl font-medium text-charcoal">
                  Current Condition
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {site.currentCondition}
                </p>

                <div className="mt-6 flex items-center gap-2 rounded-2xl bg-ivory px-4 py-3 text-xs text-ink-muted">
                  <Clock className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>
                    Record last updated: <strong className="text-charcoal">{site.lastUpdated}</strong>
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Photos & Audio */}
          {activeTab === 'photos' && (
            <div className="space-y-10">
              <div>
                <h2 className="font-editorial text-2xl font-medium text-charcoal">
                  Present-Day Photographs
                </h2>
                {site.presentPhotos.length > 0 ? (
                  <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {site.presentPhotos.map((photo) => (
                      <EditorialImage
                        key={photo.src}
                        src={photo.src}
                        alt={photo.alt}
                        aspect="16/10"
                        caption={photo.title}
                        attribution={`${photo.artist} (${photo.date}, ${photo.license} - ${photo.source})`}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mt-4">
                    <EmptyState
                      icon={Images}
                      title="Present-day verified photographs pending"
                      description="We only publish authentic photographs verified to represent this exact site with clear licence permission."
                    />
                  </div>
                )}
              </div>

              <div>
                <h2 className="font-editorial text-2xl font-medium text-charcoal">
                  Historical Photographs
                </h2>
                {site.historicalPhotos.length > 0 ? (
                  <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {site.historicalPhotos.map((photo) => (
                      <EditorialImage
                        key={photo.src}
                        src={photo.src}
                        alt={photo.alt}
                        aspect="16/10"
                        caption={`${photo.title} (${photo.date})`}
                        attribution={`${photo.artist} - ${photo.license} (${photo.source})`}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mt-4">
                    <EmptyState
                      icon={Images}
                      title="No verified historical photographs attached yet"
                      description="Archival photographs for this site will be added once verified from institutional collections or community contributions."
                    />
                  </div>
                )}
              </div>

              <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm">
                <h2 className="inline-flex items-center gap-2 font-editorial text-2xl font-medium text-charcoal">
                  <AudioLines className="h-5 w-5 text-gold" aria-hidden="true" />
                  <span>Audio Storytelling</span>
                </h2>
                <p className="mt-2.5 text-sm text-ink-muted">
                  {site.audioStory
                    ? site.audioStory.title
                    : 'No verified audio recording is linked to this site yet. Visit Audio Stories to explore available narrations and transcripts.'}
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: Sources & Related */}
          {activeTab === 'sources' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <h2 className="font-editorial text-2xl font-medium text-charcoal">
                  References &amp; Sources
                </h2>
                {site.references.map((ref) => (
                  <article
                    key={ref.title}
                    className="rounded-[22px] bg-soft-white p-5 ring-1 ring-border-warm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-olive">
                      <span className="font-semibold uppercase tracking-[0.14em] text-terracotta">
                        {ref.type}
                      </span>
                      <span>{ref.year}</span>
                    </div>
                    <h3 className="mt-1.5 font-editorial text-lg font-medium text-charcoal">
                      {ref.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">{ref.author}</p>
                    <p className="mt-2 text-xs text-ink-muted">
                      <strong className="text-charcoal">Supports:</strong> {ref.supports}
                    </p>
                    {ref.url && (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-heritage hover:text-terracotta"
                      >
                        <span>Visit Source</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </article>
                ))}
              </div>

              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-[24px] bg-soft-white p-6 ring-1 ring-border-warm">
                  <h3 className="font-editorial text-xl font-medium text-charcoal">
                    Related Records
                  </h3>
                  <div className="mt-4 space-y-4 text-sm">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-olive">
                        Related Personalities
                      </p>
                      <p className="mt-1 text-ink-muted">
                        {site.relatedPersonalities.length > 0
                          ? site.relatedPersonalities.join(', ')
                          : 'None linked yet.'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-olive">
                        Related Events
                      </p>
                      <p className="mt-1 text-ink-muted">
                        {site.relatedEvents.length > 0
                          ? site.relatedEvents.join(', ')
                          : 'None linked yet.'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-olive">
                        Related Archives
                      </p>
                      <p className="mt-1 text-ink-muted">
                        {site.relatedArchives.length > 0
                          ? site.relatedArchives.join(', ')
                          : 'None linked yet.'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-[22px] bg-surface-tinted p-5 text-xs leading-relaxed text-ink-muted">
                  <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-heritage" aria-hidden="true" />
                  <p>
                    Notice a historical detail that should be updated or have a primary source to
                    share? Use the{' '}
                    <Link to="/feedback" className="font-medium text-charcoal underline">
                      Feedback form
                    </Link>{' '}
                    to help keep this record accurate.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Back link */}
          <div className="mt-12 border-t border-border-warm pt-8">
            <Button to="/historical-sites" variant="secondary" icon={ArrowLeft} iconPosition="left">
              Back to All Historical Sites
            </Button>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
