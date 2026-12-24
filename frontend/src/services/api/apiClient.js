import axios from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

export const USE_BACKEND_API = import.meta.env.VITE_USE_BACKEND_API === 'true';

/**
 * Shared Axios HTTP client prepared for Spring Boot + PostgreSQL backend.
 * Reads auth token from session storage when present; never stores secrets in code.
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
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
    const message =
      error.response?.data?.message ||
      error.message ||
      'Unable to reach the server. Please try again.';
    return Promise.reject(new Error(message));
  }
);
