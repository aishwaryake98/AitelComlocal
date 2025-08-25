# AITel Onboard v2 (Fixed for Local VSCode)

This project is a full-stack Telecom Onboarding demo generated on Replit, adjusted to run smoothly on local VSCode (Windows/macOS/Linux).

## What it includes
- **Express (TypeScript)** API under `server/`
- **Vite + React (TypeScript)** client under `client/`
- In-memory data store (no DB required) using `server/storage.ts`
- CSV bulk upload for enterprise KYC
- Document OCR & autofill (uses Gemini Vision API if `GEMINI_API_KEY` is set; otherwise falls back to simulated results)
- eSIM activation simulation & QR generation
- Operator fraud alerts (mocked)
- Plans & recommendations (mocked)

## Quick Start (Dev mode with hot-reload client)
```bash
# 1) Install Node 20+
# 2) Install deps
npm install

# 3) (Optional) copy env and add your Gemini key
cp .env.example .env
# then edit .env to set GEMINI_API_KEY if you want real OCR

# 4) Start dev server (Vite + Express on one port)
npm run dev
# Open http://localhost:5000
```

> **Windows ready**: scripts use `cross-env` so env vars work cross‑platform.

## Production build
```bash
npm run build   # bundles client to dist/public and server to dist/index.js
npm start       # runs node dist/index.js
```

## Common Issues
- **Port in use**: change `PORT` in `.env` or kill the process using that port.
- **ENOTSUP reusePort**: fixed by setting `reusePort: false` in `server/index.ts`.
- **Missing Gemini key**: document upload still works with simulated OCR; to enable real extraction, set `GEMINI_API_KEY` in `.env`.

## Structure
```
client/              # Vite React app
server/              # Express server + routes
shared/              # Shared types and Drizzle schemas (in-memory here)
uploads/             # Uploaded files saved here
dist/                # Built output (created by build)
```

## CSV Bulk Upload
Use the Enterprise Portal → Bulk Upload to upload a `.csv` with columns:
```
fullName,email,mobile,department,designation,location
John Doe,john@acme.com,9876543210,Sales,AM,Mumbai
```
Employees are added to in‑memory store for demo.

## License
MIT
