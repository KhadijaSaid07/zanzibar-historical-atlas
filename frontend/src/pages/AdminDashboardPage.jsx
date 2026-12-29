import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  Archive,
  ArrowRight,
  AudioLines,
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  Camera,
  ChevronDown,
  FileCheck2,
  Globe,
  History,
  Landmark,
  LayoutDashboard,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Settings,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { ProfileEditForm } from '../components/forms/ProfileEditForm';
import { UserAccountMenu } from '../components/navigation/UserAccountMenu';
import { useAuth } from '../context/AuthContext';
import { ARCHIVE_ITEMS } from '../data/archivesData';
import { AUDIO_STORIES } from '../data/audioStoriesData';
import { HISTORICAL_EVENTS } from '../data/eventsData';
import { HISTORICAL_SITES } from '../data/historicalSites';
import { SUPPORTED_LANGUAGES } from '../data/navigation';
import { PERSONALITIES } from '../data/personalitiesData';
import { ALL_REGIONS } from '../data/regions';
import { THEN_AND_NOW_COMPARISONS } from '../data/thenAndNowData';
import { TIMELINE_ENTRIES, TIMELINE_PERIODS } from '../data/timelineData';
import { AdminActivityLogsPanel } from '../features/admin/AdminActivityLogsPanel';
import { AdminCollectionsPanel } from '../features/admin/AdminCollectionsPanel';
import { AdminContributionsPanel } from '../features/admin/AdminContributionsPanel';
import { AdminFeedbackPanel } from '../features/admin/AdminFeedbackPanel';
import { AdminMediaAndTimelinePanel } from '../features/admin/AdminMediaAndTimelinePanel';
import { AdminNotificationsPanel } from '../features/admin/AdminNotificationsPanel';
import { AdminReportsPanel } from '../features/admin/AdminReportsPanel';
import { AdminSitesPanel } from '../features/admin/AdminSitesPanel';
import { AdminUsersPanel } from '../features/admin/AdminUsersPanel';
import { apiClient, USE_BACKEND_API } from '../services/api/apiClient';
import { getActivityLogs, logAdminAction } from '../services/adminService';
import { getStoredContributions } from '../services/contributionsService';
import { getPrivateFeedbackList } from '../services/feedbackService';

const ADMIN_PINNED_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
];

const ADMIN_SIDEBAR_GROUPS = [
  {
    id: 'users',
    label: 'Users',
    icon: Users,
    items: [
      { id: 'contributions', label: 'Community Contributions', icon: FileCheck2 },
      { id: 'user-management', label: 'User Management', icon: Users },
      { id: 'users-permissions', label: 'Users & Permissions', icon: Shield },
      { id: 'feedback', label: 'Visitor Feedback', icon: MessageSquare },
    ],
  },
  {
    id: 'heritage-content',
    label: 'Historical Content',
    icon: Landmark,
    items: [
      { id: 'sites', label: 'Historical Sites', icon: Landmark },
      { id: 'regions', label: 'Regions & Geography', icon: MapPin },
      { id: 'personalities', label: 'Personalities', icon: Users },
      { id: 'events', label: 'Historical Events', icon: Calendar },
      { id: 'timeline', label: 'Timeline & Periods', icon: History },
      { id: 'claims', label: 'Historical Claims', icon: FileCheck2 },
      { id: 'sources', label: 'References & Sources', icon: BookOpen },
    ],
  },
  {
    id: 'media-languages',
    label: 'Media & Languages',
    icon: Camera,
    items: [
      { id: 'archives', label: 'Digital Archives', icon: Archive },
      { id: 'photographs', label: 'Photographs', icon: Camera },
      { id: 'then-now', label: 'Then & Now', icon: SlidersHorizontal },
      { id: 'audio', label: 'Audio Stories', icon: AudioLines },
      { id: 'translations', label: 'Translations', icon: Globe },
    ],
  },
  {
    id: 'system',
    label: 'System',
    icon: Settings,
    items: [
      { id: 'activity-logs', label: 'Activity Logs', icon: Activity },
      { id: 'settings', label: 'Settings', icon: Settings },
      { id: 'profile', label: 'Profile', icon: User },
    ],
  },
];

const ADMIN_SECTIONS = [
  ...ADMIN_PINNED_ITEMS,
  ...ADMIN_SIDEBAR_GROUPS.flatMap((g) => g.items),
];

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

/**
 * Dedicated Administrator Dashboard with modern animated UI,
 * sticky sidebar layout, and all 21 management sections.
 */
export function AdminDashboardPage() {
  const { user, isAdmin, logout } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const prefersReducedMotion = useReducedMotion();
  const requestedSection = searchParams.get('section');
  const initialSection = ADMIN_SECTIONS.some((s) => s.id === requestedSection)
    ? requestedSection
    : 'overview';
  const [activeSection, setActiveSection] = useState(initialSection);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopSidebarVisible, setDesktopSidebarVisible] = useState(true);
  const [logs, setLogs] = useState(() => getActivityLogs());
  const [pendingNotifCount, setPendingNotifCount] = useState(0);
  const [liveContributionsCount, setLiveContributionsCount] = useState(
    () => getStoredContributions().length
  );
  const [liveFeedbackCount, setLiveFeedbackCount] = useState(
    () => getPrivateFeedbackList().length
  );
  const [openGroupId, setOpenGroupId] = useState(() => {
    const parentGroup = ADMIN_SIDEBAR_GROUPS.find((g) =>
      g.items.some((item) => item.id === initialSection)
    );
    return parentGroup ? parentGroup.id : 'users';
  });
  const hoverLift = prefersReducedMotion ? undefined : { y: -5, scale: 1.01 };

  const selectSection = (sectionId) => {
    const nextSection = ADMIN_SECTIONS.some((s) => s.id === sectionId) ? sectionId : 'overview';
    setActiveSection(nextSection);
    setSidebarOpen(false);
    setSearchParams(nextSection === 'overview' ? {} : { section: nextSection });
    const parentGroup = ADMIN_SIDEBAR_GROUPS.find((g) =>
      g.items.some((item) => item.id === nextSection)
    );
    if (parentGroup) {
      setOpenGroupId(parentGroup.id);
    }
  };

  const toggleGroup = (groupId) => {
    setOpenGroupId((prev) => (prev === groupId ? null : groupId));
  };

  useEffect(() => {
    const nextSection = ADMIN_SECTIONS.some((s) => s.id === requestedSection)
      ? requestedSection
      : 'overview';
    setActiveSection(nextSection);
    const parentGroup = ADMIN_SIDEBAR_GROUPS.find((g) =>
      g.items.some((item) => item.id === nextSection)
    );
    if (parentGroup) {
      setOpenGroupId(parentGroup.id);
    }
  }, [requestedSection]);

  useEffect(() => {
    if (!isAdmin) return;
    let cleared = [];
    try {
      const raw = window.localStorage.getItem('zha_admin_notif_cleared_v1');
      cleared = raw ? JSON.parse(raw) : [];
    } catch {
      cleared = [];
    }

    if (!USE_BACKEND_API) {
      const pendingContribs = getStoredContributions().filter(
        (c) =>
          c.status !== 'Approved' &&
          c.status !== 'Rejected' &&
          !cleared.includes(`contrib-${c.id}-${c.status}`)
      ).length;
      const openFb = getPrivateFeedbackList().filter(
        (f) => f.status !== 'Resolved' && !cleared.includes(`feedback-${f.id}-${f.status}`)
      ).length;
      setPendingNotifCount(pendingContribs + openFb);
      return;
    }

    apiClient
      .get('/admin/activity-logs')
      .then((res) => {
        if (Array.isArray(res.data)) setLogs(res.data);
      })
      .catch(() => {});

    Promise.allSettled([
      apiClient.get('/admin/users'),
      apiClient.get('/admin/contributions'),
      apiClient.get('/admin/feedback'),
    ]).then(([uRes, cRes, fRes]) => {
      const pendingUsers =
        uRes.status === 'fulfilled' && Array.isArray(uRes.value.data)
          ? uRes.value.data.filter(
              (u) =>
                u.status === 'Pending Approval' &&
                !cleared.includes(`user-${u.id}-${u.status}`)
            ).length
          : 0;
      const contribsList =
        cRes.status === 'fulfilled' && Array.isArray(cRes.value.data) ? cRes.value.data : null;
      const feedbackList =
        fRes.status === 'fulfilled' && Array.isArray(fRes.value.data) ? fRes.value.data : null;

      if (contribsList) setLiveContributionsCount(contribsList.length);
      if (feedbackList) setLiveFeedbackCount(feedbackList.length);

      const pendingContribs = contribsList
        ? contribsList.filter(
            (c) =>
              c.status !== 'Approved' &&
              c.status !== 'Rejected' &&
              !cleared.includes(`contrib-${c.id}-${c.status}`)
          ).length
        : 0;
      const openFb = feedbackList
        ? feedbackList.filter(
            (f) =>
              f.status !== 'Resolved' &&
              !cleared.includes(`feedback-${f.id}-${f.status}`)
          ).length
        : 0;
      setPendingNotifCount(pendingUsers + pendingContribs + openFb);
    });
  }, [isAdmin, activeSection]);

  const handleLog = (action, details) => {
    const next = logAdminAction(user?.email, action, details);
    setLogs(next);
  };

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory p-6">
        <div className="max-w-md w-full">
          <EmptyState
            icon={Shield}
            title="Administrator Sign-In Required"
            description="Sign in through the Administrator Login page to access content verification, feedback management, and user controls."
            actionLabel="Sign In"
            actionTo="/login"
          />
        </div>
      </div>
    );
  }

  const contributionsCount = liveContributionsCount;
  const feedbackCount = liveFeedbackCount;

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

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-3">
          {/* Top Pinned Quick Links */}
          <ul className="space-y-1">
            {ADMIN_PINNED_ITEMS.map((sec) => {
              const Icon = sec.icon;
              const isActive = activeSection === sec.id;
              return (
                <li key={sec.id}>
                  <button
                    type="button"
                    onClick={() => selectSection(sec.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-soft-white text-charcoal font-semibold shadow-sm'
                        : 'text-ivory/85 hover:bg-charcoal-soft hover:text-ivory hover:translate-x-0.5'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{sec.label}</span>
                    </span>
                    {sec.id === 'notifications' && pendingNotifCount > 0 && (
                      <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-terracotta px-1.5 text-[10px] font-bold text-soft-white">
                        {pendingNotifCount}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-sandstone/15 pt-3 space-y-2">
            {ADMIN_SIDEBAR_GROUPS.map((group) => {
              const GroupIcon = group.icon;
              const isOpen = openGroupId === group.id;
              const hasActiveChild = group.items.some((i) => i.id === activeSection);
              return (
                <div
                  key={group.id}
                  className={`rounded-2xl transition-colors ${
                    isOpen || hasActiveChild ? 'bg-charcoal-soft/55 ring-1 ring-sandstone/20' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-xs font-semibold text-ivory/95 hover:bg-charcoal-soft/70 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <GroupIcon className="h-4 w-4 text-sandstone" aria-hidden="true" />
                      <span>{group.label}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="rounded-full bg-soft-white/10 px-2 py-0.5 text-[10px] font-medium text-sandstone">
                        {group.items.length}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-sandstone/85 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.ul
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: EASE }}
                        className="overflow-hidden space-y-0.5 px-2 pb-2"
                      >
                        {group.items.map((sec) => {
                          const Icon = sec.icon;
                          const isActive = activeSection === sec.id;
                          return (
                            <li key={sec.id}>
                              <button
                                type="button"
                                onClick={() => selectSection(sec.id)}
                                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium transition-all cursor-pointer ${
                                  isActive
                                    ? 'bg-soft-white text-charcoal font-semibold shadow-sm'
                                    : 'text-ivory/80 hover:bg-soft-white/10 hover:text-ivory hover:translate-x-0.5'
                                }`}
                              >
                                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span className="truncate">{sec.label}</span>
                              </button>
                            </li>
                          );
                        })}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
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
              aria-label="Toggle admin menu"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-warm bg-ivory text-charcoal transition-colors hover:border-heritage hover:text-heritage cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="truncate font-editorial text-lg font-medium text-charcoal sm:text-xl">
              {ADMIN_SECTIONS.find((s) => s.id === activeSection)?.label}
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => selectSection('notifications')}
              aria-label="Open admin notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-ivory text-charcoal transition-colors hover:border-heritage hover:text-heritage cursor-pointer"
            >
              <Bell className="h-4.5 w-4.5" aria-hidden="true" />
              {pendingNotifCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-terracotta px-1 text-[10px] font-bold text-soft-white ring-2 ring-soft-white">
                  {pendingNotifCount}
                </span>
              )}
            </button>
            <UserAccountMenu
              compact
              onSelectProfile={() => selectSection('profile')}
            />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
          {activeSection === 'overview' && (
            <div className="space-y-6">
              {/* Modern Editorial Hero Banner */}
              <div className="relative overflow-hidden rounded-[28px] bg-ocean-gallery p-7 text-ivory shadow-[0_22px_50px_-24px_rgba(14,56,58,0.55)] sm:p-9">
                <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
                  <div className="max-w-xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-sandstone ring-1 ring-sandstone/30">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Administration Studio - {user.role}</span>
                    </span>
                    <h2 className="mt-3 font-editorial text-3xl font-medium text-ivory sm:text-4xl">
                      Welcome, {user.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/80">
                      Verify historical records, approve contributor submissions, review visitor
                      feedback, and manage Unguja and Pemba heritage archives.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button
                      variant="light"
                      size="sm"
                      onClick={() => selectSection('contributions')}
                    >
                      Review Contributions ({contributionsCount})
                    </Button>
                    <Button
                      variant="outline-light"
                      size="sm"
                      onClick={() => selectSection('user-management')}
                    >
                      Manage Users
                    </Button>
                  </div>
                </div>
              </div>

              {/* Animated KPI Stat Cards */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    label: 'Historical Sites',
                    value: HISTORICAL_SITES.length,
                    icon: Landmark,
                    accent: 'bg-surface-tinted text-heritage',
                    target: 'sites',
                  },
                  {
                    label: 'Official Regions',
                    value: ALL_REGIONS.length,
                    icon: MapPin,
                    accent: 'bg-gold/15 text-charcoal',
                    target: 'regions',
                  },
                  {
                    label: 'Contributions',
                    value: contributionsCount,
                    icon: FileCheck2,
                    accent: 'bg-emerald-50 text-emerald-700',
                    target: 'contributions',
                  },
                  {
                    label: 'Visitor Feedback',
                    value: feedbackCount,
                    icon: MessageSquare,
                    accent: 'bg-terracotta/12 text-terracotta',
                    target: 'feedback',
                  },
                ].map((stat, idx) => {
                  const StatIcon = stat.icon;
                  return (
                    <motion.button
                      key={stat.label}
                      type="button"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.34, delay: idx * 0.05, ease: EASE }}
                      whileHover={hoverLift}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                      onClick={() => selectSection(stat.target)}
                      className="group flex items-center justify-between rounded-[24px] bg-soft-white p-6 text-left shadow-[0_14px_34px_-22px_rgba(14,56,58,0.16)] ring-1 ring-border-warm transition-all hover:shadow-[0_22px_46px_-20px_rgba(14,56,58,0.28)] hover:ring-gold/55 cursor-pointer"
                    >
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-olive">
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

              {/* Interactive Quick Actions Grid */}
              <div className="space-y-3">
                <h3 className="font-editorial text-xl font-medium text-charcoal">Quick Actions</h3>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    {
                      title: 'Review Contributions',
                      desc: 'Approve, request changes, or reject community submissions.',
                      icon: FileCheck2,
                      badge: `${contributionsCount} total`,
                      target: 'contributions',
                      iconStyle: 'bg-charcoal text-soft-white',
                    },
                    {
                      title: 'Visitor Feedback',
                      desc: 'Read private messages, respond, and resolve site reports.',
                      icon: MessageSquare,
                      badge: `${feedbackCount} items`,
                      target: 'feedback',
                      iconStyle: 'bg-surface-tinted text-heritage',
                    },
                    {
                      title: 'Users & Permissions',
                      desc: 'Approve contributors, set edit windows, or add admins.',
                      icon: Users,
                      badge: 'Access',
                      target: 'user-management',
                      iconStyle: 'bg-gold/15 text-charcoal',
                    },
                    {
                      title: 'Activity Logs',
                      desc: 'View, add, sort, and manage platform audit activity.',
                      icon: Activity,
                      badge: `${logs.length} logs`,
                      target: 'activity-logs',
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
                        transition={{ duration: 0.35, delay: 0.1 + idx * 0.05, ease: EASE }}
                        whileHover={hoverLift}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                        onClick={() => selectSection(card.target)}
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

              {/* Content Inventory Cards */}
              <div className="rounded-[26px] bg-soft-white p-6 shadow-[0_14px_34px_-22px_rgba(14,56,58,0.14)] ring-1 ring-border-warm">
                <h3 className="font-editorial text-xl font-medium text-charcoal">
                  Content Inventory
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {[
                    { label: 'Personalities', count: PERSONALITIES.length, target: 'personalities', icon: Users },
                    { label: 'Historical Events', count: HISTORICAL_EVENTS.length, target: 'events', icon: Calendar },
                    { label: 'Timeline Entries', count: TIMELINE_ENTRIES.length, target: 'timeline', icon: History },
                    { label: 'Digital Archives', count: ARCHIVE_ITEMS.length, target: 'archives', icon: Archive },
                    { label: 'Then & Now Pairs', count: THEN_AND_NOW_COMPARISONS.length, target: 'then-now', icon: SlidersHorizontal },
                    { label: 'Audio Stories', count: AUDIO_STORIES.length, target: 'audio', icon: AudioLines },
                    { label: 'Languages', count: SUPPORTED_LANGUAGES.length, target: 'translations', icon: Globe },
                    { label: 'Timeline Periods', count: TIMELINE_PERIODS.length, target: 'timeline', icon: BookOpen },
                  ].map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <motion.button
                        key={item.label}
                        type="button"
                        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                        onClick={() => selectSection(item.target)}
                        className="flex items-center justify-between rounded-2xl bg-ivory px-4 py-3.5 text-left transition-colors hover:bg-surface-tinted cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-ink-muted">
                            {item.label}
                          </p>
                          <p className="mt-0.5 font-editorial text-2xl font-medium text-charcoal">
                            {item.count}
                          </p>
                        </div>
                        <ItemIcon className="h-4.5 w-4.5 shrink-0 text-heritage opacity-80" />
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <AdminNotificationsPanel
              onNavigate={(section) => selectSection(section)}
              onLog={handleLog}
              onCountChange={setPendingNotifCount}
            />
          )}
          {activeSection === 'feedback' && <AdminFeedbackPanel onLog={handleLog} />}
          {activeSection === 'contributions' && <AdminContributionsPanel onLog={handleLog} />}
          {(activeSection === 'user-management' || activeSection === 'users-permissions') && (
            <AdminUsersPanel onLog={handleLog} />
          )}

          {activeSection === 'activity-logs' && (
            <AdminActivityLogsPanel logs={logs} setLogs={setLogs} />
          )}

          {activeSection === 'sites' && <AdminSitesPanel onLog={handleLog} />}
          {activeSection === 'personalities' && (
            <AdminCollectionsPanel kind="personalities" onLog={handleLog} />
          )}
          {activeSection === 'events' && (
            <AdminCollectionsPanel kind="events" onLog={handleLog} />
          )}
          {activeSection === 'archives' && (
            <AdminCollectionsPanel kind="archives" onLog={handleLog} />
          )}
          {activeSection === 'reports' && <AdminReportsPanel />}

          {activeSection === 'regions' && (
            <div className="space-y-5">
              <h2 className="font-editorial text-2xl font-medium text-charcoal">
                Official Five Regions of Zanzibar
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {ALL_REGIONS.map((reg, idx) => (
                  <motion.div
                    key={reg.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05, ease: EASE }}
                    whileHover={hoverLift}
                    className="rounded-[24px] bg-soft-white p-6 shadow-[0_12px_30px_-22px_rgba(14,56,58,0.16)] ring-1 ring-border-warm transition-shadow hover:shadow-[0_20px_42px_-20px_rgba(14,56,58,0.25)] hover:ring-gold/55"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                        {reg.islandName}
                      </span>
                      <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
                    </div>
                    <h3 className="mt-2 font-editorial text-xl font-medium text-charcoal">
                      {reg.name}
                    </h3>
                    <p className="mt-2 text-xs text-olive">
                      Published Sites:{' '}
                      <strong className="text-heritage">
                        {HISTORICAL_SITES.filter((s) => s.regionId === reg.id).length}
                      </strong>
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'translations' && (
            <div className="space-y-5">
              <h2 className="font-editorial text-2xl font-medium text-charcoal">
                Multilingual Publication Status
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {SUPPORTED_LANGUAGES.map((lang, idx) => (
                  <motion.div
                    key={lang.code}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05, ease: EASE }}
                    whileHover={hoverLift}
                    className="rounded-[24px] bg-soft-white p-6 shadow-[0_12px_30px_-22px_rgba(14,56,58,0.16)] ring-1 ring-border-warm transition-shadow hover:shadow-[0_20px_42px_-20px_rgba(14,56,58,0.25)] hover:ring-gold/55"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-surface-tinted px-2.5 py-0.5 text-[11px] font-semibold uppercase text-heritage">
                        {lang.code} - {lang.dir.toUpperCase()}
                      </span>
                      <Globe className="h-4 w-4 text-gold" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-editorial text-xl font-medium text-charcoal">
                      {lang.label} ({lang.nativeLabel})
                    </h3>
                    <p className="mt-2 text-xs text-heritage">
                      {lang.code === 'en'
                        ? 'Published (Primary)'
                        : 'Interface Ready - Full Historical Records Under Review'}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'profile' && (
            <div className="space-y-6">
              <div className="overflow-hidden rounded-[28px] bg-soft-white shadow-[0_18px_44px_-24px_rgba(14,56,58,0.18)] ring-1 ring-border-warm">
                <div className="h-32 bg-ocean-gallery px-6 sm:h-36 sm:px-8" />
                <div className="px-6 pb-7 sm:px-8">
                  <div className="-mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div className="flex items-end gap-4">
                      <span className="flex h-24 w-24 items-center justify-center rounded-[24px] bg-charcoal font-editorial text-4xl font-medium text-sandstone shadow-lg ring-4 ring-soft-white">
                        {(user.name || 'A').trim().charAt(0).toUpperCase()}
                      </span>
                      <div className="pb-1">
                        <span className="inline-flex items-center gap-1 rounded-full bg-surface-tinted px-2.5 py-0.5 text-[11px] font-semibold text-heritage ring-1 ring-border-strong">
                          <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          <span>{user.role}</span>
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
                        icon={Activity}
                        iconPosition="left"
                        onClick={() => selectSection('activity-logs')}
                      >
                        Activity Logs
                      </Button>
                      <Button
                        size="sm"
                        icon={Users}
                        iconPosition="left"
                        onClick={() => selectSection('user-management')}
                      >
                        Manage Users
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl bg-soft-white p-5 ring-1 ring-border-warm">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-olive">
                    <User className="h-3.5 w-3.5 text-heritage" />
                    <span>Full Name</span>
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-charcoal">{user.name}</p>
                </div>
                <div className="rounded-2xl bg-soft-white p-5 ring-1 ring-border-warm">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-olive">
                    <Mail className="h-3.5 w-3.5 text-heritage" />
                    <span>Email Address</span>
                  </p>
                  <p className="mt-1.5 truncate text-sm font-semibold text-charcoal">
                    {user.email}
                  </p>
                </div>
                <div className="rounded-2xl bg-soft-white p-5 ring-1 ring-border-warm">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-olive">
                    <Award className="h-3.5 w-3.5 text-gold" />
                    <span>Role</span>
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-heritage">{user.role}</p>
                </div>
                <div className="rounded-2xl bg-soft-white p-5 ring-1 ring-border-warm">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-olive">
                    <Calendar className="h-3.5 w-3.5 text-gold" />
                    <span>Last Signed In</span>
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-charcoal">
                    {formatFullDayDateTime(user.signedInAt)}
                  </p>
                </div>
              </div>

              <ProfileEditForm />
            </div>
          )}

          {[
            'claims',
            'sources',
            'timeline',
            'photographs',
            'then-now',
            'audio',
            'settings',
          ].includes(activeSection) && (
            <AdminMediaAndTimelinePanel section={activeSection} onLog={handleLog} />
          )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
