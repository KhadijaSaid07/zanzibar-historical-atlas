import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Inbox,
  Mail,
  MessageSquare,
  Paperclip,
  RefreshCw,
  Save,
  Search,
  Tag,
  Trash2,
} from 'lucide-react';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { EmptyState } from '../../components/common/EmptyState';
import {
  FEEDBACK_CATEGORIES,
  FEEDBACK_STATUSES,
  deleteFeedbackRecord,
  fetchAdminFeedbackList,
  updateFeedbackRecord,
} from '../../services/feedbackService';

function getStatusBadgeClasses(status) {
  if (status === 'Resolved') {
    return 'bg-emerald-50 text-emerald-800 ring-emerald-200';
  }
  if (status === 'Responded') {
    return 'bg-surface-tinted text-heritage ring-border-strong';
  }
  if (status === 'Under Review') {
    return 'bg-gold/20 text-charcoal ring-gold/40';
  }
  return 'bg-terracotta/12 text-terracotta ring-terracotta/25';
}

function formatFeedbackDate(value) {
  if (!value) return 'Date unavailable';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date unavailable';
  return date.toLocaleString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getInitials(name, email) {
  const source = (name || email || 'V').trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function AdminFeedbackPanel({ onLog }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(null);

  // Local draft fields for the currently selected feedback item
  const [draftStatus, setDraftStatus] = useState('New');
  const [draftNotes, setDraftNotes] = useState('');
  const [draftResponse, setDraftResponse] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);

  const loadFeedback = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAdminFeedbackList();
      setItems(data);
      setSelectedId((prev) => {
        if (prev && data.some((item) => item.id === prev)) return prev;
        return data[0]?.id || null;
      });
    } catch (err) {
      setError(err.message || 'Unable to load visitor feedback right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeedback();
  }, [loadFeedback]);

  const counts = useMemo(() => {
    const summary = {
      all: items.length,
      New: 0,
      'Under Review': 0,
      Responded: 0,
      Resolved: 0,
    };
    items.forEach((item) => {
      const st = item.status || 'New';
      if (summary[st] !== undefined) summary[st] += 1;
    });
    return summary;
  }, [items]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== 'all' && (item.status || 'New') !== statusFilter) return false;
      if (category !== 'all' && item.category !== category) return false;
      if (q) {
        const text = `${item.name || ''} ${item.email || ''} ${item.category || ''} ${item.message || ''}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [items, search, category, statusFilter]);

  const selected = filtered.find((i) => i.id === selectedId) || filtered[0] || null;

  useEffect(() => {
    if (!selected) return;
    setDraftStatus(selected.status || 'New');
    setDraftNotes(selected.internalNotes || '');
    setDraftResponse(selected.adminResponse || '');
    setSaveNotice('');
  }, [selected?.id]);

  const handleSaveChanges = async (e) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setSaveNotice('');
    setError('');
    try {
      const next = await updateFeedbackRecord(selected.id, {
        status: draftStatus,
        internalNotes: draftNotes,
        adminResponse: draftResponse,
      });
      setItems(next);
      setSaveNotice('Changes saved.');
      if (onLog) onLog(`Updated Feedback (${draftStatus})`, `Feedback #${selected.id}`);
    } catch (err) {
      setError(err.message || 'Could not save feedback changes.');
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    const target = pendingDelete;
    setPendingDelete(null);
    setError('');
    try {
      const next = await deleteFeedbackRecord(target.id);
      setItems(next);
      if (selectedId === target.id) setSelectedId(next[0]?.id || null);
      if (onLog) onLog('Deleted feedback record', `Feedback #${target.id}`);
    } catch (err) {
      setError(err.message || 'Could not delete feedback record.');
    }
  };

  const hasUnsavedChanges =
    selected &&
    (draftStatus !== (selected.status || 'New') ||
      draftNotes !== (selected.internalNotes || '') ||
      draftResponse !== (selected.adminResponse || ''));

  return (
    <div className="space-y-6">
      {/* Header & Refresh */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-2xl font-medium text-charcoal">
            Visitor Feedback Inbox
          </h2>
          <p className="text-sm text-ink-muted">
            Messages sent by visitors to Zanzibar Historical Atlas appear here for review and follow-up.
          </p>
        </div>

        <button
          type="button"
          onClick={loadFeedback}
          disabled={loading}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-soft-white px-4 text-xs font-semibold text-charcoal shadow-xs ring-1 ring-border-warm transition-colors hover:bg-charcoal hover:text-soft-white cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>{loading ? 'Loading...' : 'Refresh Inbox'}</span>
        </button>
      </div>

      {/* Status Summary Filter Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          { id: 'all', label: 'All Messages', count: counts.all },
          { id: 'New', label: 'New', count: counts.New },
          { id: 'Under Review', label: 'Under Review', count: counts['Under Review'] },
          { id: 'Responded', label: 'Responded', count: counts.Responded },
          { id: 'Resolved', label: 'Resolved', count: counts.Resolved },
        ].map((tab) => {
          const active = statusFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`flex flex-col rounded-2xl p-3.5 text-left transition-all cursor-pointer ${
                active
                  ? 'bg-charcoal text-ivory shadow-sm ring-2 ring-gold/70'
                  : 'bg-soft-white text-charcoal ring-1 ring-border-warm hover:bg-surface-tinted'
              }`}
            >
              <span
                className={`text-[11px] font-semibold uppercase tracking-wider ${
                  active ? 'text-sandstone' : 'text-olive'
                }`}
              >
                {tab.label}
              </span>
              <span className="mt-1 font-editorial text-2xl font-medium">{tab.count}</span>
            </button>
          );
        })}
      </div>

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-terracotta/10 px-4 py-3 text-xs font-medium text-terracotta"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={loadFeedback}
            className="rounded-full bg-terracotta px-3 py-1 text-[11px] font-semibold text-soft-white hover:opacity-90 cursor-pointer"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Search & Category Filter */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <label htmlFor="admin-fb-search" className="sr-only">
            Search visitor feedback
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-olive"
            aria-hidden="true"
          />
          <input
            id="admin-fb-search"
            name="feedbackSearch"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by sender, email, category, or message..."
            className="min-h-[44px] w-full rounded-2xl border border-border-strong bg-soft-white py-2 pr-3 pl-10 text-sm text-charcoal"
          />
        </div>

        <div>
          <label htmlFor="admin-fb-category-filter" className="sr-only">
            Filter by category
          </label>
          <select
            id="admin-fb-category-filter"
            name="feedbackCategoryFilter"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="min-h-[44px] rounded-2xl border border-border-strong bg-soft-white px-4 text-sm text-charcoal"
          >
            <option value="all">All Categories</option>
            {FEEDBACK_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && items.length === 0 ? (
        <div className="rounded-[24px] bg-soft-white p-10 text-center ring-1 ring-border-warm">
          <RefreshCw className="mx-auto h-6 w-6 animate-spin text-heritage" aria-hidden="true" />
          <p className="mt-3 text-sm text-ink-muted">Loading visitor feedback...</p>
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={items.length === 0 ? Inbox : MessageSquare}
          title={
            items.length === 0
              ? 'No visitor feedback messages yet'
              : 'No messages match your filter'
          }
          description={
            items.length === 0
              ? 'Messages submitted through the Visitor Feedback page will appear here.'
              : 'Try clearing your search or switching the status/category filter.'
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Inbox List */}
          <div className="space-y-3 lg:col-span-5">
            {filtered.map((item) => {
              const isSelected = selected?.id === item.id;
              const isNew = (item.status || 'New') === 'New';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full rounded-[22px] p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-ocean-gallery text-ivory shadow-[0_16px_34px_-18px_rgba(14,56,58,0.45)] ring-2 ring-gold'
                      : 'bg-soft-white text-charcoal ring-1 ring-border-warm hover:bg-surface-tinted'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-xs font-bold ${
                        isSelected
                          ? 'bg-soft-white/15 text-sandstone'
                          : 'bg-surface-tinted text-heritage'
                      }`}
                    >
                      {getInitials(item.name, item.email)}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 truncate text-sm font-semibold">
                          {isNew && (
                            <span
                              className="h-2 w-2 shrink-0 rounded-full bg-terracotta"
                              aria-label="New message"
                            />
                          )}
                          <span className="truncate">{item.name || 'Visitor'}</span>
                        </span>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ring-1 ${
                            isSelected
                              ? 'bg-soft-white/15 text-ivory ring-sandstone/30'
                              : getStatusBadgeClasses(item.status || 'New')
                          }`}
                        >
                          {item.status || 'New'}
                        </span>
                      </div>

                      <p
                        className={`mt-0.5 truncate text-[11px] font-medium ${
                          isSelected ? 'text-sandstone' : 'text-terracotta'
                        }`}
                      >
                        {item.category}
                      </p>

                      <p
                        className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
                          isSelected ? 'text-ivory/90' : 'text-ink-muted'
                        }`}
                      >
                        {item.message}
                      </p>

                      <div
                        className={`mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] ${
                          isSelected ? 'text-ivory/70' : 'text-olive'
                        }`}
                      >
                        <span className="truncate">{item.email}</span>
                        <span className="shrink-0">{formatFeedbackDate(item.submittedAt)}</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Message Detail Studio */}
          {selected && (
            <div className="overflow-hidden rounded-[26px] bg-soft-white shadow-[0_18px_42px_-26px_rgba(14,56,58,0.18)] ring-1 ring-border-warm lg:col-span-7">
              {/* Top Sender Header */}
              <div className="border-b border-border-warm bg-ivory/60 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ocean-gallery text-sm font-bold text-sandstone">
                      {getInitials(selected.name, selected.email)}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-surface-tinted px-2.5 py-0.5 text-[11px] font-semibold text-heritage">
                          <Tag className="h-3 w-3" aria-hidden="true" />
                          <span>{selected.category}</span>
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${getStatusBadgeClasses(selected.status || 'New')}`}
                        >
                          {selected.status || 'New'}
                        </span>
                      </div>

                      <h3 className="mt-2 font-editorial text-xl font-medium text-charcoal">
                        {selected.name || 'Anonymous Visitor'}
                      </h3>

                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-olive">
                        <a
                          href={`mailto:${selected.email}?subject=${encodeURIComponent(
                            `Re: ${selected.category} - Zanzibar Historical Atlas`
                          )}`}
                          className="inline-flex items-center gap-1.5 font-medium text-heritage hover:underline"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{selected.email}</span>
                        </a>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          <span>{formatFeedbackDate(selected.submittedAt)}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${selected.email}?subject=${encodeURIComponent(
                        `Re: ${selected.category} - Zanzibar Historical Atlas`
                      )}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-surface-tinted px-3.5 py-1.5 text-xs font-semibold text-heritage transition-colors hover:bg-charcoal hover:text-soft-white"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reply</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setPendingDelete(selected)}
                      className="inline-flex items-center gap-1 rounded-full bg-terracotta/10 px-3 py-1.5 text-xs font-medium text-terracotta transition-colors hover:bg-terracotta hover:text-soft-white cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Message Body & Management Form */}
              <div className="p-5 sm:p-6">
                <div className="rounded-2xl bg-ivory p-5 ring-1 ring-border-warm">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                    Visitor Message
                  </p>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-charcoal">
                    {selected.message}
                  </p>
                </div>

                {selected.attachmentName && (
                  <div className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-surface-tinted px-3.5 py-1.5 text-xs text-charcoal ring-1 ring-border-warm">
                    <Paperclip className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>
                      Attachment: <strong>{selected.attachmentName}</strong>
                    </span>
                  </div>
                )}

                <form onSubmit={handleSaveChanges} className="mt-6 space-y-4 border-t border-border-warm pt-5">
                  <div>
                    <label
                      htmlFor="admin-fb-status"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
                    >
                      Status
                    </label>
                    <select
                      id="admin-fb-status"
                      name="status"
                      value={draftStatus}
                      onChange={(e) => {
                        setDraftStatus(e.target.value);
                        setSaveNotice('');
                      }}
                      className="min-h-[44px] w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
                    >
                      {FEEDBACK_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="admin-fb-notes"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
                    >
                      Internal Team Notes
                    </label>
                    <textarea
                      id="admin-fb-notes"
                      name="internalNotes"
                      rows={3}
                      value={draftNotes}
                      onChange={(e) => {
                        setDraftNotes(e.target.value);
                        setSaveNotice('');
                      }}
                      placeholder="Add private notes about this feedback..."
                      className="w-full rounded-xl border border-border-strong bg-ivory p-3.5 text-sm text-charcoal"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-fb-response"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
                    >
                      Recorded Response
                    </label>
                    <textarea
                      id="admin-fb-response"
                      name="adminResponse"
                      rows={3}
                      value={draftResponse}
                      onChange={(e) => {
                        setDraftResponse(e.target.value);
                        setSaveNotice('');
                      }}
                      placeholder="Record a summary of the reply sent to the visitor..."
                      className="w-full rounded-xl border border-border-strong bg-ivory p-3.5 text-sm text-charcoal"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={saving || !hasUnsavedChanges}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-charcoal px-5 text-xs font-semibold text-soft-white transition-colors hover:bg-heritage cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Save className="h-4 w-4" aria-hidden="true" />
                      <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                    </button>

                    {saveNotice && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{saveNotice}</span>
                      </span>
                    )}
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete Visitor Feedback"
        message={
          pendingDelete
            ? `Permanently delete feedback from ${pendingDelete.name || pendingDelete.email}? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
