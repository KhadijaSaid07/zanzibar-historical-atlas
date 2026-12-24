import { apiClient } from './apiClient';

export const authApi = {
  login: (credentials) => apiClient.post('/auth/login', credentials).then((r) => r.data),
  adminLogin: (credentials) => apiClient.post('/auth/admin/login', credentials).then((r) => r.data),
  register: (payload) => apiClient.post('/auth/register', payload).then((r) => r.data),
  forgotPassword: (email) => apiClient.post('/auth/forgot-password', { email }).then((r) => r.data),
  getCurrentUser: (email) =>
    apiClient.get('/auth/me', { params: { email } }).then((r) => r.data),
  updateProfile: (payload) => apiClient.patch('/auth/profile', payload).then((r) => r.data),
};
