# Spring Boot & PostgreSQL API Integration Guide

This frontend is ready to connect to a Java Spring Boot + PostgreSQL backend using **Axios**.

## 1. Environment Variables
Copy `.env.example` to `.env`:

```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_USE_BACKEND_API=true
```

## 2. Separated API Services (`src/services/api/`)
- `apiClient.js`: Shared Axios instance with base URL, JSON headers, Bearer token interceptor, and normalized error handling.
- `authApi.js`: `/auth/login`, `/auth/admin/login`, `/auth/register`, `/auth/forgot-password`, `/auth/me`.
- `index.js`: Clean endpoint wrappers for:
  - `sitesApi` (`/historical-sites`, `/admin/historical-sites`)
  - `regionsApi` (`/geography/islands`, `/geography/regions`)
  - `personalitiesApi` (`/personalities`)
  - `eventsApi` (`/events`)
  - `timelineApi` (`/timeline/periods`, `/timeline/entries`)
  - `archivesApi` (`/archives`)
  - `feedbackApi` (`/feedback`, `/admin/feedback`)
  - `contributionsApi` (`/contributions`, `/admin/contributions`)
  - `translationsApi` (`/translations/statuses`, `/translations/{lang}`)

## 3. Security Notes
- Never commit secrets or database passwords into frontend files.
- Configure CORS in Spring Boot to allow `http://localhost:5173` during development.
- Enforce server-side validation and rate limiting on `/api/v1/feedback` and `/api/v1/contributions`.
