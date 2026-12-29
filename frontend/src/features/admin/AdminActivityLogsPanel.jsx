import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpDown,
  Calendar,
  CalendarRange,
  Clock,
  Download,
  Filter,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
  User,
  X,
} from 'lucide-react';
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

const RANGE_MODES = [
  { id: 'all', label: 'All Time' },
  { id: 'day', label: 'By Day' },
  { id: 'month', label: 'By Month' },
  { id: 'custom', label: 'Custom Range' },
];

function toDateInputValue(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function toMonthInputValue(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

function getLocalDayKey(date) {
  return toDateInputValue(date);
}

function formatDayHeading(dayKey) {
  const [y, m, d] = dayKey.split('-').map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  if (Number.isNaN(date.getTime())) return dayKey;
  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function formatTimeOnly(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatFullDateTime(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Admin Activity Logs management panel:
 * View by Day, Month, or Custom Date Range, search, filter by actor, sort,
 * export CSV, refresh live logs, add new records, and delete entries.
 */
export function AdminActivityLogsPanel({ logs, setLogs }) {
  const { user } = useAuth();
  const today = useMemo(() => new Date(), []);

  // Time range filter state
  const [rangeMode, setRangeMode] = useState('all');
  const [selectedDay, setSelectedDay] = useState(() => toDateInputValue(new Date()));
  const [selectedMonth, setSelectedMonth] = useState(() => toMonthInputValue(new Date()));
  const [customStart, setCustomStart] = useState(() => {
    const start = new Date();
    start.setDate(start.getDate() - 6);
    return toDateInputValue(start);
  });
  const [customEnd, setCustomEnd] = useState(() => toDateInputValue(new Date()));

  // Search, actor filter, sort
  const [search, setSearch] = useState('');
  const [actorFilter, setActorFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // UI & CRUD state
  const [loading, setLoading] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [actionText, setActionText] = useState('');
  const [detailsText, setDetailsText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);

  const refreshLogs = useCallback(async () => {
    if (!USE_BACKEND_API) return;
    setLoading(true);
    try {
      const { data } = await apiClient.get('/admin/activity-logs');
      if (Array.isArray(data)) setLogs(data);
    } catch {
      // Keep current logs if offline
    } finally {
      setLoading(false);
    }
  }, [setLogs]);

  useEffect(() => {
    refreshLogs();
  }, [refreshLogs]);

  // Unique actors for actor dropdown
  const uniqueActors = useMemo(() => {
    const set = new Set();
    (logs || []).forEach((item) => {
      if (item.actor) set.add(item.actor);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [logs]);

  // Compute active date boundaries [startMs, endMs]
  const dateBounds = useMemo(() => {
    if (rangeMode === 'day' && selectedDay) {
      const [y, m, d] = selectedDay.split('-').map(Number);
      const start = new Date(y, m - 1, d, 0, 0, 0, 0);
      const end = new Date(y, m - 1, d, 23, 59, 59, 999);
      return {
        startMs: start.getTime(),
        endMs: end.getTime(),
        invalid: false,
        label: start.toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
      };
    }

    if (rangeMode === 'month' && selectedMonth) {
      const [y, m] = selectedMonth.split('-').map(Number);
      const start = new Date(y, m - 1, 1, 0, 0, 0, 0);
      const end = new Date(y, m, 0, 23, 59, 59, 999);
      return {
        startMs: start.getTime(),
        endMs: end.getTime(),
        invalid: false,
        label: start.toLocaleDateString(undefined, { year: 'numeric', month: 'long' }),
      };
    }

    if (rangeMode === 'custom') {
      const startDate = customStart ? new Date(`${customStart}T00:00:00`) : null;
      const endDate = customEnd ? new Date(`${customEnd}T23:59:59.999`) : null;
      const startMs = startDate && !Number.isNaN(startDate.getTime()) ? startDate.getTime() : null;
      const endMs = endDate && !Number.isNaN(endDate.getTime()) ? endDate.getTime() : null;
      const invalid = startMs !== null && endMs !== null && startMs > endMs;
      const label =
        customStart && customEnd
          ? `${customStart} to ${customEnd}`
          : customStart
            ? `From ${customStart}`
            : customEnd
              ? `Until ${customEnd}`
              : 'Custom Range';
      return { startMs, endMs, invalid, label };
    }

    return { startMs: null, endMs: null, invalid: false, label: 'All Time' };
  }, [rangeMode, selectedDay, selectedMonth, customStart, customEnd]);

  const filteredAndSorted = useMemo(() => {
    if (dateBounds.invalid) return [];
    const query = search.trim().toLowerCase();

    const list = (logs || []).filter((item) => {
      if (actorFilter !== 'all' && item.actor !== actorFilter) return false;

      if (dateBounds.startMs !== null || dateBounds.endMs !== null) {
        const ts = item.timestamp ? new Date(item.timestamp).getTime() : NaN;
        if (Number.isNaN(ts)) return false;
        if (dateBounds.startMs !== null && ts < dateBounds.startMs) return false;
        if (dateBounds.endMs !== null && ts > dateBounds.endMs) return false;
      }

      if (query) {
        const hay = `${item.action || ''} ${item.details || ''} ${item.actor || ''}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }

      return true;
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
  }, [logs, search, actorFilter, sortBy, dateBounds]);

  // Group by local calendar day when sorted chronologically
  const groupedByDay = useMemo(() => {
    const groups = [];
    const map = new Map();
    filteredAndSorted.forEach((item) => {
      const date = item.timestamp ? new Date(item.timestamp) : null;
      const key =
        date && !Number.isNaN(date.getTime()) ? getLocalDayKey(date) : 'unknown-date';
      if (!map.has(key)) {
        const entry = { dayKey: key, items: [] };
        map.set(key, entry);
        groups.push(entry);
      }
      map.get(key).items.push(item);
    });
    return groups;
  }, [filteredAndSorted]);

  const activeActorsCount = useMemo(() => {
    return new Set(filteredAndSorted.map((l) => l.actor).filter(Boolean)).size;
  }, [filteredAndSorted]);

  const activeDaysCount = useMemo(() => {
    return groupedByDay.filter((g) => g.dayKey !== 'unknown-date').length;
  }, [groupedByDay]);

  const hasActiveFilters =
    rangeMode !== 'all' || search.trim() !== '' || actorFilter !== 'all' || sortBy !== 'newest';

  const resetFilters = () => {
    setRangeMode('all');
    setSearch('');
    setActorFilter('all');
    setSortBy('newest');
  };

  // Quick date helpers
  const pickQuickDay = (offsetDays) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    setSelectedDay(toDateInputValue(d));
    setRangeMode('day');
  };

  const pickQuickMonth = (offsetMonths) => {
    const d = new Date(today.getFullYear(), today.getMonth() + offsetMonths, 1);
    setSelectedMonth(toMonthInputValue(d));
    setRangeMode('month');
  };

  const pickQuickCustomDays = (daysBack) => {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - (daysBack - 1));
    setCustomStart(toDateInputValue(start));
    setCustomEnd(toDateInputValue(end));
    setRangeMode('custom');
  };

  const exportCsv = () => {
    if (filteredAndSorted.length === 0) return;
    const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = [
      ['Timestamp', 'Actor', 'Action', 'Details'].map(escapeCell).join(','),
      ...filteredAndSorted.map((log) =>
        [
          log.timestamp ? new Date(log.timestamp).toISOString() : '',
          log.actor || '',
          log.action || '',
          log.details || '',
        ]
          .map(escapeCell)
          .join(',')
      ),
    ];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `zanzibar-atlas-activity-logs-${rangeMode}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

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

  const isChronologicalSort = sortBy === 'newest' || sortBy === 'oldest';

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-editorial text-2xl font-medium text-charcoal">Activity Logs</h2>
          <p className="text-xs text-olive">
            Filter platform audit records by day, month, or custom date range.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={refreshLogs}
            disabled={loading}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-soft-white px-3.5 text-xs font-semibold text-charcoal ring-1 ring-border-warm transition-colors hover:bg-charcoal hover:text-soft-white cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={exportCsv}
            disabled={filteredAndSorted.length === 0}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-surface-tinted px-3.5 text-xs font-semibold text-heritage transition-colors hover:bg-charcoal hover:text-soft-white cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export CSV</span>
          </button>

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
      </div>

      {/* Add Activity Form */}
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
                name="action"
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
                name="details"
                type="text"
                value={detailsText}
                onChange={(e) => setDetailsText(e.target.value)}
                placeholder="Short notes about what was done"
                className="min-h-[44px] w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-terracotta">
              {error}
            </p>
          )}

          <div className="flex justify-end">
            <Button type="submit" size="sm" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save Activity'}
            </Button>
          </div>
        </form>
      )}

      {/* Responsive Summary KPI Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl bg-soft-white p-4 ring-1 ring-border-warm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-olive">
            Matching Logs
          </p>
          <p className="mt-1 font-editorial text-2xl font-medium text-charcoal">
            {filteredAndSorted.length}
            <span className="ml-1.5 text-xs font-normal text-olive">
              / {(logs || []).length}
            </span>
          </p>
        </div>

        <div className="rounded-2xl bg-soft-white p-4 ring-1 ring-border-warm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-olive">
            Active Period
          </p>
          <p className="mt-1 truncate text-sm font-semibold text-heritage">{dateBounds.label}</p>
        </div>

        <div className="rounded-2xl bg-soft-white p-4 ring-1 ring-border-warm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-olive">
            Active Days
          </p>
          <p className="mt-1 font-editorial text-2xl font-medium text-charcoal">
            {activeDaysCount}
          </p>
        </div>

        <div className="rounded-2xl bg-soft-white p-4 ring-1 ring-border-warm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-olive">
            Actors Involved
          </p>
          <p className="mt-1 font-editorial text-2xl font-medium text-charcoal">
            {activeActorsCount}
          </p>
        </div>
      </div>

      {/* Date Range Filter Studio (All / Day / Month / Custom Range) */}
      <div className="space-y-4 rounded-[24px] bg-soft-white p-4 shadow-[0_12px_30px_-22px_rgba(14,56,58,0.14)] ring-1 ring-border-warm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-olive">
            <CalendarRange className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Date Filter</span>
          </div>

          {/* Mode Tabs */}
          <div className="grid grid-cols-2 gap-1 rounded-2xl bg-surface-tinted p-1 sm:inline-flex sm:flex-wrap">
            {RANGE_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setRangeMode(mode.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  rangeMode === mode.id
                    ? 'bg-charcoal text-soft-white shadow-xs'
                    : 'text-charcoal hover:bg-soft-white/60'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mode-specific Date Controls */}
        {rangeMode === 'day' && (
          <div className="flex flex-col gap-3 border-t border-border-warm pt-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="w-full sm:max-w-xs">
              <label
                htmlFor="activity-day-picker"
                className="mb-1.5 block text-xs font-semibold text-olive"
              >
                Select Day
              </label>
              <input
                id="activity-day-picker"
                name="activityDay"
                type="date"
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="min-h-[42px] w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => pickQuickDay(0)}
                className="rounded-full bg-surface-tinted px-3.5 py-2 text-xs font-medium text-heritage hover:bg-charcoal hover:text-soft-white cursor-pointer"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => pickQuickDay(-1)}
                className="rounded-full bg-surface-tinted px-3.5 py-2 text-xs font-medium text-heritage hover:bg-charcoal hover:text-soft-white cursor-pointer"
              >
                Yesterday
              </button>
            </div>
          </div>
        )}

        {rangeMode === 'month' && (
          <div className="flex flex-col gap-3 border-t border-border-warm pt-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="w-full sm:max-w-xs">
              <label
                htmlFor="activity-month-picker"
                className="mb-1.5 block text-xs font-semibold text-olive"
              >
                Select Month
              </label>
              <input
                id="activity-month-picker"
                name="activityMonth"
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="min-h-[42px] w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => pickQuickMonth(0)}
                className="rounded-full bg-surface-tinted px-3.5 py-2 text-xs font-medium text-heritage hover:bg-charcoal hover:text-soft-white cursor-pointer"
              >
                This Month
              </button>
              <button
                type="button"
                onClick={() => pickQuickMonth(-1)}
                className="rounded-full bg-surface-tinted px-3.5 py-2 text-xs font-medium text-heritage hover:bg-charcoal hover:text-soft-white cursor-pointer"
              >
                Last Month
              </button>
            </div>
          </div>
        )}

        {rangeMode === 'custom' && (
          <div className="space-y-3 border-t border-border-warm pt-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:items-end">
              <div>
                <label
                  htmlFor="activity-custom-start"
                  className="mb-1.5 block text-xs font-semibold text-olive"
                >
                  From Date
                </label>
                <input
                  id="activity-custom-start"
                  name="activityStartDate"
                  type="date"
                  value={customStart}
                  onChange={(e) => setCustomStart(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
                />
              </div>

              <div>
                <label
                  htmlFor="activity-custom-end"
                  className="mb-1.5 block text-xs font-semibold text-olive"
                >
                  To Date
                </label>
                <input
                  id="activity-custom-end"
                  name="activityEndDate"
                  type="date"
                  value={customEnd}
                  onChange={(e) => setCustomEnd(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
                />
              </div>

              <div className="flex flex-wrap gap-2 sm:col-span-2 lg:col-span-1">
                <button
                  type="button"
                  onClick={() => pickQuickCustomDays(7)}
                  className="rounded-full bg-surface-tinted px-3.5 py-2 text-xs font-medium text-heritage hover:bg-charcoal hover:text-soft-white cursor-pointer"
                >
                  Last 7 Days
                </button>
                <button
                  type="button"
                  onClick={() => pickQuickCustomDays(30)}
                  className="rounded-full bg-surface-tinted px-3.5 py-2 text-xs font-medium text-heritage hover:bg-charcoal hover:text-soft-white cursor-pointer"
                >
                  Last 30 Days
                </button>
              </div>
            </div>

            {dateBounds.invalid && (
              <p
                role="alert"
                className="rounded-xl bg-terracotta/10 px-3.5 py-2 text-xs font-medium text-terracotta"
              >
                &quot;From Date&quot; must be earlier than or equal to &quot;To Date&quot;.
              </p>
            )}
          </div>
        )}

        {/* Search, Actor & Sort Controls */}
        <div className="grid grid-cols-1 gap-3 border-t border-border-warm pt-4 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <label htmlFor="activity-search" className="sr-only">
              Search activity logs
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-olive"
              aria-hidden="true"
            />
            <input
              id="activity-search"
              name="activitySearch"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search actions, details, or actors..."
              className="min-h-[42px] w-full rounded-xl border border-border-strong bg-ivory py-2 pr-3.5 pl-10 text-sm text-charcoal"
            />
          </div>

          <div className="flex items-center gap-2 md:col-span-3">
            <Filter className="h-4 w-4 shrink-0 text-olive" aria-hidden="true" />
            <label htmlFor="activity-actor-filter" className="sr-only">
              Filter by actor
            </label>
            <select
              id="activity-actor-filter"
              name="activityActor"
              value={actorFilter}
              onChange={(e) => setActorFilter(e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-border-strong bg-ivory px-3 text-xs font-medium text-charcoal"
            >
              <option value="all">All Actors</option>
              {uniqueActors.map((actor) => (
                <option key={actor} value={actor}>
                  {actor}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 md:col-span-4">
            <ArrowUpDown className="h-4 w-4 shrink-0 text-olive" aria-hidden="true" />
            <label htmlFor="activity-sort" className="sr-only">
              Sort order
            </label>
            <select
              id="activity-sort"
              name="activitySort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="min-h-[42px] flex-1 rounded-xl border border-border-strong bg-ivory px-3 text-xs font-medium text-charcoal"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                title="Reset all filters"
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1 rounded-xl bg-ivory px-3 text-xs font-semibold text-terracotta ring-1 ring-border-strong hover:bg-terracotta hover:text-soft-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results List */}
      {filteredAndSorted.length === 0 ? (
        <EmptyState
          icon={Activity}
          title="No activity logs in this view"
          description={
            hasActiveFilters
              ? 'No activities matched the selected date range or search filters. Try switching to All Time or resetting filters.'
              : 'Add a new activity record or perform actions in the dashboard to see logs here.'
          }
          actionLabel={hasActiveFilters ? 'Reset Filters' : undefined}
          onAction={hasActiveFilters ? resetFilters : undefined}
        />
      ) : isChronologicalSort ? (
        <div className="space-y-6">
          {groupedByDay.map((group) => (
            <section key={group.dayKey} className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-heritage">
                  <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>
                    {group.dayKey === 'unknown-date'
                      ? 'Date Unavailable'
                      : formatDayHeading(group.dayKey)}
                  </span>
                </h3>
                <span className="rounded-full bg-surface-tinted px-2.5 py-0.5 text-[11px] font-semibold text-charcoal">
                  {group.items.length} {group.items.length === 1 ? 'entry' : 'entries'}
                </span>
              </div>

              <div className="space-y-2.5">
                {group.items.map((log) => (
                  <article
                    key={log.id}
                    className="flex flex-col gap-3 rounded-2xl bg-soft-white p-4 text-xs ring-1 ring-border-warm transition-colors hover:ring-gold/50 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-surface-tinted text-heritage">
                        <Activity className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="break-words text-sm font-semibold text-charcoal">
                          {log.action}
                        </p>
                        {log.details && (
                          <p className="mt-0.5 break-words text-xs text-ink-muted">{log.details}</p>
                        )}
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-olive">
                          <span className="inline-flex items-center gap-1 font-medium">
                            <User className="h-3 w-3 text-gold" aria-hidden="true" />
                            <span>{log.actor || 'Administrator'}</span>
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3 text-gold" aria-hidden="true" />
                            <span>{formatTimeOnly(log.timestamp)}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 border-t border-border-warm/60 pt-2.5 sm:border-t-0 sm:pt-0">
                      <button
                        type="button"
                        onClick={() => setPendingDelete(log)}
                        aria-label={`Delete activity log ${log.action}`}
                        className="inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-xs font-medium text-olive transition-colors hover:bg-terracotta/10 hover:text-terracotta cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="sm:hidden">Delete</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredAndSorted.map((log, index) => (
            <article
              key={log.id}
              className="flex flex-col gap-3 rounded-2xl bg-soft-white p-4 text-xs ring-1 ring-border-warm sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-tinted text-[11px] font-semibold text-heritage">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="break-words text-sm font-semibold text-charcoal">{log.action}</p>
                  {log.details && (
                    <p className="mt-0.5 break-words text-xs text-ink-muted">{log.details}</p>
                  )}
                  <p className="mt-1 text-[11px] text-olive">by {log.actor || 'Administrator'}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-border-warm/60 pt-2.5 sm:justify-end sm:border-t-0 sm:pt-0">
                <span className="inline-flex items-center gap-1 text-olive">
                  <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>{formatFullDateTime(log.timestamp)}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setPendingDelete(log)}
                  aria-label={`Delete activity log ${log.action}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-olive transition-colors hover:bg-terracotta/10 hover:text-terracotta cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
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
