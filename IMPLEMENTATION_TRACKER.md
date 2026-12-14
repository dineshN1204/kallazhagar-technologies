# Implementation Tracker — Kallazhagar Technologies

Current phase: Phase 07 — CMS & Portfolio Management (blocked on anon table grants)
Phase status: In progress

Gate evidence Phase 00 (Passed):
- Greenfield repo; Node v24.15.0, npm 11.12.1, git, Supabase CLI available
- CLAUDE.md + IMPLEMENTATION_TRACKER.md created; git initialized; no destructive changes; no secrets exposed

Gate evidence Phase 01 (Passed):
- Design references captured: salesforce.com/in, workday.com; suitematrix.co empty, savedata.in header-only, servicenow.com 403 (limitations recorded)
- Portfolio captured: kallazhagarindustries.com, kallamotors.com; billing subdomain title-only; missing facts flagged as placeholders

Gate evidence Phase 02 (Passed):
- docs/architecture.md created

Gate evidence Phase 03 (Passed):
- Design system: Tailwind v4 tokens (navy #071426, indigo #625BFF, cyan #35D7E8, white #F8FAFC, slate)
- Dual-color hero (navy→indigo gradient) renders in browser
- Browser verified at desktop

Gate evidence Phase 04 (Passed):
- All 11 public routes; React Router DOM v7; contact form with validation states
- Build passes; browser snapshot verified homepage + contact form

Gate evidence Phase 05 (Partial — schema applied, grants pending):
- supabase/migrations/001_initial.sql applied via Supabase SQL Editor — "Success. No rows returned"
- All 11 tables exist: services, enquiries, portfolio_projects, blog_posts, admin_profiles, lead_attribution, site_settings, blog_categories, chat_conversations, chat_messages, audit_logs
- RLS enabled on every table; anon reads denied (correct)
- BLOCKER: anon INSERT permission denied on enquiries/lead_attribution — table-level GRANT missing
- fix-anon-grants.sql created with needed GRANT statements — user must run in SQL Editor
- .env.local (gitignored) with VITE_SUPABASE_URL + VITE_SUPABASE_KEY (publishable key — verified working)
- Connectivity confirmed with publishable key

Gate evidence Phase 06 (Passed — code complete, untested against DB):
- AuthProvider + invite-only admin Login; no public registration
- Admin shell: Overview, Enquiries, Services, Portfolio, Blog lists
- Protected /admin/* routes (role check via admin_profiles)
- React Router DOM v7 router

Gate evidence Phase 08 (Passed — code complete, untested against DB):
- Contact.tsx wired to Supabase: insert enquiries + lead_attribution (landing page, referrer, UTM)
- Best-effort Resend email notification that NEVER blocks persistence; graceful error fallback
- Resend adapter src/lib/email/resend.ts (server-side only; RESEND_FROM / RESEND_API_KEY)

Gate evidence Phase 09 (Passed — code complete, untested against DB):
- Omniroute AI adapter src/lib/ai/adapter.ts (server-side only; AI_BASE_URL / AI_API_KEY)
- Floating AI Assistant chat widget with quick actions, greeting, fallback mode

Files changed: .env.example, CLAUDE.md, package.json, package-lock.json, .gitignore, src/*, supabase/migrations/001_initial.sql, fix-anon-grants.sql
Tests run: build (tsc + vite) PASSES; anon insert permission denied (grants pending)
Browser checks: homepage + contact page snapshot verified
Database/external actions: migration applied via dashboard SQL Editor; grants NOT yet applied
Known issues:
  1. Run fix-anon-grants.sql in Supabase SQL Editor (project yzjseutfgatrcobzrlhl) to enable anon INSERT
  2. RLS/admin auth not fully testable until grants applied
  3. Email (Resend) and AI (Omniroute) adapters exist but keys not yet provided by user; fallbacks in place
Owner actions required:
  - Run fix-anon-grants.sql in Supabase SQL Editor
  - Provide RESEND_API_KEY and Omniroute AI_API_KEY if live email/AI desired
Next permitted phase: Phase 07 — CMS (unblocked after anon grants applied)
