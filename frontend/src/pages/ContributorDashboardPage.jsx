import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpDown,
  Award,
  Bell,
  Calendar,
  CheckCheck,
  CheckCircle2,
  Clock,
  Edit3,
  FileText,
  History,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  MapPin,
  Menu,
  Paperclip,
  Plus,
  Save,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  UploadCloud,
  User,
  X,
  XCircle,
} from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { Button } from '../components/common/Button';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { EmptyState } from '../components/common/EmptyState';
import { ProfileEditForm } from '../components/forms/ProfileEditForm';
import { UserAccountMenu } from '../components/navigation/UserAccountMenu';
import { useAuth } from '../context/AuthContext';
import { ISLANDS, getRegionsByIsland } from '../data/regions';
import { apiClient, USE_BACKEND_API } from '../services/api/apiClient';
import { contributionsApi } from '../services/api';
import {
  CONTRIBUTION_TYPES,
  addContributorHistory,
  deleteMyContribution,
  getContributorHistory,
  getStoredContributions,
  hasActiveModifyPermission,
  saveContribution,
  updateMyContribution,
} from '../services/contributionsService';
import { hasNumbers, stripNumbers } from '../utils/validation';

const CONTRIBUTOR_SECTIONS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'new-submission', label: 'New Submission', icon: Plus },
  { id: 'submissions', label: 'My Submissions', icon: FileText },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'history', label: 'My History', icon: History },
  { id: 'profile', label: 'My Profile', icon: User },
];

const MAX_FILE_BYTES = 1_500_000;
const EASE = [0.22, 1, 0.36, 1];
const NOTIF_SEEN_KEY = 'zha_contributor_notif_seen_v1';
const NOTIF_CLEARED_KEY = 'zha_contributor_notif_cleared_v1';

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

function getStatusBadgeStyle(status) {
  if (status === 'Approved') return 'bg-emerald-50 text-emerald-800 ring-emerald-200';
  if (status === 'Rejected') return 'bg-terracotta/10 text-terracotta ring-terracotta/25';
  if (status?.includes('Delete')) return 'bg-amber-50 text-amber-900 ring-amber-200';
  return 'bg-surface-tinted text-heritage ring-border-strong';
}

/**
 * Dedicated Contributor Dashboard with modern animated UI, sidebar layout,
 * rich submission studio, attachment preview, and personal activity history.
 */
export function ContributorDashboardPage() {
  const { user, logout, updateSessionUser } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const prefersReducedMotion = useReducedMotion();
  const requestedSection = searchParams.get('section');
  const [activeSection, setActiveSection] = useState(
    CONTRIBUTOR_SECTIONS.some((s) => s.id === requestedSection) ? requestedSection : 'overview'
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopSidebarVisible, setDesktopSidebarVisible] = useState(true);

  const selectSection = (sectionId) => {
    const nextSection = CONTRIBUTOR_SECTIONS.some((s) => s.id === sectionId)
      ? sectionId
      : 'overview';
    setActiveSection(nextSection);
    setSidebarOpen(false);
    setSearchParams(nextSection === 'overview' ? {} : { section: nextSection });
  };

  const [submissions, setSubmissions] = useState(() => getStoredContributions());
  const [history, setHistory] = useState(() => getContributorHistory(user?.email));

  // New submission form state
  const [type, setType] = useState(CONTRIBUTION_TYPES[0]);
  const [title, setTitle] = useState('');
  const [islandId, setIslandId] = useState('unguja');
  const [regionId, setRegionId] = useState('mjini-magharibi');
  const [details, setDetails] = useState('');
  const [referenceSource, setReferenceSource] = useState('');
  const [oralSpeaker, setOralSpeaker] = useState('');
  const [oralConsent, setOralConsent] = useState(false);
  const [attachmentName, setAttachmentName] = useState('');
  const [attachmentType, setAttachmentType] = useState('');
  const [attachmentDataUrl, setAttachmentDataUrl] = useState('');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Filter & sort for My Submissions
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [statusNotice, setStatusNotice] = useState('');
  const [notifFilter, setNotifFilter] = useState('all');
  const [seenIds, setSeenIds] = useState(() => {
    try {
      const raw = window.localStorage.getItem(NOTIF_SEEN_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [clearedIds, setClearedIds] = useState(() => {
    try {
      const raw = window.localStorage.getItem(NOTIF_CLEARED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [selectedNotifIds, setSelectedNotifIds] = useState([]);

  // Inline edit state
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDetails, setEditDetails] = useState('');
  const [editSource, setEditSource] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);

  const availableRegions = getRegionsByIsland(islandId);
  const selectedRegionName =
    availableRegions.find((r) => r.id === regionId)?.name || availableRegions[0]?.name || '';
  const isOralHistory = type === 'Oral History Material';
  const directModifyAllowed = hasActiveModifyPermission(user);

  useEffect(() => {
    const nextSection = CONTRIBUTOR_SECTIONS.some((s) => s.id === requestedSection)
      ? requestedSection
      : 'overview';
    setActiveSection(nextSection);
  }, [requestedSection]);

  useEffect(() => {
    if (!user?.email) return;
    setHistory(getContributorHistory(user.email));
    if (!USE_BACKEND_API) return;

    contributionsApi
      .listMine(user.email)
      .then((data) => {
        if (Array.isArray(data)) setSubmissions(data);
      })
      .catch(() => {});

    apiClient
      .get('/auth/me', { params: { email: user.email } })
      .then((res) => {
        if (res.data) {
          updateSessionUser({
            editPermission: res.data.editPermission,
            editPermissionExpiresAt: res.data.editPermissionExpiresAt,
            status: res.data.status,
            role: res.data.role,
          });
        }
      })
      .catch(() => {});
  }, [user?.email, activeSection]);

  const mySubmissions = useMemo(() => {
    if (!user) return [];
    const mine = submissions.filter(
      (item) => item.contributorEmail?.toLowerCase() === user.email?.toLowerCase()
    );
    const query = search.trim().toLowerCase();
    const filtered = mine.filter((item) => {
      if (!query) return true;
      const hay = `${item.title || ''} ${item.details || ''} ${item.type || ''} ${item.region || ''}`.toLowerCase();
      return hay.includes(query);
    });
    return [...filtered].sort((a, b) => {
      const tA = new Date(a.submittedAt || 0).getTime();
      const tB = new Date(b.submittedAt || 0).getTime();
      if (sortBy === 'oldest') return tA - tB;
      if (sortBy === 'title-asc') return (a.title || '').localeCompare(b.title || '');
      return tB - tA;
    });
  }, [submissions, user, search, sortBy]);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory p-6">
        <div className="w-full max-w-md">
          <EmptyState
            icon={FileText}
            title="Sign In Required"
            description="Sign in with your approved contributor account to submit and manage historical records."
            actionLabel="Sign In"
            actionTo="/login"
          />
        </div>
      </div>
    );
  }

  const handleIslandChange = (nextIsland) => {
    setIslandId(nextIsland);
    const regions = getRegionsByIsland(nextIsland);
    setRegionId(regions[0]?.id || '');
  };

  const handleFilePick = (event) => {
    setFormError('');
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      setFormError('File is too large. Please choose an image or document under 1.5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setAttachmentName(file.name);
      setAttachmentType(file.type || 'application/octet-stream');
      setAttachmentDataUrl(typeof reader.result === 'string' ? reader.result : '');
    };
    reader.readAsDataURL(file);
  };

  const clearAttachment = () => {
    setAttachmentName('');
    setAttachmentType('');
    setAttachmentDataUrl('');
  };

  const handleCreateSubmission = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!title.trim() || !details.trim()) {
      setFormError('Please fill in both the title and historical details.');
      return;
    }
    if (isOralHistory && (!oralSpeaker.trim() || hasNumbers(oralSpeaker) || !oralConsent)) {
      setFormError('Oral history requires a valid speaker name (no numbers) and confirmed consent.');
      return;
    }

    try {
      setSubmitting(true);
      const record = await saveContribution({
        contributorName: user.name,
        contributorEmail: user.email,
        type,
        title: title.trim(),
        island: islandId === 'unguja' ? 'Unguja' : 'Pemba',
        region: selectedRegionName,
        details: details.trim(),
        referenceSource: referenceSource.trim(),
        oralSpeaker: isOralHistory ? oralSpeaker.trim() : '',
        oralConsent: isOralHistory ? oralConsent : false,
        attachmentName: attachmentName || '',
        attachmentType: attachmentType || '',
        attachmentDataUrl: attachmentDataUrl || '',
      });

      setSubmissions((prev) => [record, ...prev.filter((p) => p.id !== record.id)]);
      setHistory(
        addContributorHistory(
          user.email,
          'Submitted Material',
          record.title,
          attachmentName ? `With file: ${attachmentName}` : 'Waiting for review'
        )
      );
      setFormSuccess(`"${record.title}" submitted and waiting for review.`);
      setTitle('');
      setDetails('');
      setReferenceSource('');
      setOralSpeaker('');
      setOralConsent(false);
      clearAttachment();
    } catch (err) {
      setFormError(err.message || 'Could not submit your contribution.');
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditTitle(item.title || '');
    setEditDetails(item.details || '');
    setEditSource(item.referenceSource || '');
    setStatusNotice('');
  };

  const saveEdit = async (item) => {
    if (!editTitle.trim() || !editDetails.trim()) return;
    const updated = await updateMyContribution(
      item.id,
      {
        contributorEmail: user.email,
        title: editTitle.trim(),
        details: editDetails.trim(),
        referenceSource: editSource.trim(),
      },
      directModifyAllowed
    );
    if (updated) {
      setSubmissions((prev) => prev.map((s) => (s.id === item.id ? updated : s)));
      setHistory(
        addContributorHistory(
          user.email,
          directModifyAllowed ? 'Updated Submission' : 'Requested Update',
          updated.title,
          directModifyAllowed ? 'Saved' : 'Waiting for review'
        )
      );
      setStatusNotice(
        directModifyAllowed
          ? `"${updated.title}" updated.`
          : `"${updated.title}" update sent for review.`
      );
    }
    setEditingId(null);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    const item = pendingDelete;
    setPendingDelete(null);

    const result = await deleteMyContribution(item.id, user.email, directModifyAllowed);
    if (result?.deleted) {
      setSubmissions((prev) => prev.filter((s) => s.id !== item.id));
      setHistory(addContributorHistory(user.email, 'Deleted Submission', item.title, 'Removed'));
      setStatusNotice(`"${item.title}" has been deleted.`);
    } else if (result?.item) {
      setSubmissions((prev) => prev.map((s) => (s.id === item.id ? result.item : s)));
      setHistory(
        addContributorHistory(user.email, 'Requested Deletion', item.title, 'Waiting for review')
      );
      setStatusNotice(`Delete request for "${item.title}" sent for review.`);
    }
  };

  const approvedCount = mySubmissions.filter((s) => s.status === 'Approved').length;
  const pendingCount = mySubmissions.filter(
    (s) => s.status !== 'Approved' && s.status !== 'Rejected'
  ).length;

  const notifications = useMemo(() => {
    const items = [];
    if (user?.status === 'Active' || user?.role === 'CONTRIBUTOR') {
      items.push({
        id: `acct-approved-${user.email}`,
        kind: 'approved',
        title: 'Contributor Account Approved',
        message: 'Your contributor account is active. You can submit and manage historical records.',
        status: 'Approved',
        timestamp: user.createdAt || user.signedInAt || new Date().toISOString(),
      });
    }
    mySubmissions.forEach((sub) => {
      if (sub.status === 'Approved') {
        items.push({
          id: `sub-approved-${sub.id}-${sub.updatedAt || ''}`,
          kind: 'approved',
          title: `Submission Approved: ${sub.title}`,
          message:
            sub.adminFeedback ||
            `Your ${sub.type.toLowerCase()} for ${sub.region} (${sub.island}) has been approved by an administrator.`,
          status: 'Approved',
          timestamp: sub.updatedAt || sub.submittedAt,
        });
      } else if (sub.status === 'Rejected') {
        items.push({
          id: `sub-rejected-${sub.id}-${sub.updatedAt || ''}`,
          kind: 'rejected',
          title: `Submission Rejected: ${sub.title}`,
          message:
            sub.adminFeedback ||
            `Your ${sub.type.toLowerCase()} for ${sub.region} (${sub.island}) was not approved. Review any notes or submit an updated record.`,
          status: 'Rejected',
          timestamp: sub.updatedAt || sub.submittedAt,
        });
      } else if (
        sub.status === 'Needs More Information' ||
        sub.status === 'Under Review' ||
        sub.adminFeedback
      ) {
        items.push({
          id: `sub-status-${sub.id}-${sub.status}-${sub.updatedAt || ''}`,
          kind: 'update',
          title: `${sub.status}: ${sub.title}`,
          message:
            sub.adminFeedback ||
            `Administrator updated your submission status to "${sub.status}".`,
          status: sub.status,
          timestamp: sub.updatedAt || sub.submittedAt,
        });
      }
    });
    return items.sort(
      (a, b) => new Date(b.timestamp || 0).getTime() - new Date(a.timestamp || 0).getTime()
    );
  }, [mySubmissions, user]);

  const unreadCount = notifications.filter((n) => !seenIds.includes(n.id)).length;

  const persistSeenIds = (ids) => {
    setSeenIds(ids);
    try {
      window.localStorage.setItem(NOTIF_SEEN_KEY, JSON.stringify(ids));
    } catch {
      // Ignore storage errors
    }
  };

  const toggleReadNotification = (id) => {
    const isRead = seenIds.includes(id);
    const next = isRead ? seenIds.filter((item) => item !== id) : Array.from(new Set([...seenIds, id]));
    persistSeenIds(next);
    setSelectedNotifIds((prev) => prev.filter((item) => item !== id));
  };

  const markSelectedNotificationsRead = () => {
    if (selectedNotifIds.length === 0) return;
    persistSeenIds(Array.from(new Set([...seenIds, ...selectedNotifIds])));
    setSelectedNotifIds([]);
  };

  const toggleSelectNotification = (id) => {
    setSelectedNotifIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const markAllNotificationsRead = () => {
    if (notifications.length === 0) return;
    persistSeenIds(Array.from(new Set([...seenIds, ...notifications.map((n) => n.id)])));
    setSelectedNotifIds([]);
  };

  const openNotifications = () => {
    selectSection('notifications');
  };

  const filteredNotifications =
    notifFilter === 'approved'
      ? notifications.filter((n) => n.kind === 'approved')
      : notifFilter === 'rejected'
        ? notifications.filter((n) => n.kind === 'rejected')
        : notifications;

  const hoverLift = prefersReducedMotion ? undefined : { y: -5, scale: 1.01 };

  return (
    <div className="flex min-h-screen overflow-x-clip bg-ivory text-charcoal">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-charcoal/45 backdrop-blur-xs md:hidden"
          aria-hidden="true"
        />
      )}

      {/* Sidebar - pinned at md+ (768px+, including mobile Desktop Site mode) */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-screen w-64 shrink-0 flex-col bg-ocean-gallery text-ivory transition-transform duration-300 md:sticky md:top-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } ${desktopSidebarVisible ? 'md:translate-x-0' : 'md:hidden'}`}
      >
        <div className="flex items-center justify-between border-b border-sandstone/20 px-4 py-4">
          <Link to="/" className="inline-block">
            <BrandLogo size="sm" tone="light" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-ivory/80 hover:text-ivory md:hidden cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1.5">
            {CONTRIBUTOR_SECTIONS.map((sec) => {
              const Icon = sec.icon;
              const isActive = activeSection === sec.id;
              return (
                <li key={sec.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (sec.id === 'notifications') {
                        openNotifications();
                      } else {
                        selectSection(sec.id);
                      }
                    }}
                    className={`relative flex w-full items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-soft-white text-charcoal font-semibold shadow-sm'
                        : 'text-ivory/80 hover:bg-charcoal-soft hover:text-ivory hover:translate-x-0.5'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{sec.label}</span>
                    </span>
                    {sec.id === 'notifications' && unreadCount > 0 && (
                      <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-terracotta px-1.5 text-[10px] font-bold text-soft-white">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-sandstone/20 p-4">
          <Button
            onClick={logout}
            variant="outline-light"
            size="sm"
            icon={LogOut}
            iconPosition="left"
            className="w-full"
          >
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-2 border-b border-border-warm bg-soft-white/95 px-3 backdrop-blur-md sm:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (window.innerWidth >= 768) {
                  setDesktopSidebarVisible((prev) => !prev);
                } else {
                  setSidebarOpen(true);
                }
              }}
              aria-label="Toggle menu"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-warm bg-ivory text-charcoal transition-colors hover:border-heritage hover:text-heritage cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="truncate font-editorial text-lg font-medium text-charcoal sm:text-xl">
              {CONTRIBUTOR_SECTIONS.find((s) => s.id === activeSection)?.label}
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={openNotifications}
              aria-label="Open notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-ivory text-charcoal transition-colors hover:border-heritage hover:text-heritage cursor-pointer"
            >
              <Bell className="h-4.5 w-4.5" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-terracotta px-1 text-[10px] font-bold text-soft-white ring-2 ring-soft-white">
                  {unreadCount}
                </span>
              )}
            </button>
            <UserAccountMenu compact onSelectProfile={() => selectSection('profile')} />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 md:p-8">
          <AnimatePresence mode="wait">
            {/* OVERVIEW */}
            {activeSection === 'overview' && (
              <motion.div
                key="overview"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EASE }}
                className="space-y-6"
              >
                {/* Modern Welcome Hero Banner */}
                <div className="relative overflow-hidden rounded-[28px] bg-ocean-gallery p-7 text-ivory shadow-[0_22px_50px_-24px_rgba(14,56,58,0.55)] sm:p-9">
                  <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
                    <div className="max-w-xl">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-sandstone ring-1 ring-sandstone/30">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Contributor Studio</span>
                      </span>
                      <h2 className="mt-3 font-editorial text-3xl font-medium text-ivory sm:text-4xl">
                        Welcome, {user.name}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-ivory/80">
                        Document historical places, photographs, manuscripts, and oral stories from
                        Unguja and Pemba.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Button
                        variant="light"
                        icon={Plus}
                        iconPosition="left"
                        onClick={() => selectSection('new-submission')}
                      >
                        New Submission
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Animated Stat Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {[
                    {
                      label: 'Total Submissions',
                      value: mySubmissions.length,
                      icon: FileText,
                      accent: 'bg-surface-tinted text-heritage',
                      section: 'submissions',
                    },
                    {
                      label: 'Waiting for Review',
                      value: pendingCount,
                      icon: Clock,
                      accent: 'bg-gold/15 text-charcoal',
                      section: 'submissions',
                    },
                    {
                      label: 'Approved Records',
                      value: approvedCount,
                      icon: CheckCircle2,
                      accent: 'bg-emerald-50 text-emerald-700',
                      section: 'submissions',
                    },
                  ].map((stat, idx) => {
                    const StatIcon = stat.icon;
                    return (
                      <motion.button
                        key={stat.label}
                        type="button"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE }}
                        whileHover={hoverLift}
                        onClick={() => selectSection(stat.section)}
                        className="group flex items-center justify-between rounded-[24px] bg-soft-white p-6 text-left shadow-[0_14px_34px_-22px_rgba(14,56,58,0.18)] ring-1 ring-border-warm transition-shadow hover:shadow-[0_22px_44px_-20px_rgba(14,56,58,0.28)] hover:ring-gold/50 cursor-pointer"
                      >
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-olive">
                            {stat.label}
                          </p>
                          <p className="mt-2 font-editorial text-4xl font-medium text-charcoal">
                            {stat.value}
                          </p>
                        </div>
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${stat.accent}`}
                        >
                          <StatIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Quick Workspace Action Cards */}
                <div className="space-y-3">
                  <h3 className="font-editorial text-xl font-medium text-charcoal">
                    Quick Actions
                  </h3>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {[
                      {
                        title: 'Add History',
                        desc: 'Submit a historical site, photograph, document, or oral story.',
                        icon: Plus,
                        badge: 'Create',
                        section: 'new-submission',
                        iconStyle: 'bg-charcoal text-soft-white',
                      },
                      {
                        title: 'View My Submissions',
                        desc: 'Track review status, update entries, or manage your records.',
                        icon: FileText,
                        badge: `${mySubmissions.length} items`,
                        section: 'submissions',
                        iconStyle: 'bg-surface-tinted text-heritage',
                      },
                      {
                        title: 'My History',
                        desc: 'See your chronological log of submissions and edits.',
                        icon: History,
                        badge: `${history.length} events`,
                        section: 'history',
                        iconStyle: 'bg-gold/15 text-charcoal',
                      },
                      {
                        title: 'My Profile',
                        desc: 'Check your contributor details and account summary.',
                        icon: User,
                        badge: 'Account',
                        section: 'profile',
                        iconStyle: 'bg-terracotta/12 text-terracotta',
                      },
                    ].map((card, idx) => {
                      const CardIcon = card.icon;
                      return (
                        <motion.button
                          key={card.title}
                          type="button"
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.36, delay: 0.12 + idx * 0.05, ease: EASE }}
                          whileHover={hoverLift}
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                          onClick={() => selectSection(card.section)}
                          className="group flex flex-col justify-between rounded-[24px] bg-soft-white p-6 text-left shadow-[0_14px_34px_-22px_rgba(14,56,58,0.16)] ring-1 ring-border-warm transition-all hover:shadow-[0_24px_48px_-20px_rgba(14,56,58,0.26)] hover:ring-gold/60 cursor-pointer"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${card.iconStyle}`}
                              >
                                <CardIcon className="h-5 w-5" aria-hidden="true" />
                              </span>
                              <span className="rounded-full bg-ivory px-2.5 py-1 text-[11px] font-medium text-olive ring-1 ring-border-warm">
                                {card.badge}
                              </span>
                            </div>

                            <h4 className="mt-4 font-editorial text-lg font-medium text-charcoal group-hover:text-heritage">
                              {card.title}
                            </h4>
                            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                              {card.desc}
                            </p>
                          </div>

                          <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-heritage">
                            <span>Open</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Recent Submissions Preview */}
                {mySubmissions.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-editorial text-xl font-medium text-charcoal">
                        Recent Submissions
                      </h3>
                      <button
                        type="button"
                        onClick={() => selectSection('submissions')}
                        className="text-xs font-semibold text-heritage hover:text-terracotta cursor-pointer"
                      >
                        View All
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {mySubmissions.slice(0, 2).map((item) => (
                        <motion.div
                          key={item.id}
                          whileHover={hoverLift}
                          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                          className="rounded-[22px] bg-soft-white p-5 shadow-[0_12px_30px_-22px_rgba(14,56,58,0.16)] ring-1 ring-border-warm"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                              {item.type}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${getStatusBadgeStyle(item.status)}`}
                            >
                              {item.status}
                            </span>
                          </div>
                          <h4 className="mt-2 font-editorial text-lg font-medium text-charcoal">
                            {item.title}
                          </h4>
                          <p className="mt-1 line-clamp-2 text-xs text-ink-muted">{item.details}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* NEW SUBMISSION STUDIO */}
            {activeSection === 'new-submission' && (
              <motion.div
                key="new-submission"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EASE }}
                className="grid grid-cols-1 items-start gap-7 xl:grid-cols-12"
              >
                <form
                  onSubmit={handleCreateSubmission}
                  className="space-y-6 rounded-[28px] bg-soft-white p-6 shadow-[0_16px_40px_-26px_rgba(14,56,58,0.18)] ring-1 ring-border-warm sm:p-8 xl:col-span-8"
                >
                  <div>
                    <h2 className="font-editorial text-2xl font-medium text-charcoal sm:text-3xl">
                      New Historical Submission
                    </h2>
                    <p className="mt-1 text-xs text-olive">
                      Fill in the details below and attach any photograph or reference document.
                    </p>
                  </div>

                  {formError && (
                    <motion.p
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-2xl bg-terracotta/10 px-4 py-3 text-sm font-medium text-terracotta"
                    >
                      {formError}
                    </motion.p>
                  )}
                  {formSuccess && (
                    <motion.p
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 ring-1 ring-emerald-200"
                    >
                      {formSuccess}
                    </motion.p>
                  )}

                  {/* Category Pill Selector */}
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-olive">
                      Category
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {CONTRIBUTION_TYPES.map((ct) => {
                        const selected = type === ct;
                        return (
                          <motion.button
                            key={ct}
                            type="button"
                            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                            onClick={() => setType(ct)}
                            className={`rounded-full px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                              selected
                                ? 'bg-charcoal text-soft-white shadow-sm'
                                : 'bg-ivory text-charcoal ring-1 ring-border-strong hover:bg-surface-tinted'
                            }`}
                          >
                            {ct}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Title & Location */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive">
                        Title / Subject *
                      </label>
                      <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., Historic mosque ruins in Micheweni"
                        className="min-h-[48px] w-full rounded-2xl border border-border-strong bg-ivory/70 px-4 text-sm text-charcoal transition-colors focus:border-heritage focus:bg-soft-white"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive">
                        Island
                      </label>
                      <select
                        value={islandId}
                        onChange={(e) => handleIslandChange(e.target.value)}
                        className="min-h-[48px] w-full rounded-2xl border border-border-strong bg-ivory/70 px-4 text-sm text-charcoal focus:border-heritage focus:bg-soft-white"
                      >
                        {ISLANDS.map((isl) => (
                          <option key={isl.id} value={isl.id}>
                            {isl.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive">
                        Official Region
                      </label>
                      <select
                        value={regionId}
                        onChange={(e) => setRegionId(e.target.value)}
                        className="min-h-[48px] w-full rounded-2xl border border-border-strong bg-ivory/70 px-4 text-sm text-charcoal focus:border-heritage focus:bg-soft-white"
                      >
                        {availableRegions.map((reg) => (
                          <option key={reg.id} value={reg.id}>
                            {reg.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Details */}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive">
                      Historical Story &amp; Facts *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Write clear historical facts, estimated or exact dates, and local significance..."
                      className="w-full rounded-2xl border border-border-strong bg-ivory/70 p-4 text-sm text-charcoal transition-colors focus:border-heritage focus:bg-soft-white"
                    />
                  </div>

                  {/* Reference Source */}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive">
                      Supporting Reference / Source
                    </label>
                    <input
                      type="text"
                      value={referenceSource}
                      onChange={(e) => setReferenceSource(e.target.value)}
                      placeholder="Book title, archive number, museum record, or website URL"
                      className="min-h-[48px] w-full rounded-2xl border border-border-strong bg-ivory/70 px-4 text-sm text-charcoal focus:border-heritage focus:bg-soft-white"
                    />
                  </div>

                  {/* Modern Upload Zone */}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive">
                      Photograph or Document File (Optional - Max 1.5 MB)
                    </label>
                    {!attachmentName ? (
                      <label className="group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border-strong bg-ivory/60 px-6 py-7 text-center transition-all hover:border-heritage hover:bg-surface-tinted/60">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-soft-white text-heritage shadow-xs transition-transform duration-300 group-hover:-translate-y-1">
                          <UploadCloud className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-sm font-medium text-charcoal">
                          Click to upload image or reference document
                        </span>
                        <span className="text-xs text-olive">
                          JPG, PNG, WEBP, PDF, DOC, or TXT
                        </span>
                        <input
                          type="file"
                          accept="image/*,.pdf,.doc,.docx,.txt"
                          onChange={handleFilePick}
                          className="sr-only"
                        />
                      </label>
                    ) : (
                      <div className="flex items-center justify-between gap-4 rounded-2xl bg-surface-tinted p-4 ring-1 ring-border-strong">
                        <div className="flex items-center gap-3.5 min-w-0">
                          {attachmentType.startsWith('image/') && attachmentDataUrl ? (
                            <img
                              src={attachmentDataUrl}
                              alt={attachmentName}
                              className="h-16 w-16 rounded-xl object-cover ring-1 ring-border-warm"
                            />
                          ) : (
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-soft-white text-heritage">
                              <Paperclip className="h-5 w-5" />
                            </span>
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-charcoal">
                              {attachmentName}
                            </p>
                            <p className="text-xs text-olive">Ready to attach</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={clearAttachment}
                          className="rounded-full bg-soft-white p-2 text-olive hover:text-terracotta cursor-pointer"
                          aria-label="Remove attachment"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  {isOralHistory && (
                    <div className="space-y-3 rounded-2xl bg-surface-tinted p-5 ring-1 ring-border-strong">
                      <input
                        type="text"
                        value={oralSpeaker}
                        onChange={(e) => setOralSpeaker(stripNumbers(e.target.value))}
                        placeholder="Speaker / Narrator Name (letters only)"
                        className="min-h-[44px] w-full rounded-xl border border-border-strong bg-soft-white px-4 text-sm text-charcoal"
                      />
                      <label className="flex items-start gap-2.5 text-xs text-ink-muted cursor-pointer">
                        <input
                          type="checkbox"
                          checked={oralConsent}
                          onChange={(e) => setOralConsent(e.target.checked)}
                          className="mt-0.5 h-4 w-4 accent-heritage"
                        />
                        <span>
                          I confirm consent was given to record and attribute this oral history.
                        </span>
                      </label>
                    </div>
                  )}

                  <div className="flex items-center justify-end pt-2">
                    <Button type="submit" icon={Send} iconPosition="left" disabled={submitting}>
                      {submitting ? 'Submitting...' : 'Submit Material'}
                    </Button>
                  </div>
                </form>

                {/* Live Preview Card */}
                <aside className="sticky top-22 space-y-4 xl:col-span-4">
                  <div className="overflow-hidden rounded-[26px] bg-soft-white shadow-[0_18px_44px_-24px_rgba(14,56,58,0.2)] ring-1 ring-border-warm">
                    {attachmentType.startsWith('image/') && attachmentDataUrl ? (
                      <div className="aspect-[16/10] w-full overflow-hidden bg-surface-tinted">
                        <img
                          src={attachmentDataUrl}
                          alt="Live preview"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-coastal-mist text-olive">
                        <ImageIcon className="h-7 w-7 opacity-60" aria-hidden="true" />
                        <span className="mt-2 text-xs">Live Submission Preview</span>
                      </div>
                    )}

                    <div className="p-5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                        {type}
                      </span>
                      <h3 className="mt-1 font-editorial text-xl font-medium text-charcoal">
                        {title.trim() || 'Your submission title'}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-olive">
                        <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>
                          {islandId === 'unguja' ? 'Unguja' : 'Pemba'} - {selectedRegionName}
                        </span>
                      </p>
                      <p className="mt-3 line-clamp-4 text-xs leading-relaxed text-ink-muted">
                        {details.trim() ||
                          'Your historical description will appear here as you write.'}
                      </p>
                      {referenceSource.trim() && (
                        <p className="mt-3 border-t border-border-warm pt-2.5 text-[11px] text-olive">
                          Source: {referenceSource.trim()}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="rounded-[24px] bg-ocean-gallery p-5 text-ivory shadow-[0_16px_36px_-22px_rgba(14,56,58,0.45)]">
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-sandstone">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Quick Guide</span>
                    </p>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ivory/85">
                      <li>Select the verified island (Unguja or Pemba) and region.</li>
                      <li>Include a book, archive, or clear source when available.</li>
                      <li>Attach a clear image or reference document if you have one.</li>
                    </ul>
                  </div>
                </aside>
              </motion.div>
            )}

            {/* MY SUBMISSIONS */}
            {activeSection === 'submissions' && (
              <motion.div
                key="submissions"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EASE }}
                className="space-y-6"
              >
                {statusNotice && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl bg-surface-tinted px-4 py-3 text-xs font-medium text-heritage ring-1 ring-border-strong"
                  >
                    {statusNotice}
                  </motion.div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative flex-1 max-w-md">
                    <Search
                      className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-olive"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search your submissions..."
                      className="min-h-[44px] w-full rounded-full border border-border-strong bg-soft-white py-2 pr-4 pl-11 text-sm text-charcoal"
                    />
                  </div>

                  <div className="flex items-center gap-2.5">
                    <ArrowUpDown className="h-4 w-4 text-olive" aria-hidden="true" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="min-h-[44px] rounded-full border border-border-strong bg-soft-white px-4 text-xs font-medium text-charcoal"
                    >
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="title-asc">Title (A - Z)</option>
                    </select>
                    <Button
                      size="sm"
                      icon={Plus}
                      iconPosition="left"
                      onClick={() => selectSection('new-submission')}
                    >
                      Add New
                    </Button>
                  </div>
                </div>

                {mySubmissions.length === 0 ? (
                  <EmptyState
                    icon={FileText}
                    title="No submissions yet"
                    description="Add a historical site, photograph, document, or oral history to see it here."
                    actionLabel="New Submission"
                    onAction={() => selectSection('new-submission')}
                  />
                ) : (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {mySubmissions.map((item, idx) => {
                      const isEditing = editingId === item.id;
                      const isImage =
                        item.attachmentType?.startsWith('image/') && item.attachmentDataUrl;
                      return (
                        <motion.article
                          key={item.id}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.32, delay: idx * 0.04, ease: EASE }}
                          whileHover={isEditing ? undefined : hoverLift}
                          className="group flex flex-col overflow-hidden rounded-[26px] bg-soft-white shadow-[0_14px_36px_-24px_rgba(14,56,58,0.18)] ring-1 ring-border-warm transition-shadow hover:shadow-[0_24px_50px_-22px_rgba(14,56,58,0.28)] hover:ring-gold/50"
                        >
                          {isImage && (
                            <div className="aspect-[16/9] w-full overflow-hidden bg-surface-tinted">
                              <img
                                src={item.attachmentDataUrl}
                                alt={item.attachmentName || item.title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>
                          )}

                          <div className="flex flex-1 flex-col p-6">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                                {item.type}
                              </span>
                              <span
                                className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ring-1 ${getStatusBadgeStyle(item.status)}`}
                              >
                                {item.status}
                              </span>
                            </div>

                            {isEditing ? (
                              <div className="mt-4 space-y-3">
                                <input
                                  type="text"
                                  value={editTitle}
                                  onChange={(e) => setEditTitle(e.target.value)}
                                  className="min-h-[42px] w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
                                />
                                <textarea
                                  rows={3}
                                  value={editDetails}
                                  onChange={(e) => setEditDetails(e.target.value)}
                                  className="w-full rounded-xl border border-border-strong bg-ivory p-3 text-sm text-charcoal"
                                />
                                <input
                                  type="text"
                                  value={editSource}
                                  onChange={(e) => setEditSource(e.target.value)}
                                  placeholder="Supporting reference"
                                  className="min-h-[42px] w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
                                />
                                <div className="flex flex-wrap gap-2">
                                  <Button
                                    size="sm"
                                    icon={Save}
                                    iconPosition="left"
                                    onClick={() => saveEdit(item)}
                                  >
                                    Save Update
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="secondary"
                                    onClick={() => setEditingId(null)}
                                  >
                                    Cancel
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <h3 className="mt-2 font-editorial text-xl font-medium text-charcoal">
                                  {item.title}
                                </h3>
                                <p className="mt-1 inline-flex items-center gap-1 text-xs text-olive">
                                  <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                                  <span>
                                    {item.island} - {item.region}
                                  </span>
                                </p>

                                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                                  {item.details}
                                </p>

                                {item.referenceSource && (
                                  <p className="mt-3 text-xs text-olive">
                                    <strong className="text-charcoal">Source:</strong>{' '}
                                    {item.referenceSource}
                                  </p>
                                )}

                                {item.attachmentName && !isImage && (
                                  <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-ivory px-3 py-2 text-xs font-medium text-charcoal">
                                    <Paperclip className="h-3.5 w-3.5 text-heritage" />
                                    <span className="truncate">{item.attachmentName}</span>
                                  </div>
                                )}

                                {item.adminFeedback && (
                                  <div className="mt-3 rounded-xl bg-surface-tinted p-3 text-xs text-charcoal">
                                    <strong>Admin Note:</strong> {item.adminFeedback}
                                  </div>
                                )}

                                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border-warm pt-3.5">
                                  <span className="inline-flex items-center gap-1 text-[11px] text-olive">
                                    <Clock className="h-3.5 w-3.5" />
                                    {item.submittedAt
                                      ? new Date(item.submittedAt).toLocaleDateString()
                                      : ''}
                                  </span>

                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => startEdit(item)}
                                      className="inline-flex items-center gap-1 rounded-full bg-surface-tinted px-3.5 py-1.5 text-xs font-medium text-charcoal transition-colors hover:bg-charcoal hover:text-soft-white cursor-pointer"
                                    >
                                      <Edit3 className="h-3.5 w-3.5" />
                                      <span>Update</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setPendingDelete(item)}
                                      className="inline-flex items-center gap-1 rounded-full bg-terracotta/10 px-3.5 py-1.5 text-xs font-medium text-terracotta transition-colors hover:bg-terracotta hover:text-soft-white cursor-pointer"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                      <span>Delete</span>
                                    </button>
                                  </div>
                                </div>
                              </>
                            )}
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}

            {/* NOTIFICATIONS PAGE */}
            {activeSection === 'notifications' && (
              <motion.div
                key="notifications"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EASE }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-editorial text-2xl font-medium text-charcoal">
                      Approval Notifications
                    </h2>
                    <p className="text-xs text-olive">
                      Track approved records and administrator updates with exact day, date, and
                      time.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex flex-wrap gap-1 rounded-2xl bg-surface-tinted p-1">
                      {[
                        { id: 'all', label: `All (${notifications.length})` },
                        {
                          id: 'approved',
                          label: `Approved (${notifications.filter((n) => n.kind === 'approved').length})`,
                        },
                        {
                          id: 'rejected',
                          label: `Rejected (${notifications.filter((n) => n.kind === 'rejected').length})`,
                        },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setNotifFilter(tab.id)}
                          className={`rounded-xl px-3 py-1.5 text-xs font-medium cursor-pointer ${
                            notifFilter === tab.id
                              ? 'bg-charcoal text-soft-white'
                              : 'text-charcoal'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {selectedNotifIds.length > 0 && (
                      <button
                        type="button"
                        onClick={markSelectedNotificationsRead}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-charcoal px-3.5 text-xs font-medium text-soft-white hover:bg-heritage cursor-pointer"
                      >
                        <CheckCheck className="h-3.5 w-3.5" />
                        <span>Mark Selected Read ({selectedNotifIds.length})</span>
                      </button>
                    )}

                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-surface-tinted px-3.5 text-xs font-medium text-heritage hover:bg-charcoal hover:text-soft-white cursor-pointer"
                      >
                        <CheckCheck className="h-3.5 w-3.5" />
                        <span>Mark All as Read</span>
                      </button>
                    )}
                  </div>
                </div>

                {filteredNotifications.length === 0 ? (
                  <EmptyState
                    icon={Bell}
                    title="No notifications to show"
                    description="Approved, rejected, and reviewed submissions will appear here with the exact day, date, and time."
                  />
                ) : (
                  <div className="space-y-3.5">
                    {filteredNotifications.map((notif, idx) => {
                      const isApproved = notif.kind === 'approved';
                      const isRejected = notif.kind === 'rejected';
                      const isSelected = selectedNotifIds.includes(notif.id);
                      const isRead = seenIds.includes(notif.id);
                      return (
                        <motion.article
                          key={notif.id}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28, delay: idx * 0.04, ease: EASE }}
                          whileHover={hoverLift}
                          className={`flex flex-col gap-3 overflow-hidden rounded-[22px] p-4 shadow-[0_12px_32px_-22px_rgba(14,56,58,0.16)] ring-1 transition-colors sm:flex-row sm:items-start sm:justify-between sm:p-6 ${
                            isSelected
                              ? 'bg-surface-tinted/35 ring-2 ring-heritage'
                              : isRead
                                ? 'bg-soft-white/75 ring-border-warm/80'
                                : 'bg-soft-white ring-gold/60'
                          }`}
                        >
                          <div className="flex min-w-0 flex-1 items-start gap-3">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelectNotification(notif.id)}
                              aria-label={`Select notification ${notif.title}`}
                              className="mt-2.5 h-4 w-4 shrink-0 rounded accent-heritage cursor-pointer"
                            />
                            <span
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                                isApproved
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : isRejected
                                    ? 'bg-terracotta/12 text-terracotta'
                                    : 'bg-surface-tinted text-heritage'
                              }`}
                            >
                              {isApproved ? (
                                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                              ) : isRejected ? (
                                <XCircle className="h-5 w-5" aria-hidden="true" />
                              ) : (
                                <Bell className="h-5 w-5" aria-hidden="true" />
                              )}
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
                                  {notif.title}
                                </h3>
                                <span
                                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${getStatusBadgeStyle(notif.status)}`}
                                >
                                  {notif.status}
                                </span>
                                {isRead && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-ivory px-2.5 py-0.5 text-[10px] font-semibold text-olive ring-1 ring-border-warm">
                                    <CheckCheck className="h-3 w-3 text-heritage" aria-hidden="true" />
                                    <span>Read</span>
                                  </span>
                                )}
                              </div>
                              <p className="mt-1.5 break-words text-xs leading-relaxed text-ink-muted sm:text-sm">
                                {notif.message}
                              </p>
                              <p className="mt-2.5 inline-flex flex-wrap items-center gap-1.5 text-xs font-medium text-olive">
                                <Calendar className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                                <span>{formatFullDayDateTime(notif.timestamp)}</span>
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2 self-start">
                            <button
                              type="button"
                              onClick={() => toggleReadNotification(notif.id)}
                              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                                isRead
                                  ? 'bg-ivory text-olive ring-1 ring-border-strong hover:bg-surface-tinted hover:text-charcoal'
                                  : 'bg-surface-tinted text-heritage hover:bg-charcoal hover:text-soft-white'
                              }`}
                            >
                              <CheckCheck className="h-3.5 w-3.5" />
                              <span>{isRead ? 'Mark as Unread' : 'Mark as Read'}</span>
                            </button>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}

            {/* MY HISTORY */}
            {activeSection === 'history' && (
              <motion.div
                key="history"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EASE }}
                className="space-y-4"
              >
                <h2 className="font-editorial text-2xl font-medium text-charcoal">
                  My Activity History
                </h2>
                {history.length === 0 ? (
                  <EmptyState
                    icon={History}
                    title="No history recorded yet"
                    description="Your submissions, updates, and delete requests will appear here in chronological order."
                  />
                ) : (
                  <div className="space-y-2.5">
                    {history.map((entry, idx) => (
                      <motion.div
                        key={entry.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: idx * 0.03 }}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-soft-white p-4 text-xs shadow-xs ring-1 ring-border-warm transition-colors hover:ring-gold/50"
                      >
                        <div className="flex items-start gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-tinted text-[11px] font-semibold text-heritage">
                            {idx + 1}
                          </span>
                          <div>
                            <p className="font-semibold text-charcoal">
                              {entry.action}: {entry.title}
                            </p>
                            {entry.note && <p className="text-ink-muted">{entry.note}</p>}
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 text-olive">
                          <Clock className="h-3.5 w-3.5" />
                          {new Date(entry.timestamp).toLocaleString()}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* MY PROFILE */}
            {activeSection === 'profile' && (
              <motion.div
                key="profile"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EASE }}
                className="space-y-6"
              >
                {/* Profile Cover Header */}
                <div className="overflow-hidden rounded-[28px] bg-soft-white shadow-[0_18px_44px_-24px_rgba(14,56,58,0.18)] ring-1 ring-border-warm">
                  <div className="h-32 bg-ocean-gallery px-6 sm:h-36 sm:px-8" />
                  <div className="px-6 pb-7 sm:px-8">
                    <div className="-mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div className="flex items-end gap-4">
                        <span className="flex h-24 w-24 items-center justify-center rounded-[24px] bg-charcoal font-editorial text-4xl font-medium text-sandstone shadow-lg ring-4 ring-soft-white">
                          {(user.name || 'U').trim().charAt(0).toUpperCase()}
                        </span>
                        <div className="pb-1">
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
                            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Verified Contributor</span>
                          </span>
                          <h2 className="mt-1 font-editorial text-2xl font-medium text-charcoal sm:text-3xl">
                            {user.name}
                          </h2>
                          <p className="text-xs text-olive">{user.email}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        <Button
                          size="sm"
                          variant="secondary"
                          icon={Bell}
                          iconPosition="left"
                          onClick={openNotifications}
                        >
                          Notifications ({notifications.length})
                        </Button>
                        <Button
                          size="sm"
                          icon={Plus}
                          iconPosition="left"
                          onClick={() => selectSection('new-submission')}
                        >
                          Add History
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Profile Detail Grid */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="rounded-[26px] bg-soft-white p-6 shadow-[0_14px_34px_-22px_rgba(14,56,58,0.14)] ring-1 ring-border-warm lg:col-span-7">
                    <h3 className="font-editorial text-xl font-medium text-charcoal">
                      Account Information
                    </h3>
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl bg-ivory p-4">
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-olive">
                          <User className="h-3.5 w-3.5 text-heritage" />
                          <span>Full Name</span>
                        </p>
                        <p className="mt-1.5 text-sm font-semibold text-charcoal">{user.name}</p>
                      </div>

                      <div className="rounded-2xl bg-ivory p-4">
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-olive">
                          <Mail className="h-3.5 w-3.5 text-heritage" />
                          <span>Email Address</span>
                        </p>
                        <p className="mt-1.5 truncate text-sm font-semibold text-charcoal">
                          {user.email}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-ivory p-4">
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-olive">
                          <Award className="h-3.5 w-3.5 text-gold" />
                          <span>Role</span>
                        </p>
                        <p className="mt-1.5 text-sm font-semibold text-heritage">{user.role}</p>
                      </div>

                      <div className="rounded-2xl bg-ivory p-4">
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-olive">
                          <Calendar className="h-3.5 w-3.5 text-gold" />
                          <span>Last Signed In</span>
                        </p>
                        <p className="mt-1.5 text-xs font-medium text-charcoal">
                          {formatFullDayDateTime(user.signedInAt)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[26px] bg-soft-white p-6 shadow-[0_14px_34px_-22px_rgba(14,56,58,0.14)] ring-1 ring-border-warm lg:col-span-5">
                    <h3 className="font-editorial text-xl font-medium text-charcoal">
                      Contribution Summary
                    </h3>
                    <div className="mt-5 space-y-3">
                      <div className="flex items-center justify-between rounded-2xl bg-ivory px-4 py-3.5">
                        <span className="text-xs font-medium text-ink-muted">Total Submitted</span>
                        <span className="font-editorial text-2xl font-medium text-charcoal">
                          {mySubmissions.length}
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-2xl bg-emerald-50/70 px-4 py-3.5">
                        <span className="text-xs font-medium text-emerald-900">
                          Approved Records
                        </span>
                        <span className="font-editorial text-2xl font-medium text-emerald-800">
                          {approvedCount}
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-2xl bg-surface-tinted px-4 py-3.5">
                        <span className="text-xs font-medium text-heritage">Waiting for Review</span>
                        <span className="font-editorial text-2xl font-medium text-heritage">
                          {pendingCount}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <ProfileEditForm />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title={directModifyAllowed ? 'Delete Submission' : 'Request Deletion'}
        message={
          pendingDelete
            ? directModifyAllowed
              ? `Permanently delete "${pendingDelete.title}"? This action cannot be undone.`
              : `Send a request to delete "${pendingDelete.title}" for administrator approval?`
            : ''
        }
        confirmLabel={directModifyAllowed ? 'Delete' : 'Request Delete'}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
