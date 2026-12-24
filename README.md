# Zanzibar Historical Atlas

**Discover the Past. Preserve Our History.**

Multilingual digital historical and cultural heritage platform covering **Unguja** and **Pemba**, Zanzibar, Tanzania.

## Tech Stack
- **Frontend**: React 19, Vite 6, Tailwind CSS 4, Framer Motion, React Router 7, Lucide React, Axios, Offline PWA Service Worker
- **Backend**: Java 21, Spring Boot 3.4, Spring Data JPA, BCrypt (`spring-security-crypto`), PostgreSQL 16

## Official Five Regions
- **Unguja**: Kaskazini Unguja, Kusini Unguja, Mjini Magharibi
- **Pemba**: Kaskazini Pemba, Kusini Pemba

## Languages Supported (6)
English, Kiswahili, French, Arabic (RTL), Urdu (RTL), Turkish

## Key Features
- Single unified Sign In (`/login`) that routes Admins/Superusers and Contributors to their own dedicated sidebar dashboards.
- Per-tab session isolation (`sessionStorage`) so different accounts can stay signed in across separate browser tabs.
- Contributor Studio with image/document attachments, live submission preview, personal history, and read/approved/rejected notifications.
- Grouped collapsible Admin Dashboard with contributor approval, edit-window permissions (Always Ask, 1 Day, 1 Week, Everyday), visitor feedback management, activity logs, and admin notifications.
- Offline-ready PWA support via `manifest.webmanifest` and `sw.js`.

---

## Local Development Quick Start

### 1. Create PostgreSQL Database (first time only)
```bash
sudo systemctl start postgresql
sudo -u postgres psql -c "CREATE DATABASE zanzibar_atlas;"
```

### 2. Create Your Superuser Account
```bash
cd backend
DB_USERNAME=postgres DB_PASSWORD='your_db_password' ./create-superuser.sh "Your Name" "admin@example.com" 'YourStrongPassword'
```

### 3. Run Frontend and Backend
```bash
./start-dev.sh
```
Or run separately:
- Backend: `cd backend && DB_USERNAME=postgres DB_PASSWORD='your_db_password' mvn spring-boot:run`
- Frontend: `cd frontend && npm run dev`

### Local URLs
- Public Website: `http://127.0.0.1:5173/`
- Sign In (All Roles): `http://127.0.0.1:5173/login`
- Backend Health: `http://localhost:8080/api/v1/health`
- Regions API: `http://localhost:8080/api/v1/geography/regions`

---

## Production Hosting Guide (Neon + Render + Vercel)

Follow these 4 steps in order.

### Step 1: Create PostgreSQL Database on Neon
1. Go to [https://neon.tech](https://neon.tech) and sign in.
2. Click **New Project**:
   - **Project name**: `zanzibar-historical-atlas`
   - **PostgreSQL version**: `16`
   - **Region**: choose the closest region to your users (for example, Europe / Frankfurt).
3. Open **Connection Details** and copy:
   - **Host** (e.g. `ep-xxxx-pooler.eu-central-1.aws.neon.tech`)
   - **Database name** (usually `neondb`)
   - **Role / Username** (e.g. `neondb_owner`)
   - **Password**
4. Build your Spring Boot JDBC URL (keep `sslmode=require`):
   ```text
   jdbc:postgresql://<NEON_HOST>/<NEON_DB>?sslmode=require
   ```
   Hibernate (`ddl-auto: update`) automatically creates all tables and seeds the 5 official Zanzibar regions on first startup.

---

### Step 2: Deploy Spring Boot Backend on Render
1. Push your project repository to GitHub.
2. Go to [https://render.com](https://render.com) and click **New + -> Web Service**.
3. Connect your GitHub repository and configure:
   - **Name**: `zanzibar-atlas-api`
   - **Root Directory**: `backend`
   - **Runtime**: `Docker` (uses `backend/Dockerfile` with Java 21)
   - **Instance Type**: Free or Starter
4. Add these **Environment Variables** in Render:
   | Key | Value |
   | --- | --- |
   | `DB_URL` | `jdbc:postgresql://<NEON_HOST>/<NEON_DB>?sslmode=require` |
   | `DB_USERNAME` | `<NEON_USERNAME>` |
   | `DB_PASSWORD` | `<NEON_PASSWORD>` |
   | `CORS_ALLOWED_ORIGINS` | `http://localhost:5173` (you will add your Vercel URL in Step 4) |
   | `ATLAS_ADMIN_NAME` | Your Superuser Name (optional, seeds superuser on first boot) |
   | `ATLAS_ADMIN_EMAIL` | Your Superuser Email |
   | `ATLAS_ADMIN_PASSWORD` | Your Strong Superuser Password |
5. Click **Create Web Service** and wait for the build to go live.
6. Test your live backend URL in the browser:
   ```text
   https://<your-render-service>.onrender.com/api/v1/health
   ```
   You should see `{"status":"UP", ...}`.

> Tip: After your first Superuser account is created in Neon, you can remove `ATLAS_ADMIN_PASSWORD` from Render environment variables if you prefer.

---

### Step 3: Deploy React Frontend on Vercel
1. Go to [https://vercel.com](https://vercel.com) and click **Add New... -> Project**.
2. Import your GitHub repository and configure:
   - **Root Directory**: `frontend`
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   (`frontend/vercel.json` is already included so React Router links never 404 on refresh.)
3. Add these **Environment Variables** in Vercel:
   | Key | Value |
   | --- | --- |
   | `VITE_API_BASE_URL` | `https://<your-render-service>.onrender.com/api/v1` |
   | `VITE_USE_BACKEND_API` | `true` |
4. Click **Deploy** and copy your live Vercel URL (e.g. `https://zanzibar-historical-atlas.vercel.app`).

---

### Step 4: Connect CORS Between Vercel and Render
1. Go back to your **Render** Web Service -> **Environment**.
2. Update `CORS_ALLOWED_ORIGINS` to your live Vercel domain (no trailing slash):
   ```text
   https://zanzibar-historical-atlas.vercel.app
   ```
   (If you also use a custom domain, separate them with a comma.)
3. Click **Save Changes** - Render will redeploy in a few seconds.
4. Open your live Vercel URL, go to `/login`, and sign in with your Superuser account to verify the full Neon + Render + Vercel connection.
