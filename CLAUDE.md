# Kallazhagar Technologies

This repository implements Kallazhagar Technologies and is governed by `MASTER_PROMPT.md` (product specification) and `CLAUDE_CODE_PHASE_WISE_IMPLEMENTATION_GUIDE.md` (Phase 00 → Phase 14 roadmap).

## Stack (greenfield, per Section 15 of MASTER_PROMPT.md)
- React 19 + TypeScript + React Router DOM v7
- Tailwind CSS v4
- Motion for React
- Supabase: Auth, PostgreSQL, Storage (client-side anon key; server-side service-role key only where required)
- Zod validation
- Vitest + Playwright

## Hard rules
- Preserve existing functionality, architecture, user changes and deployment configuration.
- Never perform destructive Git, database, storage, DNS, billing or deployment actions without explicit approval.
- Never use production credentials or production data for local tests.
- Never expose secrets in source code, browser bundles, logs, screenshots or Git.
- Every feature must include loading, empty, success and error states.
- Every meaningful change must be tested before completion.
- Use the actual browser-rendered application for visual verification.
- Do not claim an integration, test, deployment or feature is complete unless verified.
- Supabase is the selected backend platform. Do not add Neon or a second database.
- Do not silently migrate the framework or replace working infrastructure.
- Do not incur paid service usage, upgrade a plan or deploy to production without explicit approval.

Read `MASTER_PROMPT.md` for full product requirements; run one phase prompt at a time from the phase guide.
