# Testing — Kallazhagar Technologies

## Test commands
- `npm run typecheck` — `tsc --noEmit`
- `npm run build` — typecheck + production Vite build
- `npm run test:run` — `vitest run`
- `npm run test` — `vitest` (watch)

## Current coverage
- Unit tests: `src/lib/seo.test.ts` — canonical URL building, JSON-LD, Organization/WebSite schemas (4 tests, passing)

## Gaps (noted blockers)
- ESLint not configured in repo (no lint command)
- No integration/e2e test suite installed. Adding `@testing-library/dom` + `@testing-library/react` + Playwright is blocked by a pre-existing vite/plugin-react dependency conflict (vite ^8 with @vitejs/plugin-react ^4). Resolving that conflict requires a dependency decision/approval.
- RLS tests, Storage tests, accessibility tests, and Playwright E2E not yet implemented.

## Recommended test matrix (per CLAUDE_CODE_PHASE_WISE_IMPLEMENTATION_GUIDE Phase 12)
- Anonymous visitor, authenticated non-admin, editor, sales, administrator, owner
- Public routes, navigation, contact form, attribution, chat fallback/handoff, admin content lifecycle
- Viewports: 1440, 1280, 768, 390 px; keyboard + reduced-motion
