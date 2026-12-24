import { Lock, ShieldCheck, UserPlus } from 'lucide-react';
import { PageTransition, Reveal } from '../components/animations/MotionPrimitives';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

/**
 * Public Community Contributions landing page.
 * Directs visitors to Contributor Login or Registration; approved contributors
 * submit and track materials inside their Contributor Dashboard.
 */
export function ContributionsPage() {
  const { user } = useAuth();
  const { t } = useLanguage();

  const isContributor = user?.role === 'CONTRIBUTOR';

  return (
    <PageTransition>
      <section className="bg-coastal-mist pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Unguja & Pemba"
              title={t('pages.contributeTitle')}
              description={t('pages.contributeDesc')}
              as="h1"
            />
          </Reveal>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-[28px] bg-soft-white p-7 shadow-[0_18px_46px_-26px_rgba(14,56,58,0.18)] ring-1 ring-border-warm sm:p-10 lg:col-span-7">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-tinted text-heritage">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-editorial text-3xl font-medium text-charcoal">
                {t('pages.contributeAuthTitle')}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                Register for a contributor account and wait for administrator approval. Once
                approved, sign in to submit historical sites, photographs, documents, or oral
                histories from your Contributor Dashboard.
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Button to="/login" variant="primary" size="lg" icon={Lock} iconPosition="left">
                  {t('pages.signIn')}
                </Button>
                <Button
                  to="/register"
                  variant="secondary"
                  size="lg"
                  icon={UserPlus}
                  iconPosition="left"
                >
                  {t('pages.createAccount')}
                </Button>
                {isContributor && (
                  <Button to="/contributor/dashboard" variant="terracotta" size="lg">
                    Open Contributor Dashboard
                  </Button>
                )}
              </div>
            </div>

            <div className="rounded-[28px] bg-ocean-gallery p-7 text-ivory sm:p-9 lg:col-span-5">
              <h3 className="inline-flex items-center gap-2 font-editorial text-2xl font-medium text-ivory">
                <ShieldCheck className="h-5 w-5 text-sandstone" aria-hidden="true" />
                <span>How Review Works</span>
              </h3>
              <ol className="mt-5 space-y-3 text-sm text-ivory/85">
                <li>1. Register as a contributor.</li>
                <li>2. Wait for an administrator to approve your account.</li>
                <li>3. Sign in and submit your historical material or correction.</li>
                <li>4. Administrators review and approve before anything is published.</li>
              </ol>
            </div>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
