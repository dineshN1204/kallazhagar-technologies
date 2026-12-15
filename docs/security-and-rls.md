# Security & RLS — Kallazhagar Technologies

## Authentication
- Supabase Auth; invite-only administrator registration (no public signup)
- Roles: owner, administrator, editor, sales
- Server-side identity verification on every protected operation (Bearer token via `supabase.auth.getUser`)
- UI route guards are UX only; enforcement happens in server handlers and database policies
- Role escalation blocked: profile writes cannot change a user's own role

## Row Level Security
- RLS enabled on every exposed application table
- Least-privilege policies for `anon`, `authenticated`, and admin roles
- Public reads: published services/blog/portfolio only; categories and site settings readable
- No public read of enquiries, lead_attribution, chat, admin_profiles, audit_logs
- Anonymous insert allowed on enquiries, lead_attribution, chat_conversations, chat_messages (controlled form/chat workflows)

## Secrets
- `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `AI_API_KEY` server-only, never in `VITE_` or client bundle
- `.env.local` gitignored; `.env.example` names + placeholders only
- No hardcoded credentials in source or browser bundles

## Enquiries
- Persisted to Supabase first; email notification best-effort (never a blocker)
- Rate limit (5/min per IP) and duplicate-submit protection (same email + description within 1 hour)
- Zod validation server-side; attribution captured and normalized server-side
