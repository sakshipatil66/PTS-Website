# Pawar Technology Services (PTS) — Web Platform, Client Portal & Admin CRM

Full-stack TypeScript web platform for **Pawar Technology Services (PTS)** built with **React + Vite + Tailwind CSS** and an **Express** API server (`server.ts`).

---

## Key Capabilities

- **Public Corporate Website**: 75+ routes covering services, software products (CRM, ERP, Billing/BIS, LMS), industry solutions, case studies, project showcase, growth results, blog with comments, careers with resume/salary-slip upload, and appointment scheduling.
- **Smart Appointment Scheduler (`/appointment`)**: Live IST (`Asia/Kolkata`) weekday/Saturday slot availability and conflict-checked booking synced into the Admin CRM.
- **Admin Dashboard & Lead CRM (`/admin`)**: Protected workspace featuring executive KPIs, lead pipeline management, notes & communication logs, AI lead triage, appointment scheduling management, newsletter subscribers, client/project provisioning, support ticket replies, CSV exports, and audit logging.
- **Client Portal (`/portal`)**: Authenticated client workspace for tracking project milestones, deliverables/documents, project timelines, and support requests.
- **PTS Assistant (`/api/ai/assistant`)**: Server-side `@google/genai` integration with graceful fallback when `GEMINI_API_KEY` is unconfigured.

---

## Local Development Setup

### Prerequisites
- **Node.js 22+** and **npm**

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Local Environment
Copy `.env.example` to `.env` (never commit `.env`):
```bash
cp .env.example .env
```
In development (`NODE_ENV !== "production"`):
- If `SESSION_SECRET` is omitted, an ephemeral per-process signing key is used in memory (sessions reset on server restart).
- If `ADMIN_PASSCODE` is omitted, a one-time setup flow at `/admin` allows claiming the workspace and storing a salted `scrypt` hash in `${PTS_DATA_DIR}/auth.json`.

### 3. Run the Development Server
```bash
npm run dev
```
The Express + Vite server listens on `http://0.0.0.0:3000` (override with `PORT`).

### 4. Lint & Production Build Verification
```bash
npm run lint
npm run build
```

---

## Environment Variables

See `.env.example` for the full template.

### Required / Critical for Production

| Variable | Requirement | Description |
| :--- | :--- | :--- |
| `SESSION_SECRET` | **Mandatory** in production | HMAC-SHA256 signing secret for Admin and Client Portal bearer tokens. Must be **at least 16 characters** (`32+` random bytes recommended, e.g. `openssl rand -hex 32`). Server startup fails fast in `NODE_ENV=production` if missing or shorter than 16 chars (`PTS_SESSION_SECRET` is also supported as a legacy alias). |
| `ADMIN_PASSCODE` | **Strongly Recommended** | Administrator passcode (minimum 8 characters) checked via timing-safe digest comparison. Setting this disables the first-visitor `/admin` claim/bootstrap flow. |
| `GEMINI_API_KEY` | **Required for AI features** | Server-side API key for `@google/genai` powering the PTS Assistant (`/api/ai/assistant`) and Admin CRM lead AI triage (`/api/admin/leads/:id/analyze`). Never exposed to client bundles. Without a valid key, AI endpoints return `503` and fall back gracefully to Smart Search. |
| `PTS_DATA_DIR` | **Required for persistent hosting** | Absolute path to a writable persistent directory/volume for runtime JSON files and private uploads (e.g. `/var/lib/pts-data`). Defaults to `./data` relative to the working directory (`DATA_DIR` is supported as a fallback alias). |

### Optional Configuration

| Variable | Default / Purpose |
| :--- | :--- |
| `PORT` | Server port (defaults to `3000`). |
| `RESEND_API_KEY` | Server-side Resend API key for outbound lead, appointment, and newsletter notifications. Without it, `/api/health` reports `emailConfigured: false` and email notifications are recorded as skipped in the audit log. |
| `PTS_NOTIFICATION_FROM_EMAIL` | Verified Resend sender address (e.g., `Pawar Technology Services <no-reply@pawartechnologyservices.com>`). Defaults to `onboarding@resend.dev`, which Resend restricts to the account owner's email. |
| `PTS_NOTIFICATION_TO_EMAIL` | Destination inbox for admin enquiry/booking alerts (defaults to `Pawartechnologyservices@gmail.com`). |
| `VITE_BUSINESS_EMAIL` | Public contact email override in client UI (`Pawartechnologyservices@gmail.com` default). |
| `VITE_BUSINESS_PHONE` | Public phone override in client UI. |
| `VITE_WHATSAPP_PHONE_NUMBER` | WhatsApp quick-connect phone number (`9096649556` default). |
| `VITE_WHATSAPP_DEFAULT_MESSAGE` | Prefilled WhatsApp inquiry message. |
| `VITE_FIREBASE_*` | Optional client-side Firebase Realtime Database / Storage settings (`VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_APP_ID`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_DATABASE_URL`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`). Skipped safely if unset. |

---

## Production Startup

1. Build the frontend bundle into `dist/`:
   ```bash
   npm run build
   ```
2. Start the production server with required environment variables configured (`NODE_ENV=production`, `SESSION_SECRET`, `PTS_DATA_DIR`, etc.):
   ```bash
   npm run start
   ```
   (`npm run start` runs `NODE_ENV=production tsx server.ts`, serving the built `dist/` SPA and `/api/*` endpoints on `0.0.0.0:${PORT:-3000}`.)
3. Verify health endpoint:
   ```bash
   curl -fsS http://localhost:3000/api/health
   ```
   Confirm `ok: true`, `environment: "production"`, `sessionPersistent: true`, `adminPasscodeConfigured: true`, `dataWritable: true`, and `aiAvailable: true` (when `GEMINI_API_KEY` is valid).

---

## Persistent Volume & Storage Requirements

This application stores operational records and private candidate uploads on disk under `PTS_DATA_DIR` (default `./data`):

- **Structured JSON Data Files** (`${PTS_DATA_DIR}/*.json`):
  - `leads.json` — Inbound contact, demo, estimator, ROI, career, and mirrored appointment leads
  - `appointments.json` — Scheduled IST consultation bookings
  - `newsletter.json` — Executive Dispatch email subscribers
  - `auth.json` — Client Portal accounts (salted `scrypt` hashes) and optional claimed admin hash
  - `portal.json` — Client Portal projects, milestones, documents, timelines, support tickets, and notifications
  - `audit.json` — Administrative and public event audit trail (latest 500 entries)
  - `revoked_tokens.json` — Logged-out / revoked session JTIs
  - `blog_comments.json` — Moderated public blog comments
- **Private Candidate Uploads** (`${PTS_DATA_DIR}/uploads/`):
  - Resumes (`.pdf`, `.doc`, `.docx`) and salary slips (`.pdf`, `.jpg`, `.jpeg`, `.png`) uploaded via `POST /api/uploads/resume` (5 MB max, magic-byte validated).
  - Files are **not** publicly static-served; they are downloaded strictly through admin-authenticated `GET /api/admin/uploads/:filename`.

### Hosting Constraints for Persistent Storage
1. **Mount a Persistent Disk / Volume** to the path configured in `PTS_DATA_DIR` (e.g. `/var/lib/pts-data`) before starting in production. Container-ephemeral storage will lose all leads, bookings, portal workspaces, and uploaded resumes on redeploy or sleep.
2. **Single-Instance Concurrency**: File writes are serialized per Node.js process via an internal write queue (`enqueueWrite`). Run as a **single active instance** when using local/mounted JSON file storage (do not horizontally scale multiple concurrent instances against the same JSON files without migrating to a shared database).
3. **Backups & Permissions**: Ensure the runtime user has read/write permissions to `PTS_DATA_DIR` and schedule regular snapshots/backups of the volume.
