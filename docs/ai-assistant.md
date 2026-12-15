# AI Assistant — Kallazhagar Technologies

## Overview
Customer-facing chat widget (`src/components/chat/ChatWidget.tsx`) with server-side provider adapter (`src/lib/ai/adapter.ts`, `POST /api/chat`).

## Configuration (server-only)
- `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL` — provider credentials, never in client
- `AI_ENABLED` — feature flag; set `false` to disable live AI (contact/FAQ fallback)
- Unconfigured → truthful fallback, no fabricated claims

## Grounding & safety
- All provider calls server-side; keys never reach browser
- Knowledge grounded in published services, portfolio projects, and blog posts only (server-fetched)
- Drafts, private enquiries, internal notes, credentials, and admin settings excluded
- System prompt forbids inventing prices/guarantees/timelines/staff/clients/certifications; directs quote requests to contact form
- Prompt-injection and data-exfiltration defenses; no arbitrary SQL/tools
- Visitor told they're chatting with AI; conversations may be stored; minimal retention

## Rate limiting & reliability
- `/api/chat` rate-limited (10/min per IP); 15s request timeout; bounded output
- Provider outage → safe fallback reply, no crash

## Lead handoff
- "Get a Quote" quick action navigates to `/contact` (Phase 08 enquiry pipeline)
- Assistant explains why contact details are requested and submits through the validated enquiry service

## Feature flag
Set `AI_ENABLED=false` to run in FAQ/contact fallback mode without provider credentials.
