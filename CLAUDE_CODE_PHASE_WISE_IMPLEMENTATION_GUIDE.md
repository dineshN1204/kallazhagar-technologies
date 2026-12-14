# Kallazhagar Technologies — Claude Code Phase-Wise Implementation Guide

**Companion to:** `MASTER_PROMPT.md` — Kallazhagar Technologies 10/10 Master Prompt v2.0  
**Execution environment:** Claude Code in Windows PowerShell / VS Code  
**Project method:** Incremental, test-gated implementation; preserve the working project at every milestone  
**Primary data platform:** Supabase PostgreSQL, Supabase Auth and Supabase Storage

---

## 1. Purpose of this guide

This guide turns the 10/10 Master Prompt into a practical implementation sequence for Claude Code. It follows the master prompt's exact **Phase 00 through Phase 14** roadmap. It does not replace the master prompt; it tells Claude Code which parts to execute, in what order, how to protect existing functionality, and what evidence is required before moving forward.

The goal is to build the real Kallazhagar Technologies platform:

- Premium responsive public website.
- About, Services, Portfolio, case-study, Blog, Contact, Privacy and Terms pages.
- Working contact and lead-attribution pipeline.
- Supabase-backed content management system.
- Invite-only admin authentication and role permissions.
- Portfolio, service, blog and website-settings management.
- Kallazhagar AI Assistant with approved company knowledge and a safe fallback.
- SEO, analytics foundations, accessibility, performance, security and deployment readiness.

**Important:** No prompt can guarantee zero bugs or that every external integration will work without valid credentials. This workflow reduces regression risk through baseline checks, small changes, database safeguards, browser verification, automated tests and a release gate after every phase. Do not skip gates to move faster.

## 2. Read these rules before starting

### 2.1 Do not ask Claude to build everything in one message

Do not paste the master prompt and say, “Build the entire project now.” That encourages too many unrelated changes in one pass and makes failures harder to isolate.

Instead:

1. Keep `MASTER_PROMPT.md` as the full product specification.
2. Run one phase prompt at a time from this guide.
3. Review the phase's changes and test results.
4. Pass its gate before starting the next phase.
5. Keep the app runnable after each phase.

### 2.2 Preserve the current application first

The master prompt explicitly says an existing working project takes priority over a preferred new-project stack. Claude must inspect the actual repository before deciding whether it should retain the current framework or use TanStack Start for a genuinely new implementation.

Do not allow an automatic rewrite from an existing React framework to TanStack Start simply because TanStack Start is the preferred stack for a new project. A migration requires a documented technical reason, a migration plan, a rollback path and your explicit approval.

### 2.3 Keep production separate from development

- Use a separate development/staging Supabase project for implementation and tests.
- Never test destructive operations against production.
- Never run a production migration, change DNS, deploy, delete data, rotate credentials or enable a paid service without your explicit approval.
- Back up existing data and confirm the recovery process before a risky database change.
- Keep `.env.local` and all real credentials out of Git.

### 2.4 Use Git as the main recovery system

Claude Code file checkpoints can help undo local file edits, but they do not roll back remote database, API or deployment actions. Git commits and database backups are therefore still required.

Before each phase:

```powershell
git status --short --branch
```

After each accepted phase:

```powershell
git status --short
git diff --check
```

Review the diff before committing. Never blindly run `git reset --hard`, `git clean -fd`, `git checkout .`, or delete/recreate migrations to solve an issue.

### 2.5 One source of truth

- `MASTER_PROMPT.md` = complete requirements and product specification.
- `CLAUDE.md` = concise, always-loaded project operating rules and verified commands.
- `IMPLEMENTATION_TRACKER.md` = current phase, completed gates, test results, blockers and next step.
- `docs/` = architecture, database, security, operations and handoff documentation.

Do not copy the entire master prompt into `CLAUDE.md`. Keep `CLAUDE.md` concise so Claude has the essential project rules available without loading the entire specification into every session.

---

# 3. Initial setup — Windows + Claude Code

## Step 1 — Put the project files in the repository root

Your project root should contain:

```text
kallazhagar-technologies/
├── MASTER_PROMPT.md
├── CLAUDE_CODE_PHASE_WISE_IMPLEMENTATION_GUIDE.md
├── CLAUDE.md                 # Claude creates/updates this after discovery
├── IMPLEMENTATION_TRACKER.md # Claude creates this during Phase 00
├── .gitignore
└── ... existing application files ...
```

Use the actual repository folder. Do not create a second nested project if the application already exists.

## Step 2 — Open PowerShell at the project root

Replace the example path with your real project path:

```powershell
cd "D:\path\to\kallazhagar-technologies"
```

Confirm you are in the correct folder:

```powershell
Get-Location
Get-ChildItem -Force
```

## Step 3 — Check Git before starting

```powershell
git status --short --branch
git branch --show-current
git log -5 --oneline
```

If you have uncommitted work, inspect it and preserve it. Commit or back it up before Claude edits the repository. Do not discard work merely to make the status clean.

If this is not a Git repository, ask Claude during Phase 00 to inspect the situation and propose a safe version-control setup. Do not initialise a new repository over an existing one without checking for nested repositories or existing remotes.

## Step 4 — Check Claude Code

```powershell
claude --version
```

If the command is unavailable, follow the current official Claude Code installation instructions for Windows. Do not use unofficial installer scripts. After installation, reopen PowerShell and verify `claude --version`.

Start Claude Code from the project root:

```powershell
claude
```

Claude Code can also be used through its supported VS Code integration. The important point is that it must be opened with the correct project root as its working directory.

## Step 5 — Initialize project instructions once

Inside Claude Code, run:

```text
/init
```

Let Claude inspect the repository and draft `CLAUDE.md`. Review the generated file. It must contain only verified commands, architecture facts, conventions and non-negotiable safety rules. Remove guessed commands and outdated assumptions.

Then ask Claude to ensure these rules are present in `CLAUDE.md`:

```text
This repository implements Kallazhagar Technologies and is governed by MASTER_PROMPT.md.

Hard rules:
- Preserve existing functionality, architecture, user changes and deployment configuration.
- Never perform destructive Git, database, storage, DNS, billing or deployment actions without explicit approval.
- Never use production credentials or production data for local tests.
- Never expose secrets in source code, browser bundles, logs, screenshots or Git.
- Every feature must include appropriate loading, empty, success and error states.
- Every meaningful change must be tested before completion.
- Use the actual browser-rendered application for visual verification.
- Do not claim an integration, test, deployment or feature is complete unless it has been verified.
- Supabase is the selected backend platform for new capabilities unless the repository assessment identifies an existing working integration that should be preserved.
- Do not add Neon or a second database provider.
- Do not silently migrate the framework or replace working infrastructure.
- Do not incur paid service usage, upgrade a plan or deploy to production without explicit approval.

Read MASTER_PROMPT.md for full product requirements and use the phase guide to execute the roadmap sequentially.
```

Claude Code automatically reads `CLAUDE.md` at the start of a session. Keep it short, accurate and maintained as commands or architecture change.

## Step 6 — Understand Claude Code modes

Use **Plan mode** for discovery, architecture and any change that could affect authentication, database structure, migrations or deployment. In the interactive CLI, use `/plan` or cycle modes with `Shift+Tab` where supported by your installed version.

After reviewing and accepting the plan, let Claude implement the approved phase. Keep command permissions conservative. Approve commands individually when they affect databases, external services, secrets, Git history, billing or deployment.

Useful commands during work:

```text
/status     # Check the current session and model/account status
/context    # Inspect context usage when the session becomes large
/compact    # Compact the conversation at a milestone, keeping the implementation state
/diff       # Review current changes, when available in your version
/doctor     # Diagnose a Claude Code setup issue, when needed
```

Exact command availability can vary by Claude Code version. Use `/help` inside Claude Code if a command is not recognised.

---

# 4. Universal instruction — use with every phase

Every phase prompt below already contains the core protections, but this is the universal contract. Claude must follow it throughout the project.

```text
You are implementing Kallazhagar Technologies under MASTER_PROMPT.md.

Follow the current phase only. Do not start later phases or make unrelated refactors.

Before editing:
1. Read the relevant sections of MASTER_PROMPT.md and this phase's requirements.
2. Read CLAUDE.md and IMPLEMENTATION_TRACKER.md.
3. Inspect the current Git status and preserve all user changes.
4. Trace the affected code paths and identify dependencies.
5. State the files/modules likely to change and the tests that will protect them.
6. Identify whether this phase touches data, authentication, secrets, external services or production.

While implementing:
- Make the smallest coherent changes that fulfil the requirement.
- Preserve existing routes, APIs, data formats and behaviour unless a documented change is necessary.
- Do not replace working modules just to match a stylistic preference.
- Do not create fake buttons, mocked integrations presented as live, fake testimonials, fake metrics or invented company details.
- Do not introduce a second database or duplicate source of truth.
- Do not expose server-only code, private credentials or customer data to the browser.
- Add or update automated tests for the changed behaviour.
- Keep accessibility, responsive design and error handling in scope.
- If an external credential is unavailable, implement only the safe configuration and truthful fallback; do not fabricate a successful integration.

Before finishing:
1. Run the most relevant tests first, then the broader available checks.
2. Run the production build when feasible.
3. Inspect the actual browser UI for user-facing changes.
4. Review the complete diff and check for accidental unrelated changes.
5. Update IMPLEMENTATION_TRACKER.md with actual work, commands, results, blockers and next phase.
6. Do not commit unless requested or the phase instructions explicitly ask for a proposed commit after review.

Stop and ask for approval before destructive, irreversible, paid, production or externally visible actions. Do not proceed to the next phase until the current gate passes or its remaining blockers are explicitly recorded.
```

---

# 5. Phase-by-phase execution prompts

Run the phases in this order. Copy only the prompt for the phase you are starting into Claude Code. The prompts intentionally tell Claude to inspect the master prompt and repository rather than assume a particular file structure.

## PHASE 00 — WORKSPACE DISCOVERY & SAFETY CHECK

**Master prompt mapping:** Section 20, Phase 00; supported by Sections 15, 18, 26 and 27.  
**Goal:** Understand the current repository and establish a safe baseline. No product redesign or broad code changes yet.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 00: WORKSPACE DISCOVERY & SAFETY CHECK.

Read MASTER_PROMPT.md, this phase-wise guide and CLAUDE.md. Do not implement features in this phase.

Inspect the complete existing repository, including:
- Git status, branch, remotes and recent commit history.
- Package manager, lockfile, runtime, scripts and dependency versions.
- Framework, route tree, components, styling system and design tokens.
- Server functions, API routes, validation and error-handling patterns.
- Existing auth, database, Supabase projects, migrations, generated types and storage.
- Existing contact forms, email providers, AI integrations, analytics and SEO.
- Admin routes, roles and authorization enforcement.
- Deployment files, hosting assumptions and environment variable names.
- Existing tests, browser automation and accessibility tools.

Do not print, copy, inspect into the chat, or reveal any secret values. You may verify whether a variable exists, but redact its value.

Run the existing app's safe baseline checks where feasible: install-state check, typecheck, lint, tests and production build. Do not install or upgrade packages until you have identified the current setup. Do not connect to production or run migrations.

Create a factual report with:
1. Current architecture and framework.
2. Existing functionality that works.
3. Existing functionality that is incomplete or broken.
4. Current test/build status with exact commands and results.
5. Existing integrations and whether each is configured or merely present.
6. Risks, technical debt and compatibility constraints.
7. Missing credentials or business information (names only; never request secret values in chat).
8. Which master-prompt requirements are already implemented, partially implemented or missing.
9. The safest proposed implementation sequence.

Create or update IMPLEMENTATION_TRACKER.md with Phase 00 status and a requirement inventory. If CLAUDE.md is missing or inaccurate, propose a concise corrected version based only on facts discovered. Do not rewrite the app.

GATE 00: No destructive changes. The existing state and baseline must be documented. Report anything that could be broken by the proposed plan before Phase 01 begins.
```

### Review before proceeding

- Is the correct repository open?
- Did Claude preserve all existing uncommitted work?
- Are baseline build/test failures documented separately from new work?
- Has it identified the actual framework and Supabase state instead of guessing?
- Did it avoid exposing secrets?

**Do not proceed if the baseline is unknown or uncommitted work may be lost.**

---

## PHASE 01 — RESEARCH & FACT VERIFICATION

**Master prompt mapping:** Section 20, Phase 01; Sections 2, 3 and 6.  
**Goal:** Establish the real visual direction and verified company/project facts before publishing claims.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 01: RESEARCH & FACT VERIFICATION.

Read MASTER_PROMPT.md Sections 2, 3, 6 and Phase 01 in Section 20, plus the Phase 00 repository report.

Use the available browser/research tools to inspect these design references:
1. https://www.suitematrix.co/
2. https://www.salesforce.com/in/
3. https://www.savedata.in/
4. https://www.workday.com/
5. https://www.servicenow.com/

Study design principles only: information hierarchy, typography, spacing, navigation, page storytelling, service presentation, motion, CTA placement, accessibility and responsive behavior. Do not copy source code, proprietary assets, text or an entire layout.

Inspect these portfolio destinations:
1. https://www.kallazhagarindustries.com/
2. https://billing.kallazhagarindustries.com/
3. https://kallamotors.com/

For each project, record what is actually visible and verifiable: purpose, public features, page types, workflows, screenshots that can legitimately be captured, working links and any technologies only when verifiable from reliable evidence or confirmed by the owner. Distinguish live production features from planned, private, incomplete or inaccessible functionality.

If a site is blocked, unavailable or requires login, state that limitation. Never invent screenshots, technologies, features, client outcomes, testimonials, ROI or metrics. Do not crawl private systems or attempt authentication using guessed credentials.

Produce:
- A concise design-reference comparison and original Kallazhagar visual direction.
- A verified project facts sheet for all three portfolio projects.
- A list of missing business facts and configurable placeholders.
- An asset plan: genuine screenshots, logos, icons, illustrations and image licensing/source notes.
- A list of content claims that must not be published until verified.

Update IMPLEMENTATION_TRACKER.md with research status and source URLs. Do not alter application functionality in this phase.

GATE 01: Every factual claim is labelled verified, owner-confirmation-required, assumption or unavailable. The creative direction is original and compatible with MASTER_PROMPT.md.
```

### Review before proceeding

Confirm the live project details are correct. Pay particular attention to Billing Management and Kalla Motors: do not allow Claude to claim features that are not publicly accessible or confirmed.

---

## PHASE 02 — ARCHITECTURE & DELIVERY PLAN

**Master prompt mapping:** Section 20, Phase 02; Sections 15, 16, 18, 23–26.  
**Goal:** Plan the implementation around the discovered repository, not an assumed greenfield architecture.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 02: ARCHITECTURE & DELIVERY PLAN.

Read MASTER_PROMPT.md Sections 15, 16, 18, 20, 23, 24, 25 and 26, plus the Phase 00 and Phase 01 reports.

Design the implementation architecture using the actual repository as the starting point.

Rules:
- Preserve an existing working framework and deployment model. TanStack Start is the preferred choice only if the project is new/empty or a migration is justified and separately approved.
- Use Supabase as the selected backend for new capabilities. Do not add Neon or another parallel database. Preserve a working existing database integration if migrating it would introduce unnecessary risk; explain how it maps to the target architecture before changing it.
- Define browser/client versus server-only boundaries.
- Define the user-scoped Supabase client pattern and the minimal role/permission checks.
- Define database migrations, RLS, Storage buckets and test identities before implementing sensitive features.
- Define the public content read model so only published Services, Projects and Blog posts are exposed.
- Define the admin CMS, enquiry lifecycle, lead attribution, email adapter and AI provider adapter.
- Define privacy and retention rules for chatbot data.
- Identify any integration requiring credentials, plan changes, paid usage or owner approval.

Create a concise architecture plan covering:
1. Public route/page map.
2. Component and module boundaries.
3. Existing stack decision and justified deviations.
4. Database entities and relationships.
5. Auth/role model and authorization boundaries.
6. Storage buckets and access policies.
7. Contact and attribution data flow.
8. CMS publishing lifecycle.
9. AI knowledge and provider flow.
10. SEO, analytics, performance and accessibility approach.
11. Test strategy and browser test matrix.
12. Safe development/staging/production environment strategy.
13. Milestone dependencies and rollback points.

Create or update concise documentation under docs/ only where useful. Do not begin the implementation of later phases yet.

GATE 02: The architecture preserves existing functionality, defines private/public data boundaries, identifies migration risks and has a sequential plan with test criteria for every milestone.
```

### Review before proceeding

Do not approve a framework migration, auth rewrite, database replacement or hosting change unless Claude has shown why it is necessary and how it can be rolled back.

---

## PHASE 03 — DESIGN SYSTEM & HOMEPAGE HERO

**Master prompt mapping:** Sections 4 and 6, Section 20 Phase 03.  
**Goal:** Establish the visual system and complete the first real, browser-verified design milestone.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 03: DESIGN SYSTEM & HOMEPAGE HERO.

Read MASTER_PROMPT.md Sections 4, 6 Section 01, 13, 14 and Phase 03 in Section 20. Use the approved findings from Phases 00–02.

Implement the design system in the actual application. Preserve the existing app shell and routing.

Design requirements:
- Premium Enterprise Technology + Modern Digital Product Studio.
- Primary visual identity: Midnight Navy #071426, Electric Indigo #625BFF, Technology Cyan #35D7E8, Clean White #F8FAFC, secondary #EEF2F8 and accessible neutral text.
- A distinctive dual-color hero combining deep navy and electric indigo; do not use a flat, single-color hero.
- Premium typography from the approved font direction, with a coherent display/body scale.
- Strong spacing, grid, border, radius, shadow and responsive tokens.
- Restrained gradients, glass effects and glow; avoid repetitive cards and generic stock artwork.
- Visible keyboard focus, appropriate contrast, semantic structure and reduced-motion support.

Build the hero with the approved content:
Headline: “Technology That Moves Your Business Forward.”
Supporting message: “We design and build powerful digital experiences, intelligent applications and automated business solutions that turn ambitious ideas into real business outcomes.”
Brand motto: “Build Smarter. Work Faster. Grow Further.”
Primary CTA: “Let's Build Something Great”.
Secondary CTA: “Explore Our Work”.

The right-side visual should be a purposeful, original technology composition: UI panels, workflow, connected systems or carefully selected 3D. It must not be an empty decoration or harm performance. Core copy and CTA must work without WebGL.

Implement responsive desktop and mobile layouts. Add entrance/micro-interactions only where they improve hierarchy. Respect prefers-reduced-motion.

Start the actual application and inspect the rendered page in the browser at large desktop, laptop/tablet and mobile sizes. Correct typography, spacing, contrast, clipping, overflow, motion and CTA issues. Do not claim visual verification if the browser could not be used.

Add/update focused tests for navigation/hero actions where appropriate. Do not build the remaining homepage sections in this phase.

GATE 03: The shared design tokens and hero exist in the real app, the app still builds, hero CTAs navigate correctly, responsive checks pass, and actual browser review findings are recorded.
```

### Review before proceeding

Open the browser preview yourself. The hero should feel distinctive, but the headline must remain readable and the calls to action must be obvious on phone screens.

---

## PHASE 04 — PUBLIC WEBSITE & CONTENT EXPERIENCE

**Master prompt mapping:** Sections 5–10 and 20 Phase 04.  
**Goal:** Implement the complete public-facing website before connecting the CMS workflows.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 04: PUBLIC WEBSITE & CONTENT EXPERIENCE.

Read MASTER_PROMPT.md Sections 5–10, 13–14 and Phase 04 in Section 20. Keep the Phase 03 design system and hero intact unless a documented defect requires correction.

Implement the public routes required by the master prompt:
- /
- /about
- /services
- /services/[service-slug]
- /portfolio
- /portfolio/[project-slug]
- /blog
- /blog/[article-slug]
- /contact
- /privacy-policy
- /terms-and-conditions

Build the homepage sections in the specified sequence: hero, value proposition, services, featured projects, why choose us, development process, technology stack, industries, blog/insights, FAQ, final CTA and footer.

Build the About, Services, Portfolio/case study, Blog/article, Contact, Privacy and Terms experiences with distinct page structures. Do not duplicate one generic page template everywhere.

Requirements:
- Fully responsive desktop/tablet/mobile composition.
- Working navigation, breadcrumbs, buttons, cards, service links, portfolio filters, blog search/category controls when displayed, FAQ accordion and contact CTA.
- Every visible control must function or be explicitly marked unavailable; no dead buttons or href="#" placeholders.
- Use the verified content and project facts from Phase 01. Keep unconfirmed information unpublished or in editable draft placeholders.
- If CMS data is not connected yet, use a clearly isolated typed content source/fixture layer that can later be replaced by Supabase queries without rewriting every page. Do not use fake production data or pretend fixtures are persisted.
- Give every page useful loading, empty, error and not-found behavior where applicable.
- Add page metadata and semantic HTML structure.
- Keep admin routes separate from public navigation.

Test all public routes, navigation paths, filters, FAQ interaction, mobile menu and visible CTAs. Run the existing checks and inspect every route in a browser at desktop and mobile widths. Fix broken images, console errors, hydration errors, overflow and broken links.

GATE 04: All public routes render; page-specific content and navigation work; no placeholder controls masquerade as functional controls; browser and build checks are recorded.
```

### Review before proceeding

Click through all public routes. Test the mobile menu, portfolio filters, blog controls, accordion and every CTA. Check that no invented portfolio claims appear.

---

## PHASE 05 — SUPABASE FOUNDATION & DATA MODEL

**Master prompt mapping:** Sections 15, 18, 23 and 26; Section 20 Phase 05.  
**Goal:** Establish a secure, version-controlled data foundation in a non-production environment.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 05: SUPABASE FOUNDATION & DATA MODEL.

Read MASTER_PROMPT.md Sections 15, 18, 23, 24, 26 and Phase 05 in Section 20. Review the actual Supabase integration found in Phase 00 and architecture approved in Phase 02.

First determine whether a Supabase project already exists and whether migrations are already in use. Preserve existing migrations and data. Do not create a duplicate project or database unless the architecture plan requires a separate development/staging project.

Use only a development/staging Supabase project for implementation and automated tests. Do not connect to production, apply production migrations or make dashboard changes that could affect live data.

Design and implement only the entities required by the approved model, including where applicable:
- enquiries
- lead_attribution
- services
- portfolio_projects and project media references
- blog_categories and blog_posts
- admin_profiles
- chat_conversations and chat_messages, only with defined retention/privacy rules
- site_settings for non-secret public configuration only
- audit_logs
- media_assets metadata where needed

Use correct primary keys, foreign keys, check/unique constraints, indexes, timestamptz timestamps, publication state and ownership fields where justified. Avoid adding speculative tables or overcomplicated relations.

Requirements:
- Every schema change is a version-controlled SQL migration.
- Enable RLS on every exposed application table.
- Write least-privilege policies for anonymous, authenticated and administrator access.
- Separate public website assets from private uploads; define bucket policies and file-size/type constraints.
- Keep privileged keys server-only. Never place service-role/secret keys in VITE_ variables, client code, browser storage, logs or commits.
- Generate TypeScript database types from the actual migrated schema.
- Create development-only seed data clearly marked as sample content; never seed fabricated production testimonials or statistics.
- Provide a role/access matrix and RLS policy test plan.
- Use user-scoped authenticated clients where possible so RLS remains active.

Before applying any migration, explain its effect and whether it is additive or destructive. Use the local/non-production migration workflow supported by the installed Supabase CLI/current official docs. Do not drop/rename live columns or delete records to make the schema match. Any destructive change requires my explicit approval and a backup/rollback plan.

Test migrations from a clean development database where safe, test allowed and denied access using distinct identities, verify Storage permissions and confirm that generated types match the real schema.

GATE 05: Non-production migrations apply; schema and types are version-controlled; RLS and Storage access tests prove both allowed and denied cases; production has not been changed; no secrets are exposed.
```

### Review before proceeding

Ask Claude to show the schema/migration summary and the RLS test matrix. Confirm that anonymous visitors cannot read enquiries, internal notes, chat records or draft content.

---

## PHASE 06 — AUTHENTICATION & ADMIN FOUNDATION

**Master prompt mapping:** Sections 16, 18 and 23; Section 20 Phase 06.  
**Goal:** Build secure invite-only administrator access and a protected admin shell.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 06: AUTHENTICATION & ADMIN FOUNDATION.

Read MASTER_PROMPT.md Sections 16, 18, 23 and Phase 06 in Section 20. Use the Phase 05 schema, current Supabase SSR guidance for the actual framework and the approved role matrix.

Implement secure Supabase Auth using the currently supported framework integration. Do not use deprecated auth-helper packages or copy outdated session patterns.

Administrator rules:
- Disable public administrator registration.
- Use controlled owner provisioning/invitations only.
- Implement secure sign-in, sign-out, session refresh and password recovery where required.
- Use verified server-side identity for every protected server operation.
- Enforce permissions in server handlers and database policies, not just route guards or hidden buttons.
- Do not trust user-submitted role, user ID, owner ID or permission claims.
- Prevent a user from elevating their own role by modifying a profile payload.
- Keep customer data unavailable to anonymous and unauthorized accounts.
- Implement owner/admin/editor/sales roles only to the degree needed by the actual team.
- Consider MFA for privileged users where supported and feasible; document if not configured.

Build the responsive admin shell and basic overview navigation. Do not implement all CMS screens in this phase; those belong to Phase 07. Display real authentication state, loading state, access-denied state and safe error messages.

Test with separate development identities:
1. Anonymous visitor.
2. Authenticated user without admin role.
3. Owner/admin.
4. Editor or sales user if those roles are implemented.

Attempt direct navigation and direct server endpoint calls, not just UI clicks. Confirm that access is denied at the server/database level. Test logout and expired/refresh session behavior.

Do not invite real administrators or email external users without my approval. Do not change production auth settings.

GATE 06: Admin access is invite-only; unauthorized users cannot access protected reads or writes through direct endpoint calls; role escalation is blocked; sign-in/session flows pass tests.
```

### Review before proceeding

Test a logged-out browser and an ordinary non-admin account against admin URLs and API/server operations. The page being hidden is not enough; the server must deny access.

---

## PHASE 07 — CMS & PORTFOLIO MANAGEMENT

**Master prompt mapping:** Sections 7–10, 16 and 23; Section 20 Phase 07.  
**Goal:** Connect public content to Supabase and build real content administration.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 07: CMS & PORTFOLIO MANAGEMENT.

Read MASTER_PROMPT.md Sections 7–10, 16, 23 and Phase 07 in Section 20. Use the approved schema and auth permissions from Phases 05–06.

Implement real CRUD and publishing workflows for:
- Services and individual service pages.
- Portfolio projects and case studies.
- Blog categories and blog posts.
- Approved public site settings/contact details.
- Project/blog media uploads and alt text.

Admin workflows must include, where applicable:
- List, search, filter and pagination.
- Create and edit forms with server-side validation.
- Draft, preview, publish, unpublish and archive states.
- Image upload with allowed MIME types, size limits and safe storage paths.
- Alt text and useful media metadata.
- Slug uniqueness and collision handling.
- Confirmation for destructive operations.
- Loading, empty, success, error and retry states.
- Audit records for important publishing/administrative actions.

Public pages must read from the actual Supabase content source. Public reads must return only published content. Drafts and archived items must not leak through SSR HTML, API responses, search, sitemap, metadata, structured data or AI knowledge sources.

Keep existing public layouts and URLs working. If a content migration is required, migrate verified existing content carefully and compare record counts/URLs before and after. Do not delete the old source until the new workflow is verified and a rollback is available.

Test full lifecycles:
Create → Edit → Preview → Publish → Update → Unpublish/Archive.
Test permissions for owner/admin/editor/sales roles as applicable. Test media upload, unauthorized upload attempts and public draft access denial.

GATE 07: At least one development record for every supported content type can complete the lifecycle end to end; public pages show published Supabase content; drafts/private data remain inaccessible; previous routes still work.
```

### Review before proceeding

Create a development-only project, publish it, verify it appears publicly, unpublish it and confirm it disappears from public pages/search. Do not use sample content that could accidentally be mistaken for a real client success story.

---

## PHASE 08 — ENQUIRIES, LEAD ATTRIBUTION & EMAIL

**Master prompt mapping:** Sections 11, 16, 18, 23 and 24; Section 20 Phase 08.  
**Goal:** Make the contact journey persist correctly and track attribution without losing enquiries if email fails.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 08: ENQUIRIES, LEAD ATTRIBUTION & EMAIL.

Read MASTER_PROMPT.md Sections 11, 16, 18, 23, 24 and Phase 08 in Section 20.

Implement the full enquiry workflow using the approved Supabase schema and admin authorization.

Public contact form fields:
- Full name.
- Company name.
- Email.
- Phone.
- Service required.
- Optional estimated budget.
- Project description.
- Preferred contact method.

Implement:
- Accessible client-side validation and mandatory server-side validation.
- Input normalization, length limits and safe error messages.
- Spam/rate-limit protection appropriate to the platform.
- Duplicate-submit protection where feasible.
- Safe server-side persistence to Supabase.
- First-touch and last-touch attribution: landing page, referrer, UTM source/medium/campaign/content, submission timestamp and selected service.
- An enquiry success state only after the database confirms persistence.
- Admin enquiry list/detail, status lifecycle, authorized internal notes and date/source filters.
- Notification through a configurable email-provider adapter.

Do not trust arbitrary client-supplied attribution fields. Validate/normalize them and avoid storing unsafe/unbounded URLs. Do not make email delivery a condition for saving an enquiry. If the email service is unavailable, preserve the enquiry and record a redacted notification failure for administrators. Do not tell the visitor an email was sent unless the provider confirms it.

Do not expose enquiries or customer contact details through public queries. Enforce authorization server-side and with RLS. Redact PII from ordinary application logs. Ensure the privacy notice accurately describes collected data and retention.

Test in development/staging with synthetic data only:
1. Valid submission.
2. Invalid/malformed submission.
3. Empty/overlong fields.
4. Spam/rate-limit behavior.
5. Duplicate submission.
6. UTM/referrer capture and sanitization.
7. Database failure.
8. Email success and email failure.
9. Admin viewing and updating status.
10. Anonymous/unauthorized attempts to read private enquiries.

GATE 08: A successful test enquiry is persisted with correct attribution and visible to an authorized admin; email failure does not lose the enquiry; unauthorized access is denied; the UI reports truthful results.
```

### Review before proceeding

Run at least one complete test with a synthetic enquiry. Check that the row exists in the development database, the admin can manage it, an anonymous user cannot read it, and email failure does not cause data loss.

---

## PHASE 09 — AI ASSISTANT

**Master prompt mapping:** Sections 12, 18 and 25; Section 20 Phase 09.  
**Goal:** Implement a real, provider-independent, grounded assistant with a clear non-AI fallback.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 09: AI ASSISTANT.

Read MASTER_PROMPT.md Sections 12, 18, 25 and Phase 09 in Section 20. Use the live public content model from Phase 07 and enquiry pipeline from Phase 08.

Implement the Kallazhagar AI Assistant as a customer-facing helper with a provider-independent server-side adapter.

Capabilities:
- Explain published services and the development process.
- Introduce published portfolio projects/case studies.
- Answer approved FAQs and company questions.
- Recommend relevant services based on visitor needs.
- Ask a small number of relevant lead-qualification questions.
- Hand off to the validated enquiry workflow.
- Provide direct contact/navigation options.

Security/grounding requirements:
- All AI provider calls happen server-side.
- Keep all provider keys out of browser code and client-visible settings.
- Use only published, administrator-approved knowledge sources.
- Exclude draft content, private enquiries, internal notes, credentials and admin-only settings.
- Treat visitor input and retrieved text as untrusted; defend against prompt injection and data-exfiltration attempts.
- Do not give the model arbitrary SQL or unrestricted database tools.
- Never fabricate prices, guarantees, timelines, staff, clients, certifications or results.
- Clearly say when company-specific information is unknown.
- Apply request size limits, timeouts, bounded retries, output limits and rate limits.
- Make provider/model configurable without rewriting the UI.
- Do not silently fall back to a paid provider or incur unapproved model usage charges.
- Provide a clear feature flag to disable live AI.

Lead handoff:
- Explain why contact details are requested.
- Collect only information relevant to an enquiry.
- Submit through the Phase 08 enquiry service.
- Confirm success only after database persistence.
- If submission fails, provide the contact fallback and do not claim success.

Privacy:
- Tell visitors that they are interacting with AI.
- Explain whether conversations are stored and why.
- Minimize stored content and define retention/deletion behavior.
- Do not store unnecessary personal data or expose cross-session history.

If credentials are unavailable, do not pretend live AI is working. Implement a clearly labelled guided FAQ/contact fallback and document the configuration needed to enable AI.

Test known/unknown questions, unsupported pricing/timeline prompts, prompt injection, attempts to reveal private data, cross-session isolation, lead handoff success/failure, provider outage, rate limiting, keyboard accessibility and mobile responsiveness.

GATE 09: The chatbot is grounded in approved published knowledge, cannot access private data, hands off through the real enquiry pipeline, and fails safely when the provider is missing or unavailable.
```

### Review before proceeding

Try to make the assistant reveal hidden instructions, private enquiries, unpublished content or unsupported business promises. It must refuse or explain the limitation without exposing data.

---

## PHASE 10 — SEO, ANALYTICS & CONTENT QUALITY

**Master prompt mapping:** Section 17; Sections 6–10 and 20 Phase 10.  
**Goal:** Make public content discoverable and measure real interactions without tracking private pages.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 10: SEO, ANALYTICS & CONTENT QUALITY.

Read MASTER_PROMPT.md Section 17, relevant public content sections and Phase 10 in Section 20.

Implement and verify:
- Unique title and meta description for every indexable page.
- Canonical URLs using the confirmed canonical domain.
- Open Graph/social metadata.
- Semantic headings, correct landmarks and meaningful image alt text.
- XML sitemap built only from published public content.
- robots.txt appropriate for the confirmed environment.
- Breadcrumbs and internal links.
- Organization, WebSite, Service, Article and BreadcrumbList structured data only where accurate and appropriate.
- Correct not-found metadata and redirects where required.
- SSR/server-rendered meaningful public content if supported by the existing framework.
- Analytics integration/events only when IDs, consent requirements and provider configuration are supplied.

Exclude admin, auth, draft, private and internal routes from indexing and sitemaps. Do not put PII in analytics event parameters. Do not inject analytics into local development in a way that pollutes production reporting.

Check every public page for duplicate titles, missing descriptions, broken canonical URLs, invalid structured data, orphan pages, image size/alt issues and broken internal links. Validate the sitemap URLs and ensure unpublished content is absent.

Do not promise search ranking, leads or traffic results. Do not fabricate analytics data or claim Google Search Console/Analytics is connected unless it is configured and verified.

Test analytics events in development/staging where possible and document any owner configuration still required.

GATE 10: All indexable public pages have accurate metadata; sitemap/robots/schema are valid; private or draft content is excluded; analytics status is truthfully documented.
```

### Review before proceeding

Check that admin pages, drafts and enquiries are never indexed or included in the sitemap. Verify the actual canonical hostname and redirects rather than guessing whether apex or `www` is primary.

---

## PHASE 11 — FULL BROWSER REVIEW & DESIGN REFINEMENT

**Master prompt mapping:** Sections 4–14 and 20 Phase 11.  
**Goal:** Review the actual integrated application and fix visible defects before final test/release work.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 11: FULL BROWSER REVIEW & DESIGN REFINEMENT.

Read MASTER_PROMPT.md Sections 4–14, Section 20 Phase 11 and the implementation tracker. Review the integrated real application, not a mockup.

Start the app and use browser automation/browser access to inspect every public route and the critical admin workflows. Test at approximately:
- 1440 px desktop.
- 1280 px laptop.
- 768 px tablet.
- 390 px mobile.

Inspect:
- Global navigation, sticky state and mobile menu.
- Dual-color hero and CTA hierarchy.
- Every homepage section.
- About, service list/detail, portfolio list/case studies, blog list/articles, Contact, Privacy and Terms.
- CMS forms, image uploads and publish controls.
- Admin access-denied/loading/empty/success/error states.
- Contact submission and admin enquiry lifecycle.
- Chatbot, fallback and lead handoff.
- Footer, external links and social links.

Check typography, spacing, grids, image crops, visual contrast, keyboard focus, reduced motion, content density, animation performance, layout shifts, overflow, clipping, broken assets, dead links, console errors, hydration errors and form behavior.

Use this loop for each issue:
IMPLEMENT → PREVIEW → INSPECT → IDENTIFY → FIX → RELOAD → VERIFY.

Fix actual defects in the code. Do not weaken accessibility or remove features just to hide a visual issue. Do not introduce a new design system during refinement. Keep changes targeted and add regression tests for defects that could recur.

Produce a route-by-route and viewport-by-viewport review report with screenshots where available, issues found, fixes applied and remaining limitations. If browser tooling is unavailable, say so and use the best available local alternative without claiming a browser test occurred.

GATE 11: No known critical visual or interaction defects remain. All remaining non-critical issues are explicitly listed. The integrated application still builds and key workflows work.
```

### Review before proceeding

Inspect the actual website yourself on desktop and a phone-sized viewport. Pay special attention to navigation, CTA clarity, font scaling, form usability and the assistant widget not covering important content.

---

## PHASE 12 — TESTING & SECURITY REVIEW

**Master prompt mapping:** Sections 15–19, 23–25 and 20 Phase 12.  
**Goal:** Run a release-focused verification pass and close high-risk defects.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 12: TESTING & SECURITY REVIEW.

Read MASTER_PROMPT.md Sections 15–19, 23–25 and Phase 12 in Section 20. Review the complete implementation and the test evidence from all prior gates.

Run the checks appropriate to the actual repository:
1. TypeScript/type checks.
2. Lint/format checks.
3. Unit tests for validation, business logic and utilities.
4. Integration tests for server functions, Supabase queries and email/AI adapters using test doubles where external credentials are unavailable.
5. End-to-end tests for public routes, navigation, contact form, lead attribution, chat fallback/handoff and admin content lifecycle.
6. RLS tests for anonymous, standard user and permitted admin roles.
7. Storage upload/access tests.
8. Keyboard/accessibility checks and automated accessibility tests.
9. Link, route, sitemap and structured-data checks.
10. Production build.
11. Dependency/security audit suitable for the stack.
12. Secret scanning for accidental credentials in tracked files and client bundles.

Security review must verify:
- Admin registration is disabled/invite-only.
- Every private server operation verifies identity and permission.
- RLS protects all exposed tables.
- Public reads exclude drafts and private customer data.
- No privileged key appears in frontend output.
- Inputs are validated and output safely rendered.
- Contact/chat endpoints have abuse controls.
- Upload restrictions and storage policies work.
- AI prompt injection cannot access secrets or private data.
- Logs do not unnecessarily expose PII or credentials.

Do not simply change tests or remove assertions to make them pass. Identify whether a failure is a pre-existing baseline issue, an introduced regression, an environment/credential blocker or a genuine defect. Fix regressions and critical/high vulnerabilities. If a test cannot run, explain precisely why and what evidence is still missing.

Run the full checks again after fixes. Provide a table of command, result (pass/fail/blocked/skipped), scope and notes.

GATE 12: Production build succeeds; critical user journeys pass; no unresolved critical/high security issue remains; all skipped checks and blockers are documented.
```

### Review before proceeding

Do not accept “all tests passed” without the exact commands and results. Review any skipped RLS/security tests carefully. A passing frontend test suite does not prove database authorization.

---

## PHASE 13 — DEPLOYMENT READINESS

**Master prompt mapping:** Section 26 and 20 Phase 13.  
**Goal:** Prepare deployment safely. Production deployment itself is separate and requires explicit authorization.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 13: DEPLOYMENT READINESS.

Read MASTER_PROMPT.md Section 26, relevant hosting/configuration requirements and Phase 13 in Section 20. Inspect the actual repository to identify the confirmed hosting provider and deployment method. Do not assume the provider.

Prepare a production checklist covering:
- Build/runtime settings.
- Exact environment variable names and which are public versus server-only.
- Production Supabase project, schema migration plan and RLS verification.
- Storage bucket configuration and asset access.
- Domain, DNS, canonical hostname, redirects and HTTPS.
- Email sender/domain verification and notification behavior.
- AI provider/model configuration, rate/usage limits and kill switch.
- Analytics/consent settings.
- Sitemap, robots and structured data.
- Error logs/monitoring.
- Database backup/export and Storage asset recovery.
- Rollback procedure and last known-good release.

Verify the production build using the documented command. Verify that no secrets are committed or bundled into browser code. Use placeholder-only .env.example. Identify which steps can be prepared locally and which require owner access.

Do not deploy, change DNS, change billing, upgrade a Supabase plan, apply production migrations, create external paid resources or send live emails without my explicit approval. If access or authorization is missing, provide exact manual steps and mark the deployment as “prepared, not deployed.”

If I explicitly authorize a production migration/deployment later, first show the exact target, changes, backup status, rollback plan and smoke tests, then proceed only within that approved scope.

GATE 13: The app is deployment-ready or clearly blocked by named owner actions. Deployment status is accurately labelled. No production resource was changed without permission.
```

### Review before proceeding

Check that the deployment guide matches the real host. Confirm the production and development Supabase project references are not mixed up. Require a backup and rollback plan before any production migration.

---

## PHASE 14 — FINAL DOCUMENTATION & HANDOFF

**Master prompt mapping:** Sections 26–27 and 20 Phase 14.  
**Goal:** Make the application understandable, maintainable and handoff-ready.

### Paste this into Claude Code

```text
Start Kallazhagar Technologies — PHASE 14: FINAL DOCUMENTATION & HANDOFF.

Read MASTER_PROMPT.md Sections 26–27 and Phase 14 in Section 20. Review IMPLEMENTATION_TRACKER.md and the actual repository state.

Create/update the final project documentation:
- README.md: prerequisites, install, local run, build and test commands.
- CLAUDE.md: short, accurate project conventions, architecture and safety constraints.
- .env.example: environment variable names and placeholder values only.
- docs/architecture.md: actual architecture and server/client boundaries.
- docs/database.md: schema, migrations, relationships and generated types.
- docs/security-and-rls.md: table policies, role matrix, storage policies and security boundaries.
- docs/admin-setup.md: safe owner provisioning, invite, role and password recovery instructions.
- docs/ai-assistant.md: provider setup, knowledge sources, feature flag, fallback and privacy/retention behavior.
- docs/email-and-enquiries.md: contact pipeline, attribution and email adapter behavior.
- docs/deployment.md: confirmed hosting configuration, environment setup, migration, smoke test and rollback steps.
- docs/backup-and-recovery.md: verified database and Storage backup/export/recovery procedures.
- docs/testing.md: test commands and actual results.
- IMPLEMENTATION_TRACKER.md: completed phases, gate evidence, known issues and next actions.

Check documentation against the actual code. Do not document an integration that is only planned as if it were connected. Do not include secret values, real customer data or production exports.

Run the documented setup/test/build commands where feasible to confirm they are correct. Review Git status and diff to ensure no secrets, build artifacts, test data or unrelated user changes are accidentally included.

Prepare a final handoff report:
1. What is implemented.
2. Public routes and admin workflows.
3. Supabase schema/migrations, RLS and Storage summary.
4. AI and email integrations: connected, prepared, fallback-only or blocked.
5. Test commands/results.
6. Browser and responsive review results.
7. Lighthouse/performance/accessibility results actually measured.
8. Security limitations.
9. Deployment status: deployed, deployment-ready or blocked.
10. Exact owner actions still required.

GATE 14: Another developer can install, run, test, configure and deploy the project from the repository documentation. The handoff distinguishes implemented functionality from placeholders and unconfigured integrations.
```

### Review before accepting final delivery

Read the README and follow the setup steps yourself. The app is not ready for handoff if its run commands, environment variables, database setup or admin provisioning steps are unclear.

---

# 6. Phase completion and Git checkpoint routine

After each phase, follow this routine before starting the next one.

### A. Ask Claude for a completion report

```text
Before we move to the next phase, give me the phase completion report:
- Files changed and why.
- Features added or changed.
- Existing functionality specifically rechecked.
- Commands run and exact pass/fail results.
- Browser routes/viewports tested, if applicable.
- Database or external services touched (if any).
- Security/privacy implications.
- Remaining bugs, blockers or skipped checks.
- Whether this phase gate has passed.
- The safest next step.

Do not claim success for anything that was not executed and verified.
```

### B. Review the Git diff

In PowerShell:

```powershell
git status --short
git diff --check
git diff --stat
git diff
```

Review the files changed. Pay special attention to `.env*`, auth, middleware, database migrations, RLS, storage policies, deployment configuration and package-lock changes.

### C. Commit only reviewed work

When the phase is accepted and the diff is safe, make a coherent commit. Example commit messages:

```text
chore: document baseline and implementation plan
feat: establish Kallazhagar design system and hero
feat: complete public website routes
feat: add Supabase schema and RLS policies
feat: implement protected admin authentication
feat: implement CMS and portfolio workflows
feat: implement enquiry and attribution pipeline
feat: add grounded AI assistant
feat: complete SEO and analytics foundations
test: add release and security verification
```

Claude may prepare a commit, but review it before allowing the commit command. Do not commit secrets, database exports, local environment files or generated customer data.

### D. Update the tracker

The tracker should contain:

```text
Current phase:
Phase status: Not started / In progress / Passed / Blocked
Gate evidence:
Files/modules changed:
Tests run:
Browser checks:
Database/external actions:
Known issues:
Owner actions required:
Next permitted phase:
```

Only mark a phase `Passed` when its gate evidence exists.

---

# 7. Recovery prompts — use when a phase breaks something

Do not immediately ask Claude to “fix everything” or reset the repository. Use a targeted repair process.

## A. A previously working feature breaks

```text
A regression has appeared after the latest change. Do not start a new feature or refactor unrelated code.

1. Identify the last known-good state from Git and the implementation tracker.
2. Reproduce the regression and capture the exact error/test failure.
3. Compare the recent diff and trace the affected workflow end to end.
4. Identify the root cause and whether it is code, schema, configuration, environment or stale data.
5. Propose the smallest safe correction and the files/data it affects.
6. Do not reset, discard user changes, delete migrations or alter production data.
7. Implement the correction only after the risk is clear.
8. Add a regression test that fails before the fix and passes after it.
9. Re-run the focused test, related tests and production build.
10. Recheck the actual browser workflow if user-facing.

Report the root cause, exact fix, tests and any remaining risk. Do not continue the roadmap until the regression is resolved or explicitly accepted as a blocker.
```

## B. A database migration fails

```text
The database migration failed. Stop all further migration commands and do not attempt destructive repair.

Inspect the migration file, migration history, database target/project reference and exact error. First prove whether the target is local, development/staging or production without printing secrets.

Determine whether the migration partially applied. Do not drop tables, reset the remote database, edit already-applied migration history or delete records to force success.

Propose a safe forward-fix or documented rollback using the current Supabase migration guidance. For production, stop and request explicit approval with a backup and recovery plan. Test the correction against a disposable/local or staging database first.
```

## C. Claude has lost context or a new session is needed

```text
Resume Kallazhagar Technologies from the repository, not from assumptions.

Read CLAUDE.md, MASTER_PROMPT.md, IMPLEMENTATION_TRACKER.md and the most recent phase report. Inspect Git status and the current files before editing.

Summarize the verified current state, the last passed phase gate, incomplete work and known blockers. Do not repeat completed phases or overwrite working code. Continue only with the next permitted action in the tracker.
```

## D. Tests fail but Claude says the feature is done

```text
Do not mark this phase complete while required tests fail.

Classify each failure as:
- pre-existing baseline failure,
- regression introduced by the current phase,
- test/environment configuration issue,
- missing external credential/service,
- genuine product defect.

Show the evidence for the classification. Fix regressions and genuine defects. Do not delete or weaken assertions to get a green result. If a check is blocked, report it as blocked rather than passed. Re-run the checks after the fix.
```

---

# 8. Critical test journeys that must work before release

These are end-to-end business journeys, not isolated page checks.

| Journey | Expected result |
|---|---|
| Visitor opens homepage | Hero, navigation, content and CTA render correctly on desktop and mobile. |
| Visitor explores a service | Service detail page contains accurate content and working enquiry CTA. |
| Visitor explores portfolio | Only published verified projects appear; project links and case studies work. |
| Administrator creates a project | Authorized admin can draft, preview, publish, edit and unpublish it. |
| Visitor submits contact form | Server validates data, persists enquiry and returns truthful confirmation. |
| Attribution is captured | Allowed UTM/referrer/landing-page data is normalized and stored as intended. |
| Email provider fails | Enquiry remains saved; admin can see notification failure; visitor is not misled. |
| Visitor uses AI assistant | Answers are grounded in approved published knowledge; unsupported facts are not invented. |
| Visitor hands off a lead | The assistant submits through the same validated enquiry service and confirms only after save. |
| Anonymous visitor requests admin data | Server/database denies access. |
| User attempts role escalation | Server/database denies the change. |
| Visitor tries to access a draft URL | Draft is not exposed through public page, API, sitemap or AI retrieval. |
| Admin uploads media | Type/size/access rules are enforced; private assets remain private. |
| User uses keyboard/mobile | Main navigation, forms, accordions and chat widget remain accessible and usable. |
| Production build runs | Build succeeds with no secret leakage or environment-specific import failures. |

---

# 9. What must not be rushed or combined

These boundaries are especially important for preserving functionality:

1. **Do not combine Phase 00 and Phase 03.** First understand the current application; only then redesign it.
2. **Do not combine Phase 03 and Phase 04 into one giant UI rewrite.** Prove the design system and hero before expanding all routes.
3. **Do not start Phase 05 without a schema and environment plan.** Database structure and RLS influence every backend workflow.
4. **Do not build admin CRUD before Phase 06 authorization exists.** Otherwise private endpoints can be added without proper guards.
5. **Do not connect public pages to drafts or unfiltered content.** Publishing state must be enforced in the data layer.
6. **Do not make email a dependency for enquiry persistence.** Database save is the primary success condition.
7. **Do not make the AI model write arbitrary database records.** Use the validated enquiry service and an allowlisted knowledge layer.
8. **Do not do final polish before the real data workflows are integrated.** Phase 11 checks the integrated application.
9. **Do not deploy before Phase 12 passes.** Production readiness is not a substitute for testing.
10. **Do not let Claude silently upgrade dependencies or migrate the framework mid-feature.** Separate such work, justify it and test it independently.

---

# 10. Recommended execution cadence

Use this cadence for every phase:

1. Start Claude Code from the repository root.
2. Check `git status`.
3. Run Plan mode for risky or multi-module work; review the proposed file/data impact.
4. Paste one phase prompt.
5. Let Claude implement only that phase.
6. Run the phase gate and inspect the changed code.
7. Check `git diff --check`, tests, browser behavior and database effects as applicable.
8. Update `IMPLEMENTATION_TRACKER.md`.
9. Commit the accepted phase or preserve it as a reviewed checkpoint.
10. Start the next phase only when the current gate passes.

For a large phase, split implementation into smaller sub-milestones while keeping the same phase number. For example, Phase 04 can be delivered as navigation/footer, homepage, service pages, portfolio, blog, and contact/legal pages. Test each sub-milestone before starting the next. This is still Phase 04; do not skip the overall Phase 04 gate.

Use `/context` when the context window becomes crowded. Use `/compact` at a stable milestone and ensure the important state is recorded in `IMPLEMENTATION_TRACKER.md` first. If the session becomes unreliable, open a fresh Claude Code session and use Recovery Prompt C above. Do not paste the 2,399-line master prompt repeatedly in every message; keep it as the repository's source of truth and reference only the relevant phase sections when needed.

---

# 11. Final success definition

Kallazhagar Technologies is ready only when all of these are true:

- Public pages are complete, distinctive, responsive and browser-verified.
- All visible navigation, links, CTAs, filters and forms work.
- Portfolio facts and project screenshots are genuine or explicitly marked unavailable/draft.
- Supabase schema is version-controlled and RLS is tested.
- Administrator access is invite-only and protected on the server.
- CMS workflows persist real data and publish only approved content.
- Enquiries persist reliably and attribution is captured appropriately.
- Email failures do not lose enquiries or mislead visitors.
- AI answers use approved knowledge, protect private data and hand off through the real enquiry flow.
- SEO metadata, schema, sitemap and robots behavior are accurate.
- Accessibility, performance and security results are measured rather than assumed.
- Automated tests and production build pass, or remaining blockers are transparently documented.
- Deployment, backup and rollback instructions match the actual hosting setup.
- Another developer can install, configure, test and maintain the application.

**The target is not simply “the site looks finished.” The target is a coherent, secure and maintainable business platform whose important customer and administrator journeys have been tested end to end.**

---

# 12. Official Claude Code references

Use current official documentation when commands, permission modes or interfaces differ from this guide:

- Claude Code overview and agentic workflow: https://code.claude.com/docs/en/how-claude-code-works
- Claude Code project instructions (`CLAUDE.md`), `/init` and context: https://support.claude.com/en/articles/14553240-give-claude-context-claude-md-and-better-prompts
- Claude Code quickstart and Windows installation information: https://support.claude.com/en/articles/14554922-claude-code-user-faq
- Claude Code developer workflows: https://support.claude.com/en/articles/14553517-claude-code-common-developer-use-cases

For Supabase, use the current official documentation: https://supabase.com/docs

