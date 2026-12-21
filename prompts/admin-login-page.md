# Master Prompt — Admin Login Page Component: Kallazhagar Technologies

Target route: `/auth/login` (registered in `src/App.tsx`). Admin area guard: `AdminLayout` redirects unauthenticated / non-admin users to `/auth/login` (`src/App.tsx:58-59`). After sign-in, navigate to `/admin`.

## 01. Project Overview

Product: invite-only admin sign-in page for Kallazhagar Technologies CMS (content, enquiries, settings management). It is an authentication page, not a marketing page. Security first: a hidden frontend route is not authorization (MASTER_PROMPT.md execution contract). Existing `src/pages/auth/Login.tsx` already implements: email/password form via `useAuth` (`signIn` → Supabase `signInWithPassword`), redirect to `/admin` on success, error display, password toggle, loading state, "No public registration. Contact the owner to be invited.", video background (CloudFront MP4), navy theme, left brand visual + right glass form panel. Rebuild it as component-based code under `src/components/auth/` while preserving behavior and visual design.

Existing facts: `src/context/AuthContext.tsx` (`useAuth`: `user`, `loading`, `signIn(email, password)`, `signOut`, `isAdmin()`); auth checks role via `/api/auth/role` with bearer token; `Login.tsx` imports `Link`, `useNavigate` from react-router-dom, `useAuth` from `@/context/AuthContext`, lucide icons (`ArrowRight`, `Lock`, `Eye`, `EyeOff`).

## 02. Research Findings

Reference: existing `src/pages/auth/Login.tsx` is the source of truth for visuals and behavior (do not downgrade it). MASTER_PROMPT.md security rule: enforce access control on server and in database; hidden frontend route is not authorization. Brand colors (MASTER_PROMPT.md §4): navy `#071426`, indigo `#625BFF`, cyan `#35D7E8`.

Sources: local `src/pages/auth/Login.tsx`, `src/context/AuthContext.tsx`, `src/App.tsx`. No external references required.

## 03. Creative Direction

Visual: `bg-navy` full screen, optional video background (`https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_084718_72a17915-4964-4059-afcd-22d59399b72e.mp4`, poster `/images/login-poster.jpg`, `opacity-30`, `object-cover`), navy gradient overlay (`linear-gradient(135deg,#071426_0%,#0a1f36_50%,#1a1a3a_100%)`). Layout: `max-w-5xl grid lg:grid-cols-2 gap-0`, left brand visual hidden on mobile (`hidden lg:block`), right glass form panel (`bg-background min-h-[600px] p-8 lg:p-16`). Typography: `font-display`, headline "Admin Sign In", `K<span className="text-accent">k</span>allazhagar Technologies` logo link. Components: `.input-field`, `.input-label`, `.btn-primary` from `src/index.css`. Icons lucide-react. Accent: `#625BFF`; cyan `#35D7E8` for highlights.

## 04. Page Architecture

Route `/auth/login`. Shell `src/pages/auth/Login.tsx` (rewrite, keep route path): `LoginForm` component + page-level layout (video background, overlays, left brand visual, right form panel).

Components under `src/components/auth/`:
1. `LoginForm.tsx` — controlled email/password form, toggle visibility, submit handler, error banner, loading state.
2. `LoginBrandPanel.tsx` — left visual: logo, headline, support paragraph, "Invite-only access" / "Secure admin panel" badges, stats grid (06 Services, 50+ Projects, 12 Industries), scroll cue.
3. `LoginPageShell.tsx` (or inline in page) — video, overlays, grid container.

Keep `Nav`/`Footer` OUT of this page (auth pages are standalone). Do not render `ChatWidget` here (App already renders it globally — verify it doesn't overlap the login form; if it does, scope it out via `ChatWidget` visibility logic — confirm with user).

## 05. UI/UX Specification

Form:
- Label "Email Address" (`.input-label`), input `type="email"`, required, autoComplete `email`, placeholder `admin@kallazhagar.com`, `.input-field`, `disabled={loading}`.
- Label "Password", input `type={showPassword ? 'text' : 'password'}`, required, autoComplete `current-password`, `.input-field pr-12`, toggle button (`Eye`/`EyeOff`, `aria-label`, `type="button"`).
- Submit button `.btn-primary w-full justify-center gap-2`, text "Sign in" / "Signing in…", `disabled={loading}`, `ArrowRight` icon.
- Error banner: `mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2`, `Lock` icon + `error` message. Show only when `error` non-empty.
- Below form: "No public registration. Contact the owner to be invited." (`text-xs text-center text-muted-foreground`), "Back to site" link (`text-accent`, `ArrowRight -rotate-90`) → `/`.

Left panel (lg only): logo link, h1 "Technology That Moves Your Business Forward." (second line gradient "Forward."), support paragraph, two badges (`Invite-only access` `bg-white/5`; `Secure admin panel` `bg-accent/10 border-accent/20`), stats grid (3 cards `p-4 rounded-xl bg-white/5 border border-white/10`: big number + label), scroll indicator.

Behavior:
- On submit: `setLoading(true)`, `setError('')`, `await signIn(email, password)`, on success `navigate('/admin')`, on failure `setError(err.message || 'Login failed')`, finally `setLoading(false)`.
- Generic failure message — never reveal whether email exists.
- Password toggle updates `showPassword` and aria-label ("Hide password"/"Show password").
- Loading: inputs disabled, button shows "Signing in…".

Loading state: button disabled + label change. Empty: N/A. Success: redirect to `/admin`. Error: banner + form stays.

## 06. Signature Experience

The glass login panel over the navy video background — premium, focused, no distractions. The sign-in flow: submit → Supabase → role check → redirect to `/admin`. Error recovery: clearable banner, retry without re-entering password (fields stay filled).

## 07. Animation / Interaction System

CSS transitions only (existing `.btn-primary` active scale, focus-visible ring). Password toggle: instant state change, icon swap. Error banner: appears on failed submit (no animation required; slide-in via CSS acceptable). No Motion for React needed here. `prefers-reduced-motion` respected globally via `src/index.css`.

## 08. Assets

Poster image `/images/login-poster.jpg` (verify it exists in `public/`; if missing, remove `poster` attr or replace with CSS-only background — confirm with user). Video: existing CloudFront MP4 (external URL — confirm continued availability or replace with CSS background). Icons: lucide-react (`ArrowRight`, `Lock`, `Eye`, `EyeOff`). No `` content images. Fonts via existing Google Fonts link.

## 09. Technical Architecture

Stack: React 19, TypeScript ~5.6, React Router DOM v7, Tailwind CSS, Supabase JS ^2.47 (`@/lib/supabase/client` via AuthContext), Zod (optional client-side validation — existing code has none; adding zod schema is recommended but optional).

Files:
- `src/pages/auth/Login.tsx` — page shell: background, overlays, grid, `LoginForm`, brand panel. No Nav/Footer.
- `src/components/auth/LoginForm.tsx` — form state + submit + error + loading.
- `src/components/auth/LoginBrandPanel.tsx` — left visual content.
- Validation (optional): `src/components/auth/login.schema.ts` (Zod: email `.email()`, password min 8).

Types: `SignInParams` `{ email: string; password: string }`; form state typed; no `any`.

Security wiring: `signIn` from `useAuth` (Supabase `signInWithPassword`); `AuthContext` handles session + role load; `AdminLayout` guards `/admin` routes (`!user || !isAdmin()` → `/auth/login`).

## 10. Functional Requirements

- Email and password required; HTML5 validation + `required` attribute.
- Submit calls `signIn(email, password)`; success → `navigate('/admin', { replace: true })` recommended.
- Failure → error banner with generic message ("Login failed" or server message), loading stops.
- Password visibility toggle works; aria-label updates.
- Loading disables inputs + button; "Signing in…" label.
- "Back to site" → `/`. "No public registration" note present.
- No public registration: do not add a signup link or form (invite-only).
- Accessibility: labels bound via `htmlFor`/`id`, `aria-label` on toggle button, `aria-describedby` optional linking error banner to inputs, focus-visible rings.
- After login, `AdminLayout` enforces `isAdmin()` (owner/administrator roles) — server-side role via `/api/auth/role`.

## 11. Responsive / Adaptive Design

- Mobile: single column (`grid-cols-1`), brand panel hidden (`hidden lg:block`), form panel full width (`p-8`), video background covers.
- Desktop (`lg`): two equal columns `grid lg:grid-cols-2 gap-0`, brand panel `min-h-[600px]`, form `p-16` centered in `min-h-[600px]`.
- Form max-width `max-w-md`; touch targets ≥ 44px; inputs readable on small screens (`px-4 py-3.5`).
- No horizontal scroll; video `object-cover` covers without distortion.

## 12. SEO & Discoverability

Not applicable — internal auth route (`/auth/login`). Add `<title>` via `PageSEO` or document title "Admin Sign In — Kallazhagar Technologies", `noindex` not required but acceptable; keep out of sitemap (no link from Footer/Nav). If `PageSEO` is used: path `/auth/login`, type `website`. Mark this section "adapted: not applicable — internal route" if the user prefers no SEO component on auth pages.

## 13. Performance

- Static shell, no data fetch on mount (auth happens on submit only).
- Video background: `poster` to avoid blank first paint; `playsInline muted loop autoPlay`; `opacity-30` to reduce visual weight. If video fails to load, page must still render (video tag failure is non-fatal).
- No heavy JS; form is small.
- Target: interactive < 1.5s on 4G; verify in browser preview.

## 14. Security

- Authentication via Supabase `signInWithPassword` through `useAuth`; never implement custom password checks.
- Browser-side Supabase anon key only (already in `src/lib/supabase/client`); no service-role key in frontend.
- Generic error messages only ("Login failed") — do not enumerate users.
- `autoComplete="email"` / `autoComplete="current-password"` for password manager support; `required` attributes.
- No passwords in logs, console, localStorage, or URLs.
- Hidden route ≠ authorization: `/admin` routes guarded by `AdminLayout` + `isAdmin()`; role loaded server-side via `/api/auth/role` with bearer token.
- After sign-out, redirect to `/auth/login` (existing `AdminNav` behavior).
- No production credentials in code or bundles (hard rule).

## 15. Implementation Plan

Phase 1 — Component split. Create `src/components/auth/LoginForm.tsx` and `LoginBrandPanel.tsx` from current `src/pages/auth/Login.tsx`; slim page shell to background + grid + components. Done: `npm run build` passes; login renders identically; sign-in success → `/admin`; failure → banner.
Phase 2 — Validation + hardening (optional). Add Zod client-side schema; link error banner to inputs via `aria-describedby`; verify `poster` image exists in `public/`. Done: schema validates before submit; missing poster handled gracefully.
Phase 3 — Test. Vitest: form submit calls `signIn`, error mapping, disabled-while-loading, redirect on success (mock `useAuth`/`navigate`). Playwright: fill credentials, submit, error on bad credentials (mock API), password toggle. Done: tests green.
Phase 4 — Browser verify. Desktop + mobile visual check; confirm `ChatWidget` (rendered globally in `App.tsx`) does not obstruct the login form — if it does, scope `ChatWidget` off auth routes (confirm with user first).

Before starting Phase 1: confirm whether `ChatWidget` should be hidden on `/auth/login`, and whether the CloudFront video/poster are stable assets or should be replaced with CSS-only background.

## 16. Quality Assurance

Tests: Vitest + `@testing-library/react` — submit triggers `signIn` with form values; invalid creds show error banner; loading disables controls; toggle switches input type; success navigates to `/admin`. Playwright E2E — full submit flow with mocked Supabase/auth, mobile layout, password toggle. Accessibility: label/input association, focus rings, contrast on navy (`#071426` bg vs white/indigo text), no keyboard traps. Acceptance: build + tests pass; browser preview inspected on desktop and mobile; invite-only behavior preserved (no signup path).

ASSUMPTIONS & DECISIONS (user may veto):
- Keep existing CloudFront video background and `/images/login-poster.jpg` poster.
- `ChatWidget` stays globally rendered (App-level) unless user says otherwise.
- No signup/registration UI (invite-only).
- Keep `navigate('/admin')` on success (existing behavior).

USER TO CONFIRM:
1. Hide `ChatWidget` on `/auth/login` (it is rendered globally in `App.tsx`)?
2. Replace CloudFront video + poster with CSS-only background (assets may be external/unstable)?
3. Add Zod client-side validation schema in this phase or defer?

Known Gaps: none blocking.