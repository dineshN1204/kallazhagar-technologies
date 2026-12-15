# Database — Kallazhagar Technologies

Single Supabase PostgreSQL project (Auth + PostgreSQL + Storage). No Neon / second database.

## Migrations (version-controlled, additive only)
- `supabase/migrations/001_initial.sql` — initial schema: site_settings, services, blog_categories, blog_posts, portfolio_projects, enquiries, lead_attribution, admin_profiles, chat_conversations, chat_messages, audit_logs. RLS enabled on every exposed table.
- `supabase/migrations/002_enquiry_internal_notes.sql` — additive: `internal_notes` text column on `enquiries` (admin-only, never public).

## Key entities
- `enquiries` — name, email, company, phone, service, budget, description, preferred_contact_method, status, `internal_notes`, timestamps
- `lead_attribution` — 1:1 with enquiries; landing_page, referrer_url, utm_source/medium/campaign/content/term
- `services`, `portfolio_projects`, `blog_categories`, `blog_posts` — slug-unique, published flag, SEO fields
- `admin_profiles` — FK to `auth.users(id)`, role (owner/administrator/editor/sales)
- `chat_conversations`, `chat_messages` — minimal, retention/privacy rules
- `site_settings` — non-secret public config only
- `audit_logs` — actor, action, target, summary

## Conventions
- UUID primary keys, `timestamptz` UTC timestamps, `created_at`/`updated_at` triggers
- Slug uniqueness, status check constraints, indexes on slug/status/filter columns
- RLS enabled on every exposed application table
- Public reads return published content only; drafts excluded
- No hardcoded secrets; service-role key server-only

## Applying migrations
Non-production project only. Production migration requires owner approval + backup/rollback plan. Regenerate TypeScript DB types from the migrated schema before production.
