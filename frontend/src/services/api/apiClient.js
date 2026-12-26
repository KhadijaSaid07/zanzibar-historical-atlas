import axios from 'axios';

function normalizeApiBaseUrl(rawUrl) {
  const base = (rawUrl || 'http://localhost:8080/api/v1').trim().replace(/\/+$/, '');
  return base.endsWith('/api/v1') ? base : `${base}/api/v1`;
}

export const API_BASE_URL = normalizeApiBaseUrl(import.meta.env.VITE_API_BASE_URL);

// Enabled by default so deployed frontends always talk to the live backend API
// unless explicitly disabled with VITE_USE_BACKEND_API=false.
export const USE_BACKEND_API =
  import.meta.env.VITE_USE_BACKEND_API?.trim().toLowerCase() !== 'false';

/**
 * Shared Axios HTTP client prepared for Spring Boot + PostgreSQL backend.
 * Reads auth token from session storage when present; never stores secrets in code.
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 90000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  try {
    const token = window.sessionStorage.getItem('zha_access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // Ignore storage access errors
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const isTimeout =
      error.code === 'ECONNABORTED' ||
      String(error.message || '').toLowerCase().includes('timeout');
    const message = isTimeout
      ? 'Server is waking up. Please wait a few seconds and try again.'
      : error.response?.data?.message ||
        error.message ||
        'Unable to reach the server. Please try again.';
    return Promise.reject(new Error(message));
  }
);
