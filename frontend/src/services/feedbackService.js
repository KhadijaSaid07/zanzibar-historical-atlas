import { USE_BACKEND_API } from './api/apiClient';
import { feedbackApi } from './api';

const STORAGE_KEY = 'zha_visitor_feedback_private_v1';

export const FEEDBACK_CATEGORIES = [
  'General Feedback',
  'Suggestion',
  'Report Incorrect Historical Information',
  'Missing Historical Site',
  'Website Problem',
  'Other',
];

export const FEEDBACK_STATUSES = ['New', 'Under Review', 'Responded', 'Resolved'];

export function getPrivateFeedbackList() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function fetchAdminFeedbackList() {
  if (USE_BACKEND_API) {
    try {
      return await feedbackApi.listAdmin();
    } catch {
      // Fallback to local storage if backend is offline
    }
  }
  return getPrivateFeedbackList();
}

export async function submitVisitorFeedback(payload) {
  if (USE_BACKEND_API) {
    try {
      const saved = await feedbackApi.submit(payload);
      return {
        ...payload,
        id: saved.id,
        status: saved.status || 'New',
        submittedAt: saved.submittedAt || new Date().toISOString(),
        storedInBackend: true,
      };
    } catch {
      // Fallback to local storage if backend is offline
    }
  }

  const list = getPrivateFeedbackList();
  const entry = {
    id: `fb-${Date.now()}`,
    category: payload.category,
    name: payload.name || '',
    email: payload.email,
    message: payload.message,
    attachmentName: payload.attachmentName || '',
    status: 'New',
    internalNotes: '',
    adminResponse: '',
    submittedAt: new Date().toISOString(),
    storedInBackend: false,
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...list]));
  } catch {
    // Ignore storage quota errors
  }
  return entry;
}

export async function updateFeedbackRecord(id, updates) {
  if (USE_BACKEND_API && typeof id === 'number') {
    try {
      await feedbackApi.updateAdmin(id, updates);
      return await feedbackApi.listAdmin();
    } catch {
      // Fallback below
    }
  }

  const list = getPrivateFeedbackList();
  const next = list.map((item) => (item.id === id ? { ...item, ...updates } : item));
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export async function deleteFeedbackRecord(id) {
  if (USE_BACKEND_API && typeof id === 'number') {
    try {
      await feedbackApi.deleteAdmin(id);
      return await feedbackApi.listAdmin();
    } catch {
      // Fallback below
    }
  }

  const list = getPrivateFeedbackList().filter((item) => item.id !== id);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
  return list;
}
