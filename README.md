# ElderCare – Medication Management System

Full-stack **React + Vite + Tailwind CSS** frontend integrated with a **Java Spring Boot 4.1 + JWT + JSON File Storage** backend. No MySQL, PostgreSQL, or external database installation required.

---

## Architecture

```
Elder care/
├── src/                        # Existing React frontend (preserved design)
│   ├── context/                # AuthContext & AppContext synced with REST APIs
│   ├── pages/                  # Landing, Auth, Dashboard, Residents, Medications, Schedules, Alerts, Reports, Settings
│   ├── components/             # Sidebar, Navbar, Charts, Cards, Modals
│   └── services/               # apiClient, authService, residentService, medicationService, scheduleService, alertService, dashboardService, reportService, settingsService
├── public/assets/              # Preserved landing & dashboard photography
├── backend/                    # Spring Boot REST API
│   ├── pom.xml
│   ├── data/                   # Auto-created JSON persistent storage
│   │   ├── users.json          # BCrypt-hashed accounts
│   │   ├── residents.json
│   │   ├── medications.json
│   │   ├── schedules.json
│   │   ├── administrations.json
│   │   ├── alerts.json
│   │   └── settings.json
│   └── src/main/java/com/eldercare/
│       ├── config/             # SecurityConfig, DataInitializer
│       ├── controller/         # REST Controllers
│       ├── dto/                # Standardized ApiResponse wrapper
│       ├── exception/          # GlobalExceptionHandler, ApiException
│       ├── model/              # Domain models
│       ├── repository/         # Thread-safe JSON repositories
│       ├── scheduler/          # Automatic upcoming dose reminder checker
│       ├── security/           # JwtService, JwtAuthenticationFilter
│       ├── service/            # Business logic
│       └── util/               # JsonFileStore (atomic writes + backups), TimeUtils
└── README.md
```

---

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| **ADMIN** | `admin@eldercare.org` | `password123` |
| **CAREGIVER** | `meera@eldercare.org` | `caregiver123` |

*(Passwords are stored BCrypt-hashed in `backend/data/users.json` and never returned in API responses.)*

---

## Prerequisites
- **Java JDK 25+** (verified on JDK 27.0.1)
- **Apache Maven 3.9+** (cached wrapper available under `%USERPROFILE%\.m2\wrapper\dists\`)
- **Node.js 20+** (verified on Node v26.15.0)

---

## Running Locally

### 1. Start the Java Backend (`http://localhost:8080`)
```powershell
cd backend
mvn spring-boot:run
```
Or using the exact bundled paths on this machine:
```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-27.0.1.0.3"
$env:PATH = "$env:JAVA_HOME\bin;" + $env:PATH
cd backend
& "C:\Users\MD ZAIN\.m2\wrapper\dists\apache-maven-3.10.3\d66aee2d13b8f80518bd21ac0daccd459804803d5c5d2675c6e0e074099fd28b\bin\mvn.cmd" spring-boot:run
```

On first startup, the backend automatically creates and seeds all 7 JSON files inside `backend/data/`.

### 2. Start the React Frontend (`http://localhost:5173`)
```powershell
npm install
npm run dev
```
Or on PowerShell where script execution is restricted:
```powershell
$env:PATH = "C:\Users\MD ZAIN\AppData\Local\Programs\nodejs;" + $env:PATH
& "C:\Users\MD ZAIN\AppData\Local\Programs\nodejs\npm.cmd" run dev
```

Optional environment variable: create `.env` in project root to override the API base URL:
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

---

## Environment Configuration (Backend)

| Variable | Default | Purpose |
|----------|---------|---------|
| `ELDERCARE_JWT_SECRET` | *(dev fallback)* | HMAC-SHA256 signing key (min 32 bytes; override in production!) |
| `ELDERCARE_JWT_EXPIRATION_MS` | `86400000` | JWT validity (24h) |
| `ELDERCARE_CORS_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173` | Allowed frontend origins |

---

## REST API Endpoints

All responses follow:
```json
{ "success": true, "message": "...", "data": { ... } }
```

### Health & Authentication (Public)
- `GET  /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `POST /api/auth/logout`
- `GET  /api/auth/me` *(Protected)*

### Residents *(JWT Required)*
- `GET    /api/residents?q=&status=&sortBy=&sortDir=`
- `GET    /api/residents/search?q=&status=`
- `POST   /api/residents`
- `GET    /api/residents/{id}`
- `PUT    /api/residents/{id}`
- `DELETE /api/residents/{id}` *(preserves administered history)*
- `GET    /api/residents/{id}/medications`
- `GET    /api/residents/{id}/history`
- `POST   /api/residents/{id}/health-records`
- `POST   /api/residents/{id}/notes`

### Medications *(JWT Required)*
- `GET    /api/medications?q=&category=&stock=`
- `GET    /api/medications/low-stock`
- `GET    /api/medications/resident/{residentId}`
- `POST   /api/medications`
- `GET    /api/medications/{id}`
- `PUT    /api/medications/{id}`
- `PUT    /api/medications/{id}/stock`
- `DELETE /api/medications/{id}`

### Schedules & Administration *(JWT Required)*
- `GET    /api/schedules?residentId=&medicationId=&date=`
- `GET    /api/schedules/today` | `/upcoming` | `/daily` | `/weekly` | `/monthly`
- `POST   /api/schedules`
- `PUT    /api/schedules/{id}`
- `DELETE /api/schedules/{id}`
- `POST   /api/schedules/{id}/administer` *(prevents duplicate administration, updates stock, logs history & alerts)*
- `POST   /api/schedules/{id}/mark-missed`
- `POST   /api/schedules/{id}/mark-pending`
- `GET    /api/administrations?residentId=&medicationId=&date=&status=`

### Alerts, Dashboard, Reports, Settings *(JWT Required)*
- `GET /api/alerts` | `/unread`, `PUT /api/alerts/{id}/read`, `/read-all`, `/{id}/resolve`, `DELETE /api/alerts/{id}`
- `GET /api/dashboard/stats` | `/reminders` | `/overview`
- `GET /api/reports/daily` | `/weekly` | `/monthly` | `/adherence` | `/stock` | `/residents` | `/export/csv`
- `GET /api/settings`, `PUT /api/settings`
- `GET /api/profile`, `PUT /api/profile`, `PUT /api/profile/password`

---

## Deploying Only on Vercel (React + Serverless API + PostgreSQL)

Vercel cannot run the Java Spring Boot JAR (`backend/`), so this project includes a ready-to-deploy **Vercel Serverless API** (`api/index.js`) backed by **PostgreSQL** (works with **Neon / Vercel Postgres**, **Supabase**, or any Postgres database).

### Files Added for Vercel
- `vercel.json` — Routes `/api/*` → `/api/index.js` and SPA routes (`/dashboard`, `/residents`, etc.) → `/index.html`.
- `api/index.js` + `api/_lib/*` — Complete REST API with `pg`, `bcryptjs`, `jsonwebtoken`, RBAC (`ADMIN` / `CAREGIVER`), atomic double-dose protection, stock deduction, and automatic schema creation + demo seeding on first boot.
- `db/schema.sql` — Standalone idempotent PostgreSQL schema (optional to run manually in Supabase/Neon SQL Editor).
- `.env.example` & `.gitignore` — Environment template and safe ignore rules.

### Step-by-Step Vercel Setup
1. **Create a PostgreSQL Database** (free tier):
   - From Vercel Dashboard → **Storage** → **Create Database** → **Neon (Postgres)** *(auto-adds `DATABASE_URL` / `POSTGRES_URL`)*, **or**
   - From **Supabase** → New Project → copy the **Connection String (URI)**.
2. **Push this project to GitHub** (`.gitignore` already excludes `node_modules/`, `dist/`, `.env`, and `backend/target/`).
3. **Import the repo in Vercel** (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
4. **Add Environment Variables** in Vercel → **Settings → Environment Variables**:
   - `DATABASE_URL` — your PostgreSQL connection string *(required if not auto-linked by Vercel Storage)*
   - `JWT_SECRET` — a long random string, **at least 32 characters** *(required — API fails closed without it)*
   - `SEED_DEMO_DATA` — `true` for demo data (`admin@eldercare.org` / `password123`, `meera@eldercare.org` / `caregiver123`), or `false` for a clean production database
5. **Deploy!**
   - Verify `https://YOUR-APP.vercel.app/api/health` returns `{"success":true,"data":{"status":"UP","database":"postgresql",...}}`.
   - Open `https://YOUR-APP.vercel.app` — Login, Dashboard, Residents, Medications, Schedules, Alerts, Reports, and Settings persist across all users and devices in PostgreSQL.

*(Your existing `backend/` Java Spring Boot project remains completely intact for local development via Vite's `/api` proxy → `http://localhost:8080`.)*

---

## Troubleshooting
- **`401 Unauthorized`:** Sign in via `/login` so a fresh JWT is stored in `localStorage` (`eldercare_jwt_token`).
- **CORS error:** Ensure the frontend runs on `http://localhost:5173` (or update `ELDERCARE_CORS_ORIGINS`).
- **Re-seeding JSON data:** Stop the backend, delete the JSON file(s) inside `backend/data/`, and restart the backend.
- **PowerShell `npm.ps1` policy error:** Run `npm.cmd` instead of `npm`.
