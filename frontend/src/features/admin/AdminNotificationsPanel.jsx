import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Bell,
  Calendar,
  CheckCheck,
  CheckCircle2,
  Clock,
  FileCheck2,
  MessageSquare,
  RefreshCw,
  Trash2,
  UserCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { EmptyState } from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { apiClient, USE_BACKEND_API } from '../../services/api/apiClient';
import { getManagedUsers } from '../../services/adminService';
import {
  deleteAdminContribution,
  fetchAdminContributions,
  updateContribution,
} from '../../services/contributionsService';
import { fetchAdminFeedbackList, updateFeedbackRecord } from '../../services/feedbackService';

const ADMIN_NOTIF_READ_KEY = 'zha_admin_notif_read_v1';
const EASE = [0.22, 1, 0.36, 1];

function formatFullDayDateTime(value) {
  if (!value) return 'Date unavailable';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date unavailable';
  return date.toLocaleString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getStatusPill(status) {
  if (status === 'Approved' || status === 'Active' || status === 'Resolved') {
    return 'bg-emerald-50 text-emerald-800 ring-emerald-200';
  }
  if (status === 'Rejected' || status === 'Suspended') {
    return 'bg-terracotta/12 text-terracotta ring-terracotta/25';
  }
  return 'bg-gold/15 text-charcoal ring-gold/30';
}

/**
 * Admin Notifications Center:
 * View all Pending, Approved, and Rejected items across users, contributions, and feedback,
 * with full day/date/time, direct inline Approve/Reject/Modify actions, and multi-clear.
 */
export function AdminNotificationsPanel({ onNavigate, onLog, onCountChange }) {
  const { user: currentUser } = useAuth();
  const prefersReducedMotion = useReducedMotion();
  const [users, setUsers] = useState(() => getManagedUsers());
  const [contributions, setContributions] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selectedIds, setSelectedIds] = useState([]);
  const [notice, setNotice] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);
  const [loading, setLoading] = useState(false);
  const [readIds, setReadIds] = useState(() => {
    try {
      const raw = window.localStorage.getItem(ADMIN_NOTIF_READ_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const refreshAll = () => {
    setLoading(true);
    Promise.allSettled([
      fetchAdminContributions().then((data) => {
        if (Array.isArray(data)) setContributions(data);
      }),
      fetchAdminFeedbackList().then((data) => {
        if (Array.isArray(data)) setFeedback(data);
      }),
      USE_BACKEND_API
        ? apiClient.get('/admin/users').then((res) => {
            if (Array.isArray(res.data)) setUsers(res.data);
          })
        : Promise.resolve(),
    ]).finally(() => setLoading(false));
  };

  useEffect(() => {
    refreshAll();
  }, []);

  const notifications = useMemo(() => {
    const list = [];

    // Contributor registration & status notifications
    users
      .filter((u) => u.role === 'CONTRIBUTOR')
      .forEach((u) => {
        const bucket =
          u.status === 'Pending Approval'
            ? 'pending'
            : u.status === 'Active'
              ? 'approved'
              : 'rejected';
        list.push({
          id: `user-${u.id}-${u.status}`,
          sourceType: 'user',
          raw: u,
          bucket,
          status: u.status,
          title:
            u.status === 'Pending Approval'
              ? `Contributor Waiting Approval: ${u.name}`
              : u.status === 'Active'
                ? `Contributor Approved: ${u.name}`
                : `Contributor Suspended: ${u.name}`,
          details: `${u.email} - Account status: ${u.status}`,
          timestamp: u.createdAt || new Date().toISOString(),
        });
      });

    // Community contributions notifications
    contributions.forEach((c) => {
      const bucket =
        c.status === 'Approved'
          ? 'approved'
          : c.status === 'Rejected'
            ? 'rejected'
            : 'pending';
      list.push({
        id: `contrib-${c.id}-${c.status}`,
        sourceType: 'contribution',
        raw: c,
        bucket,
        status: c.status,
        title: `${c.type}: ${c.title}`,
        details: `By ${c.contributorName} (${c.contributorEmail}) - ${c.island} / ${c.region}`,
        timestamp: c.updatedAt || c.submittedAt,
      });
    });

    // Visitor feedback notifications
    feedback.forEach((f) => {
      const bucket = f.status === 'Resolved' ? 'approved' : 'pending';
      list.push({
        id: `feedback-${f.id}-${f.status}`,
        sourceType: 'feedback',
        raw: f,
        bucket,
        status: f.status || 'New',
        title: `Visitor Feedback (${f.category})`,
        details: `${f.name || 'Visitor'}: ${f.message}`,
        timestamp: f.submittedAt,
      });
    });

    return list.sort(
      (a, b) => new Date(b.timestamp || 0).getTime() - new Date(a.timestamp || 0).getTime()
    );
  }, [users, contributions, feedback]);

  useEffect(() => {
    if (onCountChange) {
      const unreadCount = notifications.filter((n) => !readIds.includes(n.id)).length;
      onCountChange(unreadCount);
    }
  }, [notifications, readIds, onCountChange]);

  const filtered = useMemo(() => {
    if (filter === 'all') return notifications;
    if (filter === 'unread') return notifications.filter((n) => !readIds.includes(n.id));
    return notifications.filter((n) => n.bucket === filter);
  }, [notifications, filter, readIds]);

  const persistReadIds = (ids) => {
    setReadIds(ids);
    try {
      window.localStorage.setItem(ADMIN_NOTIF_READ_KEY, JSON.stringify(ids));
    } catch {
      // Ignore storage errors
    }
  };

  const toggleReadOne = (id) => {
    const isRead = readIds.includes(id);
    const next = isRead ? readIds.filter((item) => item !== id) : Array.from(new Set([...readIds, id]));
    persistReadIds(next);
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const markSelectedRead = () => {
    if (selectedIds.length === 0) return;
    persistReadIds(Array.from(new Set([...readIds, ...selectedIds])));
    setSelectedIds([]);
  };

  const markAllRead = () => {
    if (notifications.length === 0) return;
    persistReadIds(Array.from(new Set([...readIds, ...notifications.map((n) => n.id)])));
    setSelectedIds([]);
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Inline quick actions
  const handleUserStatus = async (target, status) => {
    setNotice('');
    if (USE_BACKEND_API && typeof target.id === 'number') {
      try {
        const res = await apiClient.patch(`/admin/users/${target.id}`, {
          status,
          actorEmail: currentUser?.email,
        });
        setUsers((prev) => prev.map((u) => (u.id === target.id ? res.data : u)));
      } catch {
        setUsers((prev) => prev.map((u) => (u.id === target.id ? { ...u, status } : u)));
      }
    } else {
      setUsers((prev) => prev.map((u) => (u.id === target.id ? { ...u, status } : u)));
    }
    setNotice(`${target.name} updated to ${status}.`);
    if (onLog) onLog(`Set Contributor Status to ${status}`, target.email);
  };

  const handleContributionStatus = async (item, status) => {
    setNotice('');
    const next = await updateContribution(item.id, { status });
    setContributions(next);
    setNotice(`"${item.title}" marked as ${status}.`);
    if (onLog) onLog(`Set Contribution to ${status}`, item.title);
  };

  const confirmContributionDelete = async () => {
    if (!pendingDelete) return;
    const item = pendingDelete;
    setPendingDelete(null);
    const next = await deleteAdminContribution(item.id);
    setContributions(next);
    setNotice(`"${item.title}" deleted.`);
    if (onLog) onLog('Deleted Contribution', item.title);
  };

  const handleFeedbackStatus = async (item, status) => {
    setNotice('');
    const next = await updateFeedbackRecord(item.id, { status });
    setFeedback(next);
    setNotice(`Feedback marked as ${status}.`);
    if (onLog) onLog(`Set Feedback to ${status}`, item.category);
  };

  const counts = {
    all: notifications.length,
    unread: notifications.filter((n) => !readIds.includes(n.id)).length,
    pending: notifications.filter((n) => n.bucket === 'pending').length,
    approved: notifications.filter((n) => n.bucket === 'approved').length,
    rejected: notifications.filter((n) => n.bucket === 'rejected').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-2xl font-medium text-charcoal">
            Admin Notifications
          </h2>
          <p className="text-xs text-olive">
            Review pending, approved, and rejected activity across users, contributions, and
            feedback.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={refreshAll}
            disabled={loading}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-surface-tinted px-3.5 text-xs font-medium text-charcoal hover:bg-charcoal hover:text-soft-white cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <div className="inline-flex flex-wrap gap-1 rounded-2xl bg-surface-tinted p-1">
            {[
              { id: 'all', label: `All (${counts.all})` },
              { id: 'unread', label: `Unread (${counts.unread})` },
              { id: 'pending', label: `Pending (${counts.pending})` },
              { id: 'approved', label: `Approved (${counts.approved})` },
              { id: 'rejected', label: `Rejected (${counts.rejected})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  filter === tab.id ? 'bg-charcoal text-soft-white' : 'text-charcoal'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={markSelectedRead}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-charcoal px-3.5 text-xs font-medium text-soft-white hover:bg-heritage cursor-pointer"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              <span>Mark Selected Read ({selectedIds.length})</span>
            </button>
          )}

          {counts.unread > 0 && (
            <button
              type="button"
              onClick={markAllRead}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-surface-tinted px-3.5 text-xs font-medium text-heritage hover:bg-charcoal hover:text-soft-white cursor-pointer"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              <span>Mark All as Read</span>
            </button>
          )}
        </div>
      </div>

      {notice && (
        <div className="rounded-2xl bg-surface-tinted px-4 py-3 text-xs font-medium text-heritage ring-1 ring-border-strong">
          {notice}
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications in this view"
          description="New contributor sign-ups, submissions, and visitor feedback will appear here with full day, date, and time."
        />
      ) : (
        <div className="space-y-3.5">
          {filtered.map((item, idx) => {
            const isSelected = selectedIds.includes(item.id);
            const isRead = readIds.includes(item.id);
            const Icon =
              item.sourceType === 'user'
                ? Users
                : item.sourceType === 'feedback'
                  ? MessageSquare
                  : FileCheck2;

            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.03, ease: EASE }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className={`flex flex-col gap-4 overflow-hidden rounded-[22px] p-4 shadow-[0_12px_30px_-22px_rgba(14,56,58,0.16)] ring-1 transition-all sm:p-6 ${
                  isSelected
                    ? 'bg-surface-tinted/35 ring-2 ring-heritage'
                    : isRead
                      ? 'bg-soft-white/75 ring-border-warm/80'
                      : 'bg-soft-white ring-gold/60'
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelect(item.id)}
                      aria-label={`Select ${item.title}`}
                      className="mt-2.5 h-4 w-4 shrink-0 rounded accent-heritage cursor-pointer"
                    />
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                        item.bucket === 'approved'
                          ? 'bg-emerald-50 text-emerald-700'
                          : item.bucket === 'rejected'
                            ? 'bg-terracotta/12 text-terracotta'
                            : 'bg-gold/15 text-charcoal'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {!isRead && (
                          <span
                            className="h-2 w-2 shrink-0 rounded-full bg-terracotta"
                            aria-label="Unread notification"
                          />
                        )}
                        <h3
                          className={`break-words font-editorial text-base sm:text-lg ${
                            isRead ? 'font-normal text-charcoal/80' : 'font-semibold text-charcoal'
                          }`}
                        >
                          {item.title}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${getStatusPill(item.status)}`}
                        >
                          {item.status}
                        </span>
                        {isRead && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-ivory px-2.5 py-0.5 text-[10px] font-semibold text-olive ring-1 ring-border-warm">
                            <CheckCheck className="h-3 w-3 text-heritage" aria-hidden="true" />
                            <span>Read</span>
                          </span>
                        )}
                      </div>
                      <p className="mt-1 break-words text-xs leading-relaxed text-ink-muted">
                        {item.details}
                      </p>
                      <p className="mt-2 inline-flex flex-wrap items-center gap-1.5 text-xs font-medium text-olive">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                        <span>{formatFullDayDateTime(item.timestamp)}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleReadOne(item.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 self-start rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      isRead
                        ? 'bg-ivory text-olive ring-1 ring-border-strong hover:bg-surface-tinted hover:text-charcoal'
                        : 'bg-surface-tinted text-heritage hover:bg-charcoal hover:text-soft-white'
                    }`}
                  >
                    <CheckCheck className="h-3.5 w-3.5" />
                    <span>{isRead ? 'Mark as Unread' : 'Mark as Read'}</span>
                  </button>
                </div>

                {/* Direct Inline Modify / Approve / Reject Controls */}
                <div className="flex flex-wrap items-center gap-2 border-t border-border-warm pt-3 sm:pl-10">
                  {item.sourceType === 'user' && (
                    <>
                      {item.status !== 'Active' && (
                        <button
                          type="button"
                          onClick={() => handleUserStatus(item.raw, 'Active')}
                          className="inline-flex items-center gap-1 rounded-full bg-charcoal px-3 py-1.5 text-xs font-medium text-soft-white hover:bg-heritage cursor-pointer"
                        >
                          <UserCheck className="h-3.5 w-3.5" />
                          <span>Approve Account</span>
                        </button>
                      )}
                      {item.status !== 'Suspended' && (
                        <button
                          type="button"
                          onClick={() => handleUserStatus(item.raw, 'Suspended')}
                          className="inline-flex items-center gap-1 rounded-full bg-terracotta/10 px-3 py-1.5 text-xs font-medium text-terracotta hover:bg-terracotta hover:text-soft-white cursor-pointer"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Reject / Suspend</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onNavigate && onNavigate('user-management')}
                        className="rounded-full bg-surface-tinted px-3 py-1.5 text-xs font-medium text-charcoal hover:bg-charcoal hover:text-soft-white cursor-pointer"
                      >
                        Modify User
                      </button>
                    </>
                  )}

                  {item.sourceType === 'contribution' && (
                    <>
                      {item.status !== 'Approved' && (
                        <button
                          type="button"
                          onClick={() => handleContributionStatus(item.raw, 'Approved')}
                          className="inline-flex items-center gap-1 rounded-full bg-charcoal px-3 py-1.5 text-xs font-medium text-soft-white hover:bg-heritage cursor-pointer"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Approve</span>
                        </button>
                      )}
                      {item.status !== 'Rejected' && (
                        <button
                          type="button"
                          onClick={() => handleContributionStatus(item.raw, 'Rejected')}
                          className="inline-flex items-center gap-1 rounded-full bg-terracotta/10 px-3 py-1.5 text-xs font-medium text-terracotta hover:bg-terracotta hover:text-soft-white cursor-pointer"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Reject</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onNavigate && onNavigate('contributions')}
                        className="rounded-full bg-surface-tinted px-3 py-1.5 text-xs font-medium text-charcoal hover:bg-charcoal hover:text-soft-white cursor-pointer"
                      >
                        Open &amp; Modify
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDelete(item.raw)}
                        className="inline-flex items-center gap-1 rounded-full bg-ivory px-3 py-1.5 text-xs font-medium text-olive ring-1 ring-border-strong hover:text-terracotta cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </>
                  )}

                  {item.sourceType === 'feedback' && (
                    <>
                      {item.status !== 'Resolved' && (
                        <button
                          type="button"
                          onClick={() => handleFeedbackStatus(item.raw, 'Resolved')}
                          className="inline-flex items-center gap-1 rounded-full bg-charcoal px-3 py-1.5 text-xs font-medium text-soft-white hover:bg-heritage cursor-pointer"
                        >
                          <Clock className="h-3.5 w-3.5" />
                          <span>Mark Resolved</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onNavigate && onNavigate('feedback')}
                        className="rounded-full bg-surface-tinted px-3 py-1.5 text-xs font-medium text-charcoal hover:bg-charcoal hover:text-soft-white cursor-pointer"
                      >
                        Open Feedback
                      </button>
                    </>
                  )}
                </div>
              </motion.article>
            );
          })}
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
        onConfirm={confirmContributionDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
