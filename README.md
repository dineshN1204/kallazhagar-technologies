# Kallazhagar Technologies

Premium corporate website, digital experience, CMS, AI engagement and lead generation platform for Kallazhagar Technologies.

Built with React 19, TypeScript, React Router DOM v7, Tailwind CSS, Motion for React, Supabase (PostgreSQL + Auth + Storage) and an Express API server.

## Stack

| Layer | Choice |
|---|---|
| Framework | React 19 + React Router DOM v7 |
| Styling | Tailwind CSS |
| Motion | Motion for React |
| Database/Auth/Storage | Supabase PostgreSQL |
| Validation | Zod |
| API server | Express (server/index.ts, port 3001) |
| Email | Resend adapter |
| AI | Provider-independent Omniroute adapter |
| Testing | Vitest |
| Build | Vite |

## Local setup

```powershell
# Install dependencies
npm install

# Copy environment template and fill in values
Copy-Item .env.example .env.local

# Edit .env.local with your Supabase URL/anon key and optional email/AI credentials
```

Required environment variables (names only in `.env.example`; never commit real secrets):

- `VITE_SUPABASE_URL` — Supabase project URL (browser-safe)
- `VITE_SUPABASE_KEY` — Supabase anon/publishable key (browser-safe)
- `VITE_SITE_URL` — public site URL, default `http://localhost:5173`
- `SUPABASE_URL` — Supabase project URL (server-only)
- `SUPABASE_SERVICE_ROLE_KEY` — service-role key (server-only, never in VITE_)
- `RESEND_API_KEY` — email provider key (server-only)
- `RESEND_FROM` — sender address
- `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL` — AI provider (server-only)
- `AI_ENABLED` — set `false` to disable live AI and use the FAQ/contact fallback

## Scripts

```powershell
npm run dev          # Start Vite dev server (port 5173)
npm run server       # Start Express API server (port 3001)
npm run build        # Typecheck + production Vite build
npm run preview      # Preview production build
npm run test:run     # Run Vitest once
npm run test         # Run Vitest in watch mode
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
```

Run both `npm run dev` and `npm run server` together for local development. The Vite dev server proxies `/api`, `/sitemap.xml` and `/robots.txt` to the Express API.

## Database

Migrations live in `supabase/migrations/`:

- `001_initial.sql` — `site_settings`, `services`, `blog_categories`, `blog_posts`, `portfolio_projects`, `enquiries`, `lead_attribution`, `admin_profiles`, `chat_conversations`, `chat_messages`, `audit_logs`; RLS enabled on every table; least-privilege policies.
- `002_enquiry_internal_notes.sql` — adds `internal_notes` to `enquiries`.

Apply migrations to a non-production (development/staging) Supabase project only. Never apply to production without explicit authorization and a backup/rollback plan. Generate TypeScript database types from the migrated schema before connecting public pages.

## Content

Public pages (`/services`, `/services/:slug`, `/portfolio`, `/portfolio/:slug`, `/blog`, `/blog/:slug`) read published content from Supabase via `src/lib/data.ts`. Drafts are excluded by RLS policies (`published = true`).

Admin CMS routes under `/admin/*` (invite-only): overview, enquiries, services, portfolio, blog. Authentication via Supabase Auth, invite-only, roles: owner/administrator/editor/sales.

## Contact & lead attribution

`POST /api/contact` validates with Zod, rate-limits per IP, deduplicates within one hour, persists the enquiry and attribution to Supabase, then sends a best-effort Resend email (email failure never loses the enquiry).

## AI assistant

`Kallazhagar AI Assistant` floating widget (`src/components/chat/ChatWidget`) calls `/api/chat` server-side. Grounded in published services/projects/blog_posts only. Falls back to a guided contact message when AI credentials are absent.

## SEO

- `PageSEO` provides title, description, canonical URL, Open Graph, Twitter, JSON-LD (Organization/WebSite/Service/Article/BreadcrumbList).
- `/sitemap.xml` — published public URLs only, served by the Express API.
- `/robots.txt` — allows all, references sitemap.

## Verification

```powershell
npm run typecheck
npm run test:run
npm run build
```

No production deployment has been performed. Deployment requires explicit authorization. See `docs/deployment.md`.

## Security

- Server-only keys never in `VITE_` variables or client bundles.
- RLS on every exposed table; public reads limited to published content.
- No public admin registration; invite-only.
- Enquiries and lead attribution not publicly readable.
