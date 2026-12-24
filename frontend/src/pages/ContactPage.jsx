import { ArrowRight, Info, MessageCircle, MessageSquare, Users } from 'lucide-react';
import { PageTransition, Reveal } from '../components/animations/MotionPrimitives';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { useLanguage } from '../context/LanguageContext';

export function ContactPage() {
  const { t } = useLanguage();
  return (
    <PageTransition>
      <section className="bg-coastal-mist pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container size="narrow">
          <Reveal>
            <SectionHeading
              eyebrow={t('footer.directChat')}
              title={t('pages.contactTitle')}
              description={t('pages.contactDesc')}
              as="h1"
            />
          </Reveal>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container size="narrow">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Official WhatsApp / Phone supplied by user */}
            <div className="rounded-[26px] bg-ocean-gallery p-7 text-ivory">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-charcoal-soft text-sandstone">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-editorial text-2xl font-medium text-ivory">
                Direct WhatsApp &amp; Phone Chat
              </h2>
              <p className="mt-2 text-sm text-ivory/80">
                Chat directly with us for questions, heritage suggestions, or collaboration:
              </p>
              <p className="mt-4 font-mono text-lg font-medium text-sandstone">
                +255 675 788 310
              </p>
              <div className="mt-6">
                <Button
                  href="https://wa.me/255675788310"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="light"
                  icon={ArrowRight}
                >
                  Open WhatsApp Chat
                </Button>
              </div>
            </div>

            {/* Visitor Feedback & Contributions */}
            <div className="space-y-5">
              <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm">
                <h2 className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-charcoal">
                  <MessageSquare className="h-5 w-5 text-gold" aria-hidden="true" />
                  <span>Visitor Feedback</span>
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                  Report a website issue, share a suggestion, or flag a historical detail for
                  review without creating an account.
                </p>
                <div className="mt-4">
                  <Button to="/feedback" variant="primary" size="sm" icon={ArrowRight}>
                    Open Feedback Form
                  </Button>
                </div>
              </div>

              <div className="rounded-[26px] bg-soft-white p-6 ring-1 ring-border-warm">
                <h2 className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-charcoal">
                  <Users className="h-5 w-5 text-gold" aria-hidden="true" />
                  <span>Submit Historical Records</span>
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                  Share missing sites, photographs, documents, or oral histories for review.
                </p>
                <div className="mt-4">
                  <Button to="/contribute" variant="secondary" size="sm" icon={ArrowRight}>
                    Go to Contributions
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl bg-soft-white p-5 text-xs leading-relaxed text-ink-muted ring-1 ring-border-warm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-heritage" aria-hidden="true" />
            <p>
              <strong className="text-charcoal">Verified Details Policy:</strong> Only officially
              supplied contact details are published here. Institutional email addresses, physical
              office addresses, and social media links will be added once formally confirmed.
            </p>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
