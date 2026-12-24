import { useState } from 'react';
import { ArrowRight, BookOpen, Check, Layers, MapPin, ShieldCheck } from 'lucide-react';
import {
  PageTransition,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/animations/MotionPrimitives';
import { HistoricalCard } from '../components/cards/HistoricalCard';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { CardSkeletonGrid, LoadingState } from '../components/common/LoadingState';
import { SectionHeading } from '../components/common/SectionHeading';
import { UncertaintyBadge } from '../components/common/UncertaintyBadge';
import { ISLAND_ALL, ISLANDS, getRegionsByIsland } from '../data/regions';

const BRAND_COLORS = [
  { name: 'Warm Ivory', hex: '#F7F4ED', swatchClass: 'bg-ivory', role: 'Primary canvas' },
  { name: 'Soft White', hex: '#FCFBF8', swatchClass: 'bg-soft-white', role: 'Elevated cards' },
  { name: 'Deep Charcoal', hex: '#24231F', swatchClass: 'bg-charcoal', role: 'Primary ink' },
  { name: 'Heritage Brown', hex: '#79543B', swatchClass: 'bg-heritage', role: 'Primary accent' },
  { name: 'Sandstone', hex: '#C6A987', swatchClass: 'bg-sandstone', role: 'Warm framing' },
  { name: 'Muted Terracotta', hex: '#A65F45', swatchClass: 'bg-terracotta', role: 'Editorial accent' },
  { name: 'Antique Gold', hex: '#B49A65', swatchClass: 'bg-gold', role: 'Archival highlight' },
  { name: 'Muted Olive', hex: '#77765D', swatchClass: 'bg-olive', role: 'Secondary metadata' },
];

const SAMPLE_CARDS = [
  {
    id: 'sample-1',
    title: 'Sample Site Card - Unguja Layout',
    island: 'Unguja',
    region: 'Mjini Magharibi',
    category: 'Architecture',
    dateLabel: 'Period preview',
    uncertaintyStatus: 'confirmed',
    description:
      'Demonstration of the reusable historical card component showing structured island and region metadata, category tagging, and archival framing.',
    to: '/historical-sites',
  },
  {
    id: 'sample-2',
    title: 'Sample Site Card - Pemba Layout',
    island: 'Pemba',
    region: 'Kusini Pemba',
    category: 'Archaeological Site',
    dateLabel: 'Estimated period',
    uncertaintyStatus: 'estimated',
    description:
      'Demonstrates clear separation of island and administrative region alongside uncertainty badges so unverified dates are never overstated.',
    to: '/regions',
  },
  {
    id: 'sample-3',
    title: 'Sample Archive Card - Disputed Date',
    island: 'Unguja',
    region: 'Kusini Unguja',
    category: 'Cultural Heritage',
    dateLabel: 'Under review',
    uncertaintyStatus: 'disputed',
    description:
      'Cards remain calm, readable, and balanced across mobile, tablet, and desktop viewports with graceful placeholder states during development.',
    to: '/archives',
  },
];

/**
 * Module 1 showcase page: demonstrates the design foundation, shared components,
 * geography structure, and UI states. Will be replaced by the full Homepage in Module 2.
 */
export function DesignFoundationPage() {
  const [selectedIsland, setSelectedIsland] = useState(ISLAND_ALL);
  const [activeStateTab, setActiveStateTab] = useState('loading');
  const [retryCount, setRetryCount] = useState(0);

  const visibleRegions = getRegionsByIsland(selectedIsland);

  return (
    <PageTransition>
      {/* Editorial Foundation Header */}
      <section className="border-b border-border-warm bg-soft-white py-16 sm:py-24">
        <Container>
          <Reveal className="max-w-3xl space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-ivory px-3.5 py-1 text-xs font-medium uppercase tracking-[0.18em] text-heritage">
              <Layers className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Module 1 · Design Foundation &amp; Shared Components</span>
            </p>

            <h1 className="font-editorial text-4xl font-medium tracking-tight text-charcoal sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              Discover the Past.
              <span className="block text-heritage">Preserve Our History.</span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              This foundational preview verifies the Zanzibar Historical Atlas visual language,
              editorial typography, colour palette, responsive navigation, global footer, five-region
              geographical structure, animation primitives, and reusable UI states before building
              the full Homepage in Module 2.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button to="/historical-sites" variant="primary" size="lg" icon={ArrowRight}>
                Preview Route Structure
              </Button>
              <Button to="/feedback" variant="secondary" size="lg">
                Test Feedback Route
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Brand Colour System */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Brand Palette"
              title="Historical & Cultural Colour System"
              description="A restrained, museum-inspired palette rooted in warm ivory, stone, heritage brown, antique gold, and muted earth tones."
            />
          </Reveal>

          <StaggerGroup className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
            {BRAND_COLORS.map((color) => (
              <StaggerItem key={color.hex}>
                <div className="overflow-hidden rounded-2xl border border-border-warm bg-soft-white">
                  <div
                    className={`h-24 w-full border-b border-border-warm/70 ${color.swatchClass}`}
                    aria-hidden="true"
                  />
                  <div className="p-4">
                    <p className="font-editorial text-base font-medium text-charcoal">
                      {color.name}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-heritage">{color.hex}</p>
                    <p className="mt-1 text-xs text-ink-muted">{color.role}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Typography & Buttons */}
      <section className="border-y border-border-warm bg-soft-white py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="space-y-6 lg:col-span-7">
              <SectionHeading
                eyebrow="Typography"
                title="Editorial Hierarchy & Readability"
                description="Playfair Display anchors headings with historical dignity, paired with Inter for clear long-form reading across screens."
              />

              <div className="space-y-5 rounded-2xl border border-border-warm bg-ivory p-6 sm:p-8">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-olive">
                    Display Heading · Playfair Display
                  </p>
                  <p className="mt-1 font-editorial text-3xl font-medium text-charcoal sm:text-4xl">
                    Every Place Has a Story.
                  </p>
                </div>
                <div className="hairline-divider" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-olive">
                    Section Heading · Playfair Display
                  </p>
                  <p className="mt-1 font-editorial text-2xl font-medium text-charcoal">
                    Unguja &amp; Pemba Cultural Heritage
                  </p>
                </div>
                <div className="hairline-divider" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-olive">
                    Body Copy · Inter
                  </p>
                  <p className="mt-1 text-base leading-relaxed text-ink-muted">
                    Carefully spaced paragraphs with generous line height ensure archival essays,
                    oral traditions, and historical citations remain comfortable to read on both
                    mobile phones and desktop monitors.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="space-y-6 lg:col-span-5">
              <SectionHeading
                eyebrow="Interactive Controls"
                title="Buttons & Verification Labels"
                description="Touch-friendly controls (44px+ targets) and transparent historical certainty badges."
              />

              <div className="space-y-6 rounded-2xl border border-border-warm bg-ivory p-6 sm:p-8">
                <div>
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-olive">
                    Button Variants
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="primary" icon={ArrowRight}>
                      Primary Action
                    </Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="terracotta">Terracotta</Button>
                    <Button variant="subtle">Subtle</Button>
                    <Button variant="ghost">Ghost Link</Button>
                  </div>
                </div>

                <div className="hairline-divider" />

                <div>
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-olive">
                    Historical Uncertainty Labels
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <UncertaintyBadge status="confirmed" />
                    <UncertaintyBadge status="estimated" />
                    <UncertaintyBadge status="disputed" />
                    <UncertaintyBadge status="oral_tradition" />
                    <UncertaintyBadge status="unknown" />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Geographical Classification Verification */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Geographical Standard"
              title="Unguja & Pemba - Five Administrative Regions"
              description="Structured Island -> Region classification shared consistently across discovery, search, filtering, and administration."
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedIsland(ISLAND_ALL)}
                className={`min-h-[40px] rounded-full border px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  selectedIsland === ISLAND_ALL
                    ? 'border-heritage bg-heritage text-soft-white'
                    : 'border-border-strong bg-soft-white text-charcoal hover:border-heritage'
                }`}
              >
                All Islands (5 Regions)
              </button>
              {ISLANDS.map((island) => (
                <button
                  key={island.id}
                  type="button"
                  onClick={() => setSelectedIsland(island.id)}
                  className={`min-h-[40px] rounded-full border px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                    selectedIsland === island.id
                      ? 'border-heritage bg-heritage text-soft-white'
                      : 'border-border-strong bg-soft-white text-charcoal hover:border-heritage'
                  }`}
                >
                  {island.name} ({island.regions.length})
                </button>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleRegions.map((region) => (
                <div
                  key={region.id}
                  className="flex items-start justify-between rounded-2xl border border-border-warm bg-soft-white p-5"
                >
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-heritage">
                      <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>{region.islandName}</span>
                    </p>
                    <h3 className="mt-1.5 font-editorial text-xl font-medium text-charcoal">
                      {region.name}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">
                      Island &rarr; Region &rarr; District &rarr; Locality
                    </p>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-tinted text-heritage">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Historical Cards Preview */}
      <section className="border-y border-border-warm bg-soft-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Reusable Cards"
              title="Historical Card & Editorial Image System"
              description="Clearly labelled development sample cards illustrating hover transitions, image framing, and metadata layout. Verified historical sites will be added in Module 3."
              actionLabel="Preview Sites Route"
              actionTo="/historical-sites"
            />
          </Reveal>

          <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SAMPLE_CARDS.map((card) => (
              <StaggerItem key={card.id}>
                <HistoricalCard
                  title={card.title}
                  description={card.description}
                  island={card.island}
                  region={card.region}
                  category={card.category}
                  dateLabel={card.dateLabel}
                  uncertaintyStatus={card.uncertaintyStatus}
                  to={card.to}
                  isPlaceholderImage
                  isSample
                />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* System States Showcase */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Resilient UX"
              title="Loading, Empty & Error States"
              description="Every data-driven module shares calm, accessible feedback states while loading records, handling empty regions, or recovering from API errors."
            />
          </Reveal>

          <Reveal delay={0.1} className="mt-8">
            <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="UI State Previews">
              {[
                { id: 'loading', label: 'Loading & Skeletons' },
                { id: 'empty', label: 'Empty State' },
                { id: 'error', label: 'Error State' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={activeStateTab === tab.id}
                  onClick={() => setActiveStateTab(tab.id)}
                  className={`min-h-[40px] rounded-full border px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                    activeStateTab === tab.id
                      ? 'border-charcoal bg-charcoal text-ivory'
                      : 'border-border-strong bg-soft-white text-charcoal hover:border-heritage'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeStateTab === 'loading' && (
              <div className="space-y-6">
                <LoadingState message="Loading verified Zanzibar historical records..." />
                <CardSkeletonGrid count={3} />
              </div>
            )}

            {activeStateTab === 'empty' && (
              <EmptyState
                icon={BookOpen}
                title="No verified historical sites published for this region yet"
                description="Rather than inventing placeholder history, unpopulated regions display a clear status until records are verified by an administrator."
                actionLabel="Suggest a Historical Site"
                actionTo="/feedback"
              />
            )}

            {activeStateTab === 'error' && (
              <ErrorState
                title="Could not connect to the historical archive service"
                message={
                  retryCount > 0
                    ? `Retry triggered (${retryCount}). Backend API integration will be connected in Module 17.`
                    : 'A temporary connection issue occurred while retrieving records. You can retry safely below.'
                }
                onRetry={() => setRetryCount((count) => count + 1)}
              />
            )}
          </Reveal>

          <Reveal delay={0.12} className="mt-10">
            <div className="flex items-start gap-3 rounded-2xl border border-border-warm bg-soft-white p-5 text-sm text-ink-muted">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
              <p>
                <strong className="font-medium text-charcoal">Accuracy Commitment:</strong> All
                cards and state examples above are explicitly marked as Module 1 development
                previews. Verified historical records, dates, photographs, and authoritative sources
                will be introduced progressively starting from Module 2 and Module 3.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </PageTransition>
  );
}
