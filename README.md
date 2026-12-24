# Zanzibar Historical Atlas

**Discover the Past. Preserve Our History.**

Multilingual digital historical and cultural heritage platform covering **Unguja** and **Pemba**, Zanzibar, Tanzania.

## Tech Stack
- **Frontend**: React 19, Vite 6, Tailwind CSS 4, Framer Motion, React Router 7, Lucide React, Axios
- **Backend**: Java 21, Spring Boot 3.4, Spring Data JPA, BCrypt (`spring-security-crypto`), PostgreSQL 16

## Official Five Regions
- **Unguja**: Kaskazini Unguja, Kusini Unguja, Mjini Magharibi
- **Pemba**: Kaskazini Pemba, Kusini Pemba

## Languages Supported (6)
English, Kiswahili, French, Arabic (RTL), Urdu (RTL), Turkish

## Quick Start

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

### 3. Run Both Frontend & Backend Together
```bash
./start-dev.sh
```
Or run separately:
- Backend: `cd backend && DB_USERNAME=postgres DB_PASSWORD='your_db_password' mvn spring-boot:run`
- Frontend: `cd frontend && npm run dev`

## URLs
- Public Website: http://127.0.0.1:5173/
- Contributor Login: http://127.0.0.1:5173/login
- Admin Login: http://127.0.0.1:5173/admin/login
- Backend Health: http://localhost:8080/api/v1/health
- Regions API: http://localhost:8080/api/v1/geography/regions
