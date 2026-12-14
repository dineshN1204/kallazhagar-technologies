# Architecture & Delivery Plan — Kallazhagar Technologies

Generated during Phase 02. Companion to MASTER_PROMPT.md Sections 15–18, 23–26 and CLAUDE_CODE_PHASE_WISE_IMPLEMENTATION_GUIDE.md.

## 1. Stack decision (greenfield)
No existing application code exists (repository holds only MASTER_PROMPT.md and the phase guide). Per Section 15.1, the preferred new-project stack applies:

| Layer | Choice | Reason |
|---|---|---|
| Full-stack framework | TanStack Start (current stable) | SSR, type-safe routing, server functions/routes |
| UI | React + TypeScript | Strict TS; avoid `any` |
| Build tooling | Vite (via framework) | Official framework setup |
| Styling | Tailwind CSS v4 | Design tokens, reusable components |
| Icons | Lucide React | Consistent sizing, accessible labels |
| Motion | Motion for React | Scroll/reveal/hover; GSAP only where it adds real value |
| 3D | Three.js / React Three Fiber | Selective, fallback required, no core dependency |
| Database/Auth/Storage | Supabase PostgreSQL | Single platform; no Neon/second DB |
| Validation | Zod | Shared safe schemas |
| Testing | Vitest + Playwright | No duplicate frameworks |
| Hosting | Determined at Phase 13 | Do not assume |

## 2. Route / page map
Public:
- `/` — homepage (hero, value prop, services, projects, why us, process, stack, industries, blog, FAQ, CTA, footer)
- `/about`
- `/services`
- `/services/[slug]`
- `/portfolio`
- `/portfolio/[slug]`
- `/blog`
- `/blog/[slug]`
- `/contact`
- `/privacy-policy`
- `/terms-and-conditions`

Admin (protected, invite-only):
- `/admin/*` — shell, overview, enquiries, services, projects, blog, settings

SSR for all public SEO pages. Server functions for contact, attribution, CMS writes, AI assistant.

## 3. Component & module boundaries
- `components/ui/` — shared primitives (button, card, input, dialog, accordion)
- `components/layout/` — nav, footer, section wrappers
- `components/home/` — homepage sections
- `components/services/`, `components/portfolio/`, `components/blog/` — page-specific
- `components/chat/` — AI assistant widget
- `lib/supabase/` — browser-safe and server-only clients (separate files)
- `lib/validations/` — Zod schemas
- `lib/ai/` — provider adapter + fallback
- `server/` — server functions and routes
- `app/routes/` — TanStack Start routes

Never import privileged server modules into client components.

## 4. Database entities
- `enquiries` — name, company, email, phone, service, budget, description, contact method, status, timestamps
- `lead_attribution` — one per enquiry; landing page, referrer, UTM source/medium/campaign/content/term, timestamps
- `services` — title, slug, summary, content, icon, order, published, SEO fields
- `portfolio_projects` — title, slug, category, overview, scope, verified features, tech stack, URL, media, featured, order, SEO
- `blog_categories`, `blog_posts` — slug unique, title, excerpt, body, author, image, published, SEO
- `admin_profiles` — FK to auth.users, role, no self-escalation
- `chat_conversations`, `chat_messages` — minimal, retention fields, privacy rules
- `site_settings` — non-secret public config only
- `audit_logs` — actor, action, target, timestamp, summary

UUID primary keys, `timestamptz` UTC, `created_at`/`updated_at`, slug uniqueness, status check constraints, indexes on slug/status/filter columns.

## 5. Auth / role model
- Supabase Auth, invite-only admin registration (no public signup)
- Roles: Owner, Administrator, Editor, Sales/Enquiry Manager (owner role cleanly if single admin)
- Server-side identity verification on every protected operation
- RLS enforces; UI route guards are UX only
- Role escalation blocked (profile writes cannot change role)
- MFA for owner where supported; document if not configured

## 6. Storage buckets & policies
- Public bucket: site assets (logos, illustrations) — public read
- Private bucket: project/blog media uploads — authenticated admin write, public read only for published items
- MIME, extension, size limits; safe path generation

## 7. Contact & attribution flow
Browser-safe attribution capture (landing page, referrer, UTM) treated as untrusted; normalized server-side. Contact form → Zod validation → rate limit → Supabase insert → attribution link → email via adapter (not a blocker on failure) → admin enquiry list.

## 8. CMS publishing lifecycle
Draft → preview → publish → update → unpublish/archive. Public reads return published only; drafts excluded from SSR HTML, APIs, search, sitemap, structured data, AI retrieval.

## 9. AI knowledge & provider flow
Server-side adapter; provider/model configurable via env; keys server-only. Knowledge from published services/projects/FAQs only. No arbitrary SQL. Prompt-injection guards. Lead handoff via Phase 08 enquiry service. Feature flag to disable live AI; FAQ/contact fallback when credentials missing.

## 10. SEO / analytics / performance / accessibility
Unique title + meta description per indexable route; canonical URL; Open Graph; sitemap from published content only; robots.txt; Schema.org Organization/WebSite/Service/Article/BreadcrumbList; semantic HTML; alt text; WCAG 2.2 AA target; performance targets Lighthouse 90+/95+/95+/95, LCP ≤2.5s, INP ≤200ms, CLS ≤0.1. Analytics only when IDs/consent configured; no PII in events.

## 11. Test strategy & browser matrix
- Vitest unit tests: validation, business rules, utilities
- Integration tests: server functions, Supabase queries, adapters with test doubles
- Playwright E2E: navigation, contact form, attribution, chat fallback/handoff, admin lifecycle, RLS
- RLS test matrix: anonymous, non-admin, editor, sales, administrator, owner
- Viewports: 1440, 1280, 768, 390 px
- Keyboard + reduced-motion checks

## 12. Environment strategy
Separate dev/staging and production Supabase projects. `.env*` gitignored except `.env.example` (names + placeholders only). No production credentials locally. No production migrations without approval.

## 13. Milestones & rollback
Phase 03 design system + hero → Phase 04 public site → Phase 05 Supabase foundation → Phase 06 auth/admin → Phase 07 CMS → Phase 08 enquiries → Phase 09 AI → Phase 10 SEO → Phase 11 browser review → Phase 12 testing/security → Phase 13 deployment readiness → Phase 14 handoff. Rollback: git revert to last accepted phase commit; database changes are additive migrations in non-production only.

No destructive changes in this phase. Gate 02 ready for review.
