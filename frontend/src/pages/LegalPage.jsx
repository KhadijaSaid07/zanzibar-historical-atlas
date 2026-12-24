import { PageTransition, Reveal } from '../components/animations/MotionPrimitives';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';

/**
 * Clean Privacy Policy and Terms & Conditions page.
 */
export function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';

  return (
    <PageTransition>
      <section className="bg-coastal-mist pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container size="narrow">
          <Reveal>
            <SectionHeading
              eyebrow="Platform Policies"
              title={isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
              description={
                isPrivacy
                  ? 'How Zanzibar Historical Atlas handles visitor feedback and contributor information.'
                  : 'Guidelines for using historical texts, archival photographs, and community submissions.'
              }
              as="h1"
            />
          </Reveal>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container size="narrow">
          <div className="space-y-6 rounded-[28px] bg-soft-white p-7 text-sm leading-relaxed text-ink-muted ring-1 ring-border-warm sm:p-9 sm:text-base">
            {isPrivacy ? (
              <>
                <div>
                  <h2 className="font-editorial text-2xl font-medium text-charcoal">
                    1. Browsing Without an Account
                  </h2>
                  <p className="mt-2">
                    Public visitors can explore all historical sites, regions, timelines,
                    personalities, events, archives, and audio stories without creating an account.
                  </p>
                </div>
                <div>
                  <h2 className="font-editorial text-2xl font-medium text-charcoal">
                    2. Visitor Feedback Privacy
                  </h2>
                  <p className="mt-2">
                    Information submitted through the Visitor Feedback form (such as email,
                    optional name, and message) is kept private and is never published on the
                    public website. It is used solely to review suggestions, fix errors, and
                    respond when needed.
                  </p>
                </div>
                <div>
                  <h2 className="font-editorial text-2xl font-medium text-charcoal">
                    3. Community Contributions &amp; Oral History Consent
                  </h2>
                  <p className="mt-2">
                    Contributor submissions are reviewed by administrators before publication. Oral
                    histories require documented speaker consent and attribution.
                  </p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <h2 className="font-editorial text-2xl font-medium text-charcoal">
                    1. Educational &amp; Heritage Purpose
                  </h2>
                  <p className="mt-2">
                    Zanzibar Historical Atlas is an educational cultural heritage platform dedicated
                    to accurate historical information about Unguja and Pemba.
                  </p>
                </div>
                <div>
                  <h2 className="font-editorial text-2xl font-medium text-charcoal">
                    2. Photograph &amp; Archive Licences
                  </h2>
                  <p className="mt-2">
                    Every photograph and archive item displays its creator, source, and usage
                    licence (such as Public Domain or Creative Commons Attribution). Visitors must
                    respect each item’s licence and attribution requirements.
                  </p>
                </div>
                <div>
                  <h2 className="font-editorial text-2xl font-medium text-charcoal">
                    3. Historical Accuracy &amp; Corrections
                  </h2>
                  <p className="mt-2">
                    Historical dates and accounts are clearly labelled as Confirmed, Estimated,
                    Disputed, Oral Tradition, or Unknown. Please use the Feedback form to report
                    any needed correction with supporting sources.
                  </p>
                </div>
              </>
            )}
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
