import { USE_BACKEND_API } from './api/apiClient';
import { contributionsApi } from './api';

const STORAGE_KEY = 'zha_community_contributions_v1';
const HISTORY_KEY = 'zha_contributor_history_v1';

export const CONTRIBUTION_TYPES = [
  'Missing Historical Site',
  'Correction to Existing Information',
  'Historical Photograph',
  'Document',
  'Historical Reference',
  'Additional Information',
  'Oral History Material',
];

export const CONTRIBUTION_STATUSES = [
  'Submitted',
  'Under Review',
  'Needs More Information',
  'Update Pending Approval',
  'Delete Pending Approval',
  'Approved',
  'Rejected',
];

export function hasActiveModifyPermission(user) {
  if (!user) return false;
  if (user.role === 'ADMIN' || user.role === 'SUPERUSER') return true;
  const perm = (user.editPermission || 'ALWAYS_APPROVE').toUpperCase();
  if (perm === 'EVERYDAY') return true;
  if ((perm === 'ONE_DAY' || perm === 'ONE_WEEK') && user.editPermissionExpiresAt) {
    return new Date(user.editPermissionExpiresAt).getTime() > Date.now();
  }
  return false;
}

export function formatPermissionLabel(user) {
  if (!user) return 'Always Ask Admin Approval';
  const perm = (user.editPermission || 'ALWAYS_APPROVE').toUpperCase();
  if (perm === 'EVERYDAY') return 'Allowed Everyday (Modify freely)';
  if (perm === 'ONE_DAY' || perm === 'ONE_WEEK') {
    const active = hasActiveModifyPermission(user);
    const label = perm === 'ONE_DAY' ? '1 Day Permission' : '1 Week Permission';
    if (active && user.editPermissionExpiresAt) {
      return `${label} (until ${new Date(user.editPermissionExpiresAt).toLocaleString()})`;
    }
    return `${label} (Expired - Approval required)`;
  }
  return 'Always Ask Admin Approval';
}

export function getStoredContributions() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalContributions(list) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
}

export function getContributorHistory(email) {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    const all = raw ? JSON.parse(raw) : [];
    if (!email) return all;
    return all.filter((entry) => entry.email?.toLowerCase() === email.toLowerCase());
  } catch {
    return [];
  }
}

export function addContributorHistory(email, action, title, note = '') {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    const all = raw ? JSON.parse(raw) : [];
    const entry = {
      id: `hist-${Date.now()}`,
      email: email || '',
      action,
      title,
      note,
      timestamp: new Date().toISOString(),
    };
    const next = [entry, ...all].slice(0, 200);
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    return next.filter((e) => !email || e.email?.toLowerCase() === email.toLowerCase());
  } catch {
    return [];
  }
}

export async function fetchAdminContributions() {
  if (USE_BACKEND_API) {
    try {
      return await contributionsApi.listAdmin();
    } catch {
      // Fallback to local storage if backend is offline
    }
  }
  return getStoredContributions();
}

export async function saveContribution(entry) {
  if (USE_BACKEND_API) {
    try {
      return await contributionsApi.submit(entry);
    } catch {
      // Fallback to local storage if backend is offline
    }
  }

  const existing = getStoredContributions();
  const record = {
    ...entry,
    id: `contrib-${Date.now()}`,
    status: 'Submitted',
    adminFeedback: '',
    submittedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  saveLocalContributions([record, ...existing]);
  return record;
}

export async function updateMyContribution(id, payload, directAllowed) {
  if (USE_BACKEND_API && typeof id === 'number') {
    try {
      return await contributionsApi.updateMine(id, payload);
    } catch {
      // Fallback locally if offline
    }
  }

  const existing = getStoredContributions();
  let updatedRecord = null;
  const next = existing.map((item) => {
    if (item.id !== id) return item;
    updatedRecord = {
      ...item,
      ...payload,
      status: directAllowed ? item.status : 'Update Pending Approval',
      updatedAt: new Date().toISOString(),
    };
    return updatedRecord;
  });
  saveLocalContributions(next);
  return updatedRecord;
}

export async function deleteMyContribution(id, email, directAllowed) {
  if (USE_BACKEND_API && typeof id === 'number') {
    try {
      return await contributionsApi.deleteMine(id, email);
    } catch {
      // Fallback locally if offline
    }
  }

  const existing = getStoredContributions();
  if (directAllowed) {
    saveLocalContributions(existing.filter((item) => item.id !== id));
    return { deleted: true, status: 'Deleted' };
  }

  let updatedItem = null;
  const next = existing.map((item) => {
    if (item.id !== id) return item;
    updatedItem = {
      ...item,
      status: 'Delete Pending Approval',
      updatedAt: new Date().toISOString(),
    };
    return updatedItem;
  });
  saveLocalContributions(next);
  return { deleted: false, status: 'Delete Pending Approval', item: updatedItem };
}

export async function updateContribution(id, updates) {
  if (USE_BACKEND_API && typeof id === 'number') {
    try {
      await contributionsApi.reviewAdmin(id, updates);
      return await contributionsApi.listAdmin();
    } catch {
      // Fallback below
    }
  }

  const existing = getStoredContributions();
  const next = existing.map((item) =>
    item.id === id ? { ...item, ...updates, updatedAt: new Date().toISOString() } : item
  );
  saveLocalContributions(next);
  return next;
}

export async function deleteAdminContribution(id) {
  if (USE_BACKEND_API && typeof id === 'number') {
    try {
      await contributionsApi.deleteAdmin(id);
      return await contributionsApi.listAdmin();
    } catch {
      // Fallback below
    }
  }
  const next = getStoredContributions().filter((item) => item.id !== id);
  saveLocalContributions(next);
  return next;
}
