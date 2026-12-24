import { useMemo, useState } from 'react';
import { Activity, ArrowUpDown, Clock, Plus, Search, Trash2, X } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { EmptyState } from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { apiClient, USE_BACKEND_API } from '../../services/api/apiClient';
import { deleteActivityLog, logAdminAction } from '../../services/adminService';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'action-asc', label: 'Action (A - Z)' },
  { value: 'action-desc', label: 'Action (Z - A)' },
  { value: 'actor-asc', label: 'Actor (A - Z)' },
];

/**
 * Admin Activity Logs management panel:
 * View, search, sort/order, add new activity records, and delete entries.
 */
export function AdminActivityLogsPanel({ logs, setLogs }) {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [showAdd, setShowAdd] = useState(false);
  const [actionText, setActionText] = useState('');
  const [detailsText, setDetailsText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);

  const filteredAndSorted = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = (logs || []).filter((item) => {
      if (!query) return true;
      const hay = `${item.action || ''} ${item.details || ''} ${item.actor || ''}`.toLowerCase();
      return hay.includes(query);
    });

    return [...list].sort((a, b) => {
      const timeA = new Date(a.timestamp || 0).getTime();
      const timeB = new Date(b.timestamp || 0).getTime();
      if (sortBy === 'oldest') return timeA - timeB;
      if (sortBy === 'action-asc') return (a.action || '').localeCompare(b.action || '');
      if (sortBy === 'action-desc') return (b.action || '').localeCompare(a.action || '');
      if (sortBy === 'actor-asc') return (a.actor || '').localeCompare(b.actor || '');
      return timeB - timeA;
    });
  }, [logs, search, sortBy]);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError('');
    if (!actionText.trim()) {
      setError('Please enter an activity title.');
      return;
    }

    const actor = user?.name || user?.email || 'Administrator';

    try {
      setSubmitting(true);
      if (USE_BACKEND_API) {
        const { data } = await apiClient.post('/admin/activity-logs', {
          actor,
          action: actionText.trim(),
          details: detailsText.trim(),
        });
        setLogs((prev) => [data, ...prev]);
      } else {
        const next = logAdminAction(actor, actionText.trim(), detailsText.trim());
        setLogs(next);
      }
      setActionText('');
      setDetailsText('');
      setShowAdd(false);
    } catch {
      const next = logAdminAction(actor, actionText.trim(), detailsText.trim());
      setLogs(next);
      setActionText('');
      setDetailsText('');
      setShowAdd(false);
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    const id = pendingDelete.id;
    setPendingDelete(null);
    try {
      if (USE_BACKEND_API && typeof id === 'number') {
        await apiClient.delete(`/admin/activity-logs/${id}`);
      }
    } catch {
      // Fall through to remove locally
    }
    deleteActivityLog(id);
    setLogs((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-2xl font-medium text-charcoal">Activity Logs</h2>
          <p className="text-xs text-olive">
            {filteredAndSorted.length} {filteredAndSorted.length === 1 ? 'record' : 'records'}
          </p>
        </div>

        <Button
          size="sm"
          icon={showAdd ? X : Plus}
          iconPosition="left"
          onClick={() => {
            setShowAdd((prev) => !prev);
            setError('');
          }}
        >
          {showAdd ? 'Cancel' : 'Add Activity'}
        </Button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="space-y-4 rounded-[22px] bg-soft-white p-5 ring-1 ring-border-warm"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="activity-action"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
              >
                Activity Title *
              </label>
              <input
                id="activity-action"
                type="text"
                required
                value={actionText}
                onChange={(e) => setActionText(e.target.value)}
                placeholder="e.g., Verified Stone Town archive records"
                className="min-h-[44px] w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
              />
            </div>

            <div>
              <label
                htmlFor="activity-details"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
              >
                Details
              </label>
              <input
                id="activity-details"
                type="text"
                value={detailsText}
                onChange={(e) => setDetailsText(e.target.value)}
                placeholder="Short notes about what was done"
                className="min-h-[44px] w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
              />
            </div>
          </div>

          {error && <p className="text-xs font-medium text-terracotta">{error}</p>}

          <div className="flex justify-end">
            <Button type="submit" size="sm" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save Activity'}
            </Button>
          </div>
        </form>
      )}

      {/* Search & Order Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-olive"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search activities, actors, or details..."
            className="min-h-[42px] w-full rounded-full border border-border-strong bg-soft-white py-2 pr-4 pl-10 text-sm text-charcoal"
          />
        </div>

        <div className="flex items-center gap-2">
          <ArrowUpDown className="h-4 w-4 text-olive" aria-hidden="true" />
          <label htmlFor="activity-sort" className="text-xs font-medium text-olive">
            Order:
          </label>
          <select
            id="activity-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="min-h-[42px] rounded-full border border-border-strong bg-soft-white px-3.5 text-xs font-medium text-charcoal"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredAndSorted.length === 0 ? (
        <EmptyState
          icon={Activity}
          title="No activities found"
          description="Add a new activity record or clear your search filter."
        />
      ) : (
        <div className="space-y-2.5">
          {filteredAndSorted.map((log, index) => (
            <div
              key={log.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-soft-white p-4 text-xs ring-1 ring-border-warm"
            >
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-tinted text-[11px] font-semibold text-heritage">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-charcoal">{log.action}</p>
                  <p className="mt-0.5 text-ink-muted">
                    {log.details ? `${log.details} - ` : ''}by {log.actor}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 text-olive">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {log.timestamp ? new Date(log.timestamp).toLocaleString() : ''}
                </span>
                <button
                  type="button"
                  onClick={() => setPendingDelete(log)}
                  aria-label="Delete activity log"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-olive transition-colors hover:bg-terracotta/10 hover:text-terracotta cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete Activity Log"
        message={
          pendingDelete
            ? `Remove "${pendingDelete.action}" from the activity log? This cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
