import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, AudioLines, BookOpen, ChevronDown, MapPin, Mic } from 'lucide-react';
import { PageTransition, Reveal, StaggerGroup, StaggerItem } from '../components/animations/MotionPrimitives';
import { AudioStoryPlayer } from '../components/common/AudioStoryPlayer';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { AUDIO_STORIES } from '../data/audioStoriesData';

/**
 * Module 10: Audio Storytelling page with accessible playback, single story image,
 * narrator/source metadata, related links, and expandable transcripts.
 */
export function AudioStoriesPage() {
  const [openTranscriptId, setOpenTranscriptId] = useState(AUDIO_STORIES[0].id);
  const { t } = useLanguage();

  return (
    <PageTransition>
      <section className="bg-coastal-mist pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t('home.audioEyebrow')}
              title={t('pages.audioTitle')}
              description={t('pages.audioDesc')}
              as="h1"
            />
          </Reveal>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <StaggerGroup className="space-y-8">
            {AUDIO_STORIES.map((story) => {
              const isTranscriptOpen = openTranscriptId === story.id;
              return (
                <StaggerItem key={story.id}>
                  <article className="overflow-hidden rounded-[28px] bg-soft-white p-5 shadow-[0_16px_42px_-24px_rgba(15,61,62,0.18)] ring-1 ring-border-warm sm:p-7">
                    <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
                      {/* Single Story Image */}
                      <div className="lg:col-span-4">
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-surface-tinted">
                          <img
                            src={story.image.src}
                            alt={story.image.alt}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="mt-2 text-[11px] text-olive">
                          Photo: {story.image.artist} ({story.image.date}, {story.image.license})
                        </p>
                      </div>

                      {/* Story Content & Player */}
                      <div className="space-y-4 lg:col-span-8">
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-tinted px-3 py-1 font-medium text-charcoal">
                            <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                            <span>
                              {story.island} - {story.region}
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-olive">
                            <AudioLines className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                            <span>{story.durationLabel}</span>
                          </span>
                        </div>

                        <h2 className="font-editorial text-2xl font-medium text-charcoal sm:text-3xl">
                          {story.title}
                        </h2>

                        <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                          {story.description}
                        </p>

                        <AudioStoryPlayer
                          title={story.title}
                          audioUrl={story.audioUrl}
                          transcript={story.transcript}
                          recordingStatus={story.recordingStatus}
                        />

                        {/* Narrator & Source Info */}
                        <div className="grid grid-cols-1 gap-2 text-xs text-ink-muted sm:grid-cols-2">
                          <p className="inline-flex items-center gap-1.5">
                            <Mic className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                            <span>
                              <strong className="text-charcoal">Narrator:</strong> {story.narrator}
                            </span>
                          </p>
                          <p className="inline-flex items-center gap-1.5">
                            <BookOpen className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                            <span>
                              <strong className="text-charcoal">Source:</strong> {story.source}
                            </span>
                          </p>
                        </div>

                        {/* Related Links & Transcript Toggle */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-warm pt-4">
                          <div className="flex flex-wrap gap-2">
                            {story.relatedLinks.map((link) => (
                              <Link
                                key={link.to}
                                to={link.to}
                                className="inline-flex items-center gap-1 rounded-full bg-surface-tinted px-3.5 py-1.5 text-xs font-medium text-charcoal hover:bg-charcoal hover:text-soft-white"
                              >
                                <span>{link.label}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              setOpenTranscriptId(isTranscriptOpen ? null : story.id)
                            }
                            aria-expanded={isTranscriptOpen}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-heritage hover:text-terracotta cursor-pointer"
                          >
                            <span>{isTranscriptOpen ? 'Hide Transcript' : 'Read Transcript'}</span>
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${
                                isTranscriptOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>

                        {isTranscriptOpen && (
                          <div className="rounded-2xl bg-ivory p-5 text-sm leading-relaxed text-ink-muted ring-1 ring-border-warm">
                            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-olive">
                              Transcript
                            </p>
                            <p>{story.transcript}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* Oral History Contribution Note */}
          <div className="mt-12 rounded-[28px] bg-ocean-gallery p-7 text-ivory sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div className="max-w-2xl space-y-2">
              <h3 className="font-editorial text-2xl font-medium text-ivory">
                Preserve Oral History from Unguja or Pemba
              </h3>
              <p className="text-sm leading-relaxed text-ivory/80">
                Have a recorded oral history with speaker consent? Submit it for administrator
                review so future generations can hear Zanzibar’s heritage directly.
              </p>
            </div>
            <div className="mt-5 shrink-0 lg:mt-0">
              <Button to="/contribute" variant="light">
                Submit Oral History
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
