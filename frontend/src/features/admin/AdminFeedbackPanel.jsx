import { useEffect, useMemo, useState } from 'react';
import { Clock, MessageSquare, Search, Trash2 } from 'lucide-react';
import { EmptyState } from '../../components/common/EmptyState';
import {
  FEEDBACK_CATEGORIES,
  FEEDBACK_STATUSES,
  deleteFeedbackRecord,
  fetchAdminFeedbackList,
  getPrivateFeedbackList,
  updateFeedbackRecord,
} from '../../services/feedbackService';

export function AdminFeedbackPanel({ onLog }) {
  const [items, setItems] = useState(() => getPrivateFeedbackList());
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedId, setSelectedId] = useState(() => getPrivateFeedbackList()[0]?.id || null);

  useEffect(() => {
    let active = true;
    fetchAdminFeedbackList().then((data) => {
      if (!active) return;
      setItems(data);
      if (data.length > 0) setSelectedId((prev) => prev || data[0].id);
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (q) {
        const text = `${item.name} ${item.email} ${item.category} ${item.message}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [items, search, category]);

  const selected = filtered.find((i) => i.id === selectedId) || filtered[0] || null;

  const handleUpdate = async (id, updates, actionLabel) => {
    const next = await updateFeedbackRecord(id, updates);
    setItems(next);
    if (onLog) onLog(actionLabel, `Feedback #${id}`);
  };

  const handleDelete = async (id) => {
    const next = await deleteFeedbackRecord(id);
    setItems(next);
    if (selectedId === id) setSelectedId(next[0]?.id || null);
    if (onLog) onLog('Deleted feedback record', `Feedback #${id}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-2xl font-medium text-charcoal">
            Visitor Feedback Management
          </h2>
          <p className="text-sm text-ink-muted">
            Review private messages submitted by visitors, update statuses, and record responses.
          </p>
        </div>
        <span className="rounded-full bg-surface-tinted px-4 py-1.5 text-xs font-semibold text-charcoal">
          Total Messages: {items.length}
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-olive" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search feedback by message, email, or name..."
            className="min-h-[42px] w-full rounded-2xl border border-border-strong bg-soft-white py-2 pr-3 pl-10 text-sm text-charcoal"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="min-h-[42px] rounded-2xl border border-border-strong bg-soft-white px-3.5 text-sm text-charcoal"
        >
          <option value="all">All Categories</option>
          {FEEDBACK_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No visitor feedback messages yet"
          description="Messages sent through the public Feedback page will appear privately here for administrator review."
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            {filtered.map((item) => {
              const isSelected = selected?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full rounded-2xl p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-charcoal text-ivory ring-2 ring-gold'
                      : 'bg-soft-white text-charcoal ring-1 ring-border-warm hover:bg-surface-tinted'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className={isSelected ? 'text-sandstone font-semibold' : 'text-terracotta font-semibold'}>
                      {item.category}
                    </span>
                    <span className="rounded-full bg-soft-white/15 px-2.5 py-0.5">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-sm font-medium">{item.message}</p>
                  <p className={`mt-2 text-[11px] ${isSelected ? 'text-ivory/75' : 'text-olive'}`}>
                    {item.email} - {new Date(item.submittedAt).toLocaleString()}
                  </p>
                </button>
              );
            })}
          </div>

          {selected && (
            <div className="rounded-[24px] bg-soft-white p-6 ring-1 ring-border-warm lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-warm pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
                    {selected.category}
                  </span>
                  <h3 className="mt-1 font-editorial text-xl font-medium text-charcoal">
                    {selected.name || 'Anonymous Visitor'} ({selected.email})
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-olive">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{new Date(selected.submittedAt).toLocaleString()}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(selected.id)}
                  className="inline-flex items-center gap-1 rounded-full bg-terracotta/10 px-3 py-1.5 text-xs font-medium text-terracotta hover:bg-terracotta hover:text-soft-white cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              </div>

              <div className="mt-4 rounded-2xl bg-ivory p-4 text-sm leading-relaxed text-charcoal">
                {selected.message}
              </div>

              {selected.attachmentName && (
                <p className="mt-3 text-xs text-olive">
                  Attachment: <strong className="text-charcoal">{selected.attachmentName}</strong>
                </p>
              )}

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-olive">Status</label>
                  <select
                    value={selected.status}
                    onChange={(e) =>
                      handleUpdate(
                        selected.id,
                        { status: e.target.value },
                        `Changed feedback status to ${e.target.value}`
                      )
                    }
                    className="min-h-[42px] w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
                  >
                    {FEEDBACK_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-olive">
                    Internal Administrator Notes
                  </label>
                  <textarea
                    rows={2}
                    value={selected.internalNotes || ''}
                    onChange={(e) =>
                      handleUpdate(
                        selected.id,
                        { internalNotes: e.target.value },
                        'Updated feedback internal notes'
                      )
                    }
                    placeholder="Private notes for admin team..."
                    className="w-full rounded-xl border border-border-strong bg-ivory p-3 text-sm text-charcoal"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-olive">
                    Recorded Response
                  </label>
                  <textarea
                    rows={2}
                    value={selected.adminResponse || ''}
                    onChange={(e) =>
                      handleUpdate(
                        selected.id,
                        { adminResponse: e.target.value },
                        'Recorded feedback response'
                      )
                    }
                    placeholder="Record summary of reply sent to visitor..."
                    className="w-full rounded-xl border border-border-strong bg-ivory p-3 text-sm text-charcoal"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
