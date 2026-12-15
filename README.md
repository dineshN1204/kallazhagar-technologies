# Kallazhagar Technologies

Digital engineering company platform: public website, invite-only admin CMS, contact/enquiry pipeline, and AI assistant.

## Stack
- React 19 + TypeScript + React Router DOM v7
- Tailwind CSS v4, Motion for React
- Supabase: Auth, PostgreSQL, Storage (single platform; no second database)
- Zod validation, Vitest
- Vite build, Express API server (port 3001)

## Prerequisites
- Node.js v24+, npm
- A Supabase project (dev/staging for local work; separate production project)
- `.env.local` (gitignored) — copy from `.env.example` and fill values

## Install & run
```bash
npm install
cp .env.example .env.local   # then edit .env.local with your values
npm run dev                  # Vite dev server (port 5173 by default)
npm run server               # Express API server (port 3001, separate terminal)
```

## Scripts
- `npm run dev` — start Vite dev server
- `npm run server` — start Express API server
- `npm run build` — typecheck + production Vite build
- `npm run typecheck` — `tsc --noEmit`
- `npm run test:run` — `vitest run`
- `npm run test` — `vitest` (watch)

## Environment variables
### Client (`.env.local`, `VITE_` prefix, browser-safe)
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_KEY`
- `VITE_SITE_URL`

### Server-only (never in client bundle)
- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`, `RESEND_FROM`, `RESEND_TO`
- `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL`
- `AI_ENABLED` (set `false` to disable live AI → FAQ/contact fallback)

## Database
Migrations live in `supabase/migrations/` and are applied to a non-production Supabase project:
- `001_initial.sql` — schema + RLS
- `002_enquiry_internal_notes.sql` — additive (internal_notes on enquiries)

Never run migrations against production without owner approval + backup/rollback.

## Admin (invite-only)
- No public administrator registration.
- Create an admin account server-side via `POST /api/auth/invite` (owner/administrator only), then sign in at `/auth/login`.
- Protected routes: `/admin/*`.

## Deployment
See `docs/deployment.md`. Status: prepared, not deployed. Owner approval required for DNS, production Supabase, migrations, billing, or paid resources.

## Security
- No secrets in source, client bundles, or logs (`.env.*` gitignored except `.env.example`)
- RLS on every exposed table; server-side identity verification on protected operations
- Enquiry persistence is independent of email delivery
