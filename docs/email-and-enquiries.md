# Email & Enquiries — Kallazhagar Technologies

## Contact form (public `/contact`)
Fields: name, email, company, phone, service, budget, description, preferred_contact_method.

## Flow
1. Browser captures first-touch attribution (landing page, referrer, UTM tags) — treated as untrusted
2. Client POSTs to `/api/contact`
3. Server: Zod validation → rate limit (5/min per IP) → duplicate-submit check (same email + description within 1 hour)
4. Enquiry persisted to Supabase `enquiries` table — **this is the success condition**
5. `lead_attribution` row inserted (landing page, referrer, UTM)
6. Resend email notification (best-effort; failure does NOT lose the enquiry)
7. Client shown success only after DB confirms persistence

## Email adapter
- `src/lib/email/resend.ts` — server-only, uses `RESEND_API_KEY` + `RESEND_FROM`
- Recipient: `RESEND_TO`
- Resend domain verification + sender signature: owner action

## Admin enquiry management
- `GET /api/enquiries` — list with status/date/search filters + pagination (authenticated admins)
- `PATCH /api/enquiries/:id` — update status + internal_notes (authenticated admins)
- Admin UI: `/admin/enquiries` (list, filters, status lifecycle, internal notes)

## Privacy
- Enquiries not exposed publicly; RLS denies anonymous/authenticated reads
- PII redacted from ordinary logs
- Privacy notice describes collected data and retention
