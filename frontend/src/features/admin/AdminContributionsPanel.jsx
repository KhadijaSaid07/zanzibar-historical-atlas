import { useEffect, useState } from 'react';
import { CheckCircle2, FileText, Image as ImageIcon, ShieldCheck, Trash2 } from 'lucide-react';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { EmptyState } from '../../components/common/EmptyState';
import {
  CONTRIBUTION_STATUSES,
  deleteAdminContribution,
  fetchAdminContributions,
  getStoredContributions,
  updateContribution,
} from '../../services/contributionsService';

const VERIFICATION_CHECKS = [
  'Accuracy of historical description',
  'Reliability of supporting sources',
  'Dates and historical period verified or clearly marked estimated',
  'Correct Island and Region (one of the 5 official regions)',
  'Photograph authenticity and usage rights checked',
  'Conflicting historical accounts noted honestly',
];

export function AdminContributionsPanel({ onLog }) {
  const [items, setItems] = useState(() => getStoredContributions());
  const [pendingDelete, setPendingDelete] = useState(null);

  useEffect(() => {
    let active = true;
    fetchAdminContributions().then((data) => {
      if (active) setItems(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleStatusChange = async (id, status, title) => {
    const next = await updateContribution(id, { status });
    setItems(next);
    if (onLog) onLog(`Set contribution status to ${status}`, title);
  };

  const handleFeedbackChange = async (id, adminFeedback) => {
    const next = await updateContribution(id, { adminFeedback });
    setItems(next);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    const { id, title } = pendingDelete;
    setPendingDelete(null);
    const next = await deleteAdminContribution(id);
    setItems(next);
    if (onLog) onLog('Deleted Contribution', title);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-editorial text-2xl font-medium text-charcoal">
          Community Contributions Review
        </h2>
        <p className="text-sm text-ink-muted">
          Review contributor submissions before approving any record for public display.
        </p>
      </div>

      {/* Verification Checklist Reminder */}
      <div className="rounded-2xl bg-surface-tinted p-5 ring-1 ring-border-strong">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-heritage">
          <ShieldCheck className="h-4 w-4 text-gold" />
          <span>Pre-Publication Historical Verification Checklist</span>
        </p>
        <ul className="mt-3 grid grid-cols-1 gap-2 text-xs text-ink-muted sm:grid-cols-2">
          {VERIFICATION_CHECKS.map((check) => (
            <li key={check} className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-heritage" />
              <span>{check}</span>
            </li>
          ))}
        </ul>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No community submissions waiting"
          description="Submissions sent from the Community Contributions page will appear here for administrator verification."
        />
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-[24px] bg-soft-white p-6 ring-1 ring-border-warm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
                    {item.type}
                  </span>
                  <h3 className="mt-1 font-editorial text-xl font-medium text-charcoal">
                    {item.title}
                  </h3>
                  <p className="text-xs text-olive">
                    By {item.contributorName} ({item.contributorEmail}) - {item.island} /{' '}
                    {item.region}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={item.status}
                    onChange={(e) => handleStatusChange(item.id, e.target.value, item.title)}
                    className="min-h-[38px] rounded-full border border-border-strong bg-ivory px-3.5 text-xs font-semibold text-charcoal"
                  >
                    {CONTRIBUTION_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setPendingDelete({ id: item.id, title: item.title })}
                    aria-label={`Delete ${item.title}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-terracotta/10 text-terracotta hover:bg-terracotta hover:text-soft-white cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.details}</p>

              {item.referenceSource && (
                <p className="mt-2 text-xs text-olive">
                  <strong className="text-charcoal">Source:</strong> {item.referenceSource}
                </p>
              )}

              {item.attachmentName && (
                <div className="mt-3 flex items-center gap-3 rounded-xl bg-ivory p-3">
                  {item.attachmentType?.startsWith('image/') && item.attachmentDataUrl ? (
                    <img
                      src={item.attachmentDataUrl}
                      alt={item.attachmentName}
                      className="h-16 w-16 rounded-lg object-cover ring-1 ring-border-warm"
                    />
                  ) : (
                    <ImageIcon className="h-5 w-5 text-heritage" />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-charcoal">
                      {item.attachmentName}
                    </p>
                    <p className="text-[11px] text-olive">Contributor attachment</p>
                  </div>
                </div>
              )}

              <div className="mt-4">
                <label className="mb-1 block text-xs font-semibold text-olive">
                  Feedback Note to Contributor
                </label>
                <input
                  type="text"
                  value={item.adminFeedback || ''}
                  onChange={(e) => handleFeedbackChange(item.id, e.target.value)}
                  placeholder="Write a helpful note visible on the contributor's dashboard..."
                  className="min-h-[40px] w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-xs text-charcoal"
                />
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete Contribution"
        message={
          pendingDelete
            ? `Permanently delete "${pendingDelete.title}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
