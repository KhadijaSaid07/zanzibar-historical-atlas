import { useState } from 'react';
import { CheckCircle2, Info, Lock, MessageCircle, Paperclip, Send } from 'lucide-react';
import { PageTransition, Reveal } from '../components/animations/MotionPrimitives';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { FEEDBACK_CATEGORIES, submitVisitorFeedback } from '../services/feedbackService';
import { hasNumbers, stripNumbers } from '../utils/validation';

/**
 * Module 13: Visitor Feedback page.
 * Open to every visitor without creating an account. Feedback is kept private
 * and never displayed publicly.
 */
export function FeedbackPage() {
  const { t } = useLanguage();
  const [category, setCategory] = useState(FEEDBACK_CATEGORIES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setAttachmentName(file ? `${file.name} (${Math.round(file.size / 1024)} KB)` : '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (name.trim() && hasNumbers(name)) {
      setError('Name cannot contain numbers.');
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address so our team can respond if needed.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setError('Please write a short message (at least 10 characters).');
      return;
    }

    const record = await submitVisitorFeedback({
      category,
      name: name.trim(),
      email: trimmedEmail,
      message: trimmedMessage,
      attachmentName,
    });

    setSubmittedRecord(record);
    setCategory(FEEDBACK_CATEGORIES[0]);
    setName('');
    setEmail('');
    setMessage('');
    setAttachmentName('');
  };

  return (
    <PageTransition>
      <section className="bg-coastal-mist pt-10 pb-14 sm:pt-14 sm:pb-16">
        <Container size="narrow">
          <Reveal>
            <SectionHeading
              eyebrow={t('footer.feedbackTag')}
              title={t('pages.feedbackTitle')}
              description={t('pages.feedbackDesc')}
              as="h1"
            />
          </Reveal>
        </Container>
      </section>

      <section className="py-12 sm:py-18">
        <Container size="narrow">
          {submittedRecord ? (
            <div
              role="status"
              className="rounded-[28px] bg-soft-white p-8 text-center shadow-[0_18px_46px_-26px_rgba(15,61,62,0.18)] ring-1 ring-border-warm sm:p-10"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface-tinted text-heritage">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-editorial text-3xl font-medium text-charcoal">
                Thank You for Your Feedback
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
                Your message under <strong className="text-charcoal">{submittedRecord.category}</strong>{' '}
                was recorded on{' '}
                <strong className="text-charcoal">
                  {new Date(submittedRecord.submittedAt).toLocaleString()}
                </strong>
                . Visitor feedback is kept private and reviewed directly by our administrators.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Button onClick={() => setSubmittedRecord(null)} variant="primary">
                  Send Another Message
                </Button>
                <Button to="/" variant="secondary">
                  Return Home
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[28px] bg-soft-white p-6 shadow-[0_18px_46px_-26px_rgba(15,61,62,0.18)] ring-1 ring-border-warm sm:p-8 lg:col-span-8"
              >
                {error && (
                  <p
                    role="alert"
                    className="mb-5 rounded-2xl bg-terracotta/10 px-4 py-3 text-xs font-medium text-terracotta"
                  >
                    {error}
                  </p>
                )}

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="fb-category"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-olive"
                    >
                      Feedback Category
                    </label>
                    <select
                      id="fb-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="min-h-[46px] w-full rounded-2xl border border-border-strong bg-ivory px-4 text-sm text-charcoal"
                    >
                      {FEEDBACK_CATEGORIES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fb-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-olive"
                      >
                        Name (Optional)
                      </label>
                      <input
                        id="fb-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(stripNumbers(e.target.value))}
                        placeholder="Your name (letters only)"
                        className="min-h-[46px] w-full rounded-2xl border border-border-strong bg-ivory px-4 text-sm text-charcoal"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fb-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-olive"
                      >
                        Email Address *
                      </label>
                      <input
                        id="fb-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="min-h-[46px] w-full rounded-2xl border border-border-strong bg-ivory px-4 text-sm text-charcoal"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="fb-message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-olive"
                    >
                      Message *
                    </label>
                    <textarea
                      id="fb-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your suggestion, historical note, or problem report here..."
                      className="w-full rounded-2xl border border-border-strong bg-ivory p-4 text-sm text-charcoal"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="fb-attachment"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-olive"
                    >
                      Attachment (Optional)
                    </label>
                    <label className="flex min-h-[46px] items-center gap-2.5 rounded-2xl border border-dashed border-border-strong bg-ivory px-4 py-2.5 text-xs text-ink-muted hover:border-heritage cursor-pointer">
                      <Paperclip className="h-4 w-4 text-gold" aria-hidden="true" />
                      <span>{attachmentName || 'Choose a screenshot or document (optional)'}</span>
                      <input
                        id="fb-attachment"
                        type="file"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div className="pt-1">
                    <Button type="submit" variant="primary" size="lg" icon={Send}>
                      Send Feedback
                    </Button>
                  </div>
                </div>
              </form>

              <div className="space-y-5 lg:col-span-4">
                <div className="rounded-[24px] bg-soft-white p-6 ring-1 ring-border-warm">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-heritage">
                    <Lock className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>Private &amp; Secure</span>
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                    Visitor messages are never displayed publicly. Only platform administrators can
                    view and respond to feedback inside the Admin Dashboard.
                  </p>
                </div>

                <div className="rounded-[24px] bg-ocean-gallery p-6 text-ivory">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sandstone">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Direct Chat</span>
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ivory/80">
                    Prefer to chat directly on WhatsApp? Reach us anytime at +255 675 788 310.
                  </p>
                  <div className="mt-4">
                    <Button
                      href="https://wa.me/255675788310"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="light"
                      size="sm"
                    >
                      Chat on WhatsApp
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>
    </PageTransition>
  );
}
