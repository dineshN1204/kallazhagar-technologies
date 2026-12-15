-- Kallazhagar Technologies — Phase 06/08 additions
-- Apply only to a non-production (development/staging) Supabase project.
-- Additive change: internal notes column on enquiries for admin use.

alter table enquiries add column if not exists internal_notes text;

comment on column enquiries.internal_notes is 'Admin-only internal notes on an enquiry. Never exposed publicly.';
