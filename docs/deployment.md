# Deployment Readiness — Kallazhagar Technologies

Phase 13 checklist. Status: **prepared, not deployed**. No production resource, DNS, billing, migration, or plan change has been made. Owner approval required before any production action.

## 1. Build / runtime settings
- Build command: `npm run build` (tsc --noEmit + vite build) — PASSES
- Dev command: `npm run dev` (vite)
- Server command: `npm run server` (tsx server/index.ts), port 3001
- Production build output: `dist/` (client) — static SPA; server runs separately on port 3001
- Node: v24.15.0, npm 11.12.1

## 2. Environment variables
Public (client, VITE_):
- `VITE_SUPABASE_URL` — Supabase project URL
- `VITE_SUPABASE_KEY` — Supabase anon/publishable key (browser-safe)
- `VITE_SITE_URL` — canonical site URL (dev: http://localhost:5173)

Server-only (never in VITE_ or client bundle):
- `SUPABASE_URL` — Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY` — service-role secret (server-only admin ops)
- `RESEND_API_KEY` — Resend email API key
- `RESEND_FROM` — sender address
- `RESEND_TO` — enquiry notification recipient
- `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL` — AI provider (server-only)
- `AI_ENABLED` — feature flag ("false" disables live AI; fallback FAQ/contact)

`.env.local` is gitignored; `.env.example` holds names + placeholders only. `.env.example` committed ✓.

## 3. Production Supabase project & schema
- Single Supabase project (PostgreSQL + Auth + Storage). No Neon / second DB.
- Migrations: `supabase/migrations/001_initial.sql` (applied to dev/staging), `002_enquiry_internal_notes.sql` (additive; internal_notes on enquiries)
- All migrations additive; no destructive column/table drops
- RLS enabled on every exposed table; least-privilege policies for anon/authenticated/admin
- Generated TypeScript DB types should be regenerated from the migrated schema before production
- Production migration + RLS verification requires owner approval + backup/rollback plan

## 4. Storage buckets
- Public bucket: site assets (logos, illustrations) — public read
- Private bucket: project/blog media — authenticated admin write; public read only for published items
- MIME/extension/size limits; safe path generation
- Bucket creation + policies require Supabase dashboard or migration; owner action

## 5. Domain, DNS, canonical hostname, redirects, HTTPS
- Canonical hostname: to be confirmed by owner (dev: localhost:5173)
- `VITE_SITE_URL` must match production canonical hostname
- `robots.txt`/`sitemap.xml` use `VITE_SITE_URL` — update before deploy
- Redirects (apex ⇔ www, http ⇒ https) configured at host; owner action
- HTTPS/TLS via host; owner action

## 6. Email sender / domain verification
- Resend configured via `RESEND_API_KEY` + `RESEND_FROM`
- Enquiry notifications sent to `RESEND_TO`
- Email failure does NOT lose enquiries (enquiry persisted first; email best-effort)
- Domain verification + sender signature in Resend: owner action

## 7. AI provider / model / kill switch
- Provider: Omniroute (`AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL`) — server-only
- Feature flag `AI_ENABLED` ("false" disables live AI → contact/FAQ fallback)
- Rate limit on `/api/chat` (10/min per IP); 15s request timeout; bounded output
- Knowledge grounded in published services/projects/blog only; no drafts/private data
- Unconfigured → truthful fallback, no fabricated claims

## 8. Analytics / consent
- No analytics provider currently wired (no IDs/consent configured)
- Add only when owner supplies IDs + consent mechanism; no PII in events

## 9. SEO / sitemap / robots / structured data
- Per-page title + meta description ✓ (all public routes)
- Canonical URL ✓
- Open Graph + Twitter cards ✓
- JSON-LD: Organization, WebSite, Service, Article, BreadcrumbList ✓
- `public/sitemap.xml` — published public routes only (excludes /admin, /auth) ✓
- `public/robots.txt` — disallows /admin, /auth ✓

## 10. Error logs / monitoring
- Server errors logged to stdout (no PII/credentials)
- No production error/monitoring service wired; owner to add if desired

## 11. Database backup / Storage asset recovery
- Backup/export procedure: owner to define via Supabase project settings
- Storage assets recoverable via Supabase backups; owner to verify

## 12. Rollback procedure
- Code: `git revert` to last accepted phase commit
- DB: migrations are additive in non-production; no production DB changes without approval + backup
- Last known-good release: current `main` branch tip

## 13. Owner actions still required (deployment blocked until approved)
- Confirm production Supabase project (separate from dev/staging)
- Confirm canonical hostname / domain + DNS + HTTPS
- Verify Resend sender domain + `RESEND_FROM`/`RESEND_TO`
- Apply production migration + verify RLS (with backup/rollback plan)
- Set production env vars (server-only keys)
- Optional: analytics IDs, monitoring, MFA for admin

## Deployment status
**Prepared, not deployed.** Do not deploy, change DNS, change billing, upgrade Supabase plan, apply production migrations, create paid resources, or send live emails without explicit owner approval.
