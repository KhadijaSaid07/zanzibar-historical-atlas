import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Compass,
  FileText,
  Home,
  Loader2,
  Lock,
  Mail,
  MessageCircle,
  Paperclip,
  Send,
  Sparkles,
  Tag,
} from 'lucide-react';
import { PageTransition, Reveal } from '../components/animations/MotionPrimitives';
import { Button } from '../components/common/Button';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { apiClient, USE_BACKEND_API } from '../services/api/apiClient';
import { FEEDBACK_CATEGORIES, submitVisitorFeedback } from '../services/feedbackService';
import { hasNumbers, stripNumbers } from '../utils/validation';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Module 13: Visitor Feedback page.
 * Open to every visitor without creating an account. Feedback is kept private
 * and sent directly to Zanzibar Historical Atlas.
 */
export function FeedbackPage() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [category, setCategory] = useState(FEEDBACK_CATEGORIES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [wakingNotice, setWakingNotice] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);

  // Pre-warm the backend server when the visitor opens the feedback page
  useEffect(() => {
    if (!USE_BACKEND_API) return;
    apiClient.get('/health', { _skipRetry: true }).catch(() => {});
  }, []);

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
      setError('Please enter a valid email address so Zanzibar Historical Atlas can respond if needed.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setError('Please write a short message (at least 10 characters).');
      return;
    }

    let wakeTimer;
    try {
      setSubmitting(true);
      setWakingNotice(false);
      wakeTimer = window.setTimeout(() => setWakingNotice(true), 3500);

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
    } catch (err) {
      setError(err.message || 'Server is waking up. Please wait a few seconds and try again.');
    } finally {
      window.clearTimeout(wakeTimer);
      setSubmitting(false);
      setWakingNotice(false);
    }
  };

  const formattedSubmittedDate = submittedRecord?.submittedAt
    ? new Date(submittedRecord.submittedAt).toLocaleString(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';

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
            <motion.div
              role="status"
              aria-live="polite"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="overflow-hidden rounded-[30px] bg-soft-white shadow-[0_24px_60px_-28px_rgba(15,61,62,0.24)] ring-1 ring-border-warm"
            >
              {/* Top Celebration Banner */}
              <div className="relative bg-ocean-gallery px-6 py-9 text-center text-ivory sm:px-10 sm:py-11">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300 ring-4 ring-emerald-300/25">
                  <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-soft-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-sandstone ring-1 ring-sandstone/30">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Delivered to Zanzibar Historical Atlas</span>
                </span>

                <h2 className="mt-3 font-editorial text-3xl font-medium text-ivory sm:text-4xl">
                  {submittedRecord.name
                    ? `Asante, ${submittedRecord.name}!`
                    : 'Thank You for Your Feedback'}
                </h2>
                <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-ivory/85 sm:text-base">
                  Your message has been safely received by{' '}
                  <strong className="font-semibold text-sandstone">
                    Zanzibar Historical Atlas
                  </strong>
                  . We appreciate you taking the time to help us preserve and improve Zanzibar&apos;s
                  heritage.
                </p>
              </div>

              {/* Submission Receipt Details */}
              <div className="p-6 sm:p-9">
                <div className="rounded-[22px] bg-ivory p-5 ring-1 ring-border-warm sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-warm pb-3.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-heritage">
                      Submission Summary
                    </p>
                    {submittedRecord.id && (
                      <span className="rounded-full bg-soft-white px-3 py-1 text-[11px] font-semibold text-charcoal ring-1 ring-border-warm">
                        Reference #{submittedRecord.id}
                      </span>
                    )}
                  </div>

                  <dl className="mt-4 grid grid-cols-1 gap-3.5 text-xs sm:grid-cols-2">
                    <div className="flex items-start gap-2.5">
                      <Tag className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                      <div>
                        <dt className="text-olive">Category</dt>
                        <dd className="mt-0.5 font-semibold text-charcoal">
                          {submittedRecord.category}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                      <div className="min-w-0">
                        <dt className="text-olive">Contact Email</dt>
                        <dd className="mt-0.5 truncate font-semibold text-charcoal">
                          {submittedRecord.email}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 sm:col-span-2">
                      <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                      <div>
                        <dt className="text-olive">Received On</dt>
                        <dd className="mt-0.5 font-semibold text-charcoal">
                          {formattedSubmittedDate}
                        </dd>
                      </div>
                    </div>

                    {submittedRecord.attachmentName && (
                      <div className="flex items-start gap-2.5 sm:col-span-2">
                        <Paperclip className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                        <div>
                          <dt className="text-olive">Attachment</dt>
                          <dd className="mt-0.5 font-semibold text-charcoal">
                            {submittedRecord.attachmentName}
                          </dd>
                        </div>
                      </div>
                    )}
                  </dl>

                  <div className="mt-4 rounded-2xl bg-soft-white p-4 ring-1 ring-border-warm">
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-olive">
                      <FileText className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>Your Message</span>
                    </p>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-charcoal">
                      {submittedRecord.message}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-ink-muted">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-heritage" aria-hidden="true" />
                  <span>
                    Your message is kept private and was sent directly to Zanzibar Historical Atlas.
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Button
                    onClick={() => setSubmittedRecord(null)}
                    variant="primary"
                    icon={Send}
                    iconPosition="left"
                  >
                    Send Another Feedback
                  </Button>
                  <Button to="/historical-sites" variant="secondary" icon={Compass} iconPosition="left">
                    Explore Historical Sites
                  </Button>
                  <Button to="/" variant="outline" icon={Home} iconPosition="left">
                    Return Home
                  </Button>
                </div>
              </div>
            </motion.div>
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

                {wakingNotice && submitting && (
                  <p
                    role="status"
                    className="mb-5 flex items-center gap-2 rounded-2xl bg-surface-tinted px-4 py-3 text-xs font-medium text-heritage ring-1 ring-border-strong"
                  >
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
                    <span>Server is waking up. Sending your message, please wait a moment...</span>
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
                      name="category"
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
                        name="name"
                        type="text"
                        autoComplete="name"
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
                        name="email"
                        type="email"
                        autoComplete="email"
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
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your suggestion, historical note, or problem report here..."
                      className="w-full rounded-2xl border border-border-strong bg-ivory p-4 text-sm text-charcoal"
                    />
                  </div>

                  <div>
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-olive">
                      Attachment (Optional)
                    </span>
                    <label
                      htmlFor="fb-attachment"
                      className="flex min-h-[46px] items-center gap-2.5 rounded-2xl border border-dashed border-border-strong bg-ivory px-4 py-2.5 text-xs text-ink-muted hover:border-heritage cursor-pointer"
                    >
                      <Paperclip className="h-4 w-4 text-gold" aria-hidden="true" />
                      <span>{attachmentName || 'Choose a screenshot or document (optional)'}</span>
                      <input
                        id="fb-attachment"
                        name="attachment"
                        type="file"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div className="pt-1">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      icon={submitting ? Loader2 : Send}
                      disabled={submitting}
                    >
                      {submitting ? 'Sending Feedback...' : 'Send Feedback'}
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
                    Visitor messages are kept private and are never displayed publicly. Your
                    feedback goes directly to Zanzibar Historical Atlas.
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
