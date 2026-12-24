import { apiClient } from './apiClient';

export const sitesApi = {
  list: (params) => apiClient.get('/historical-sites', { params }).then((r) => r.data),
  getBySlug: (slug) => apiClient.get(`/historical-sites/${slug}`).then((r) => r.data),
  create: (payload) => apiClient.post('/admin/historical-sites', payload).then((r) => r.data),
  update: (id, payload) =>
    apiClient.put(`/admin/historical-sites/${id}`, payload).then((r) => r.data),
  publish: (id) => apiClient.patch(`/admin/historical-sites/${id}/publish`).then((r) => r.data),
};

export const regionsApi = {
  listIslands: () => apiClient.get('/geography/islands').then((r) => r.data),
  listRegions: (islandId) =>
    apiClient.get('/geography/regions', { params: { islandId } }).then((r) => r.data),
};

export const personalitiesApi = {
  list: (params) => apiClient.get('/personalities', { params }).then((r) => r.data),
  getBySlug: (slug) => apiClient.get(`/personalities/${slug}`).then((r) => r.data),
};

export const eventsApi = {
  list: (params) => apiClient.get('/events', { params }).then((r) => r.data),
  getBySlug: (slug) => apiClient.get(`/events/${slug}`).then((r) => r.data),
};

export const timelineApi = {
  listPeriods: () => apiClient.get('/timeline/periods').then((r) => r.data),
  listEntries: (params) => apiClient.get('/timeline/entries', { params }).then((r) => r.data),
};

export const archivesApi = {
  list: (params) => apiClient.get('/archives', { params }).then((r) => r.data),
  getById: (id) => apiClient.get(`/archives/${id}`).then((r) => r.data),
};

export const feedbackApi = {
  submit: (payload) => apiClient.post('/feedback', payload).then((r) => r.data),
  listAdmin: (params) => apiClient.get('/admin/feedback', { params }).then((r) => r.data),
  updateAdmin: (id, payload) =>
    apiClient.patch(`/admin/feedback/${id}`, payload).then((r) => r.data),
  deleteAdmin: (id) => apiClient.delete(`/admin/feedback/${id}`).then((r) => r.data),
};

export const contributionsApi = {
  submit: (payload) => apiClient.post('/contributions', payload).then((r) => r.data),
  listMine: (email) =>
    apiClient.get('/contributions/mine', { params: { email } }).then((r) => r.data),
  updateMine: (id, payload) => apiClient.put(`/contributions/${id}`, payload).then((r) => r.data),
  deleteMine: (id, email) =>
    apiClient.delete(`/contributions/${id}`, { params: { email } }).then((r) => r.data),
  listAdmin: (params) => apiClient.get('/admin/contributions', { params }).then((r) => r.data),
  reviewAdmin: (id, payload) =>
    apiClient.patch(`/admin/contributions/${id}/review`, payload).then((r) => r.data),
  deleteAdmin: (id) => apiClient.delete(`/admin/contributions/${id}`).then((r) => r.data),
};

export const translationsApi = {
  listStatuses: () => apiClient.get('/translations/statuses').then((r) => r.data),
  getBundle: (langCode) => apiClient.get(`/translations/${langCode}`).then((r) => r.data),
};
