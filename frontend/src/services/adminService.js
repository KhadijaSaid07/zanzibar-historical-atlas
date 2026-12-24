/**
 * Frontend development service for Admin Activity Logs and User/Admin Management.
 * Prepared for Spring Boot REST integration in Module 17.
 */

const LOGS_KEY = 'zha_admin_activity_logs_v1';
const USERS_KEY = 'zha_admin_users_v1';

const DEFAULT_USERS = [
  {
    id: 'usr-admin-1',
    name: 'Lead Heritage Administrator',
    email: 'admin@zanzibar-atlas.local',
    role: 'ADMIN',
    status: 'Active',
    createdAt: '2026-12-20T09:00:00.000Z',
  },
  {
    id: 'usr-contrib-1',
    name: 'Community Historian (Demo)',
    email: 'contributor@zanzibar-atlas.local',
    role: 'CONTRIBUTOR',
    status: 'Active',
    createdAt: '2026-12-21T11:30:00.000Z',
  },
];

export function getActivityLogs() {
  try {
    const raw = window.localStorage.getItem(LOGS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function logAdminAction(actorEmail, action, details) {
  const existing = getActivityLogs();
  const entry = {
    id: `log-${Date.now()}`,
    actor: actorEmail || 'Administrator',
    action,
    details,
    timestamp: new Date().toISOString(),
  };
  const next = [entry, ...existing].slice(0, 100);
  try {
    window.localStorage.setItem(LOGS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function deleteActivityLog(id) {
  const next = getActivityLogs().filter((item) => item.id !== id);
  try {
    window.localStorage.setItem(LOGS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function getManagedUsers() {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_USERS;
  } catch {
    return DEFAULT_USERS;
  }
}

export function addManagedUser({ name, email, role = 'ADMIN' }) {
  const list = getManagedUsers();
  const newUser = {
    id: `usr-${Date.now()}`,
    name: name.trim(),
    email: email.trim(),
    role,
    status: 'Active',
    createdAt: new Date().toISOString(),
  };
  const next = [newUser, ...list];
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return { user: newUser, list: next };
}
