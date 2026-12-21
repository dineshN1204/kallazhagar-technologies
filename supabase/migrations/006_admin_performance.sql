-- Kallazhagar Technologies — admin performance indexes
-- Phase 08: query optimization for admin dashboard
-- Apply only to a non-production (development/staging) Supabase project.

-- Enquiries: status + created_at for dashboard stats & listing
create index if not exists idx_enquiries_status_created_at on enquiries(status, created_at desc);

-- Enquiries: for filtered listing with search
create index if not exists idx_enquiries_search on enquiries using gin (
  (setweight(to_tsvector('english', coalesce(name, '')), 'A') ||
   setweight(to_tsvector('english', coalesce(email, '')), 'B') ||
   setweight(to_tsvector('english', coalesce(company, '')), 'B') ||
   setweight(to_tsvector('english', coalesce(service, '')), 'C'))
);

-- Lead attribution: join with enquiries for stats
create index if not exists idx_lead_attribution_utm_source on lead_attribution(utm_source);

-- Services / Portfolio / Blog: published + created_at for counts
create index if not exists idx_services_published_created on services(published, created_at desc);
create index if not exists idx_portfolio_published_created on portfolio_projects(published, created_at desc);
create index if not exists idx_blog_posts_published_created on blog_posts(published, created_at desc);

-- Audit logs: recent activity by created_at desc
create index if not exists idx_audit_logs_created_at_desc on audit_logs(created_at desc);

-- Admin profiles: role lookup by id
create index if not exists idx_admin_profiles_role on admin_profiles(role);

-- Enquiries: assigned_to for sales role filtering
create index if not exists idx_enquiries_assigned_to on enquiries(assigned_to);

-- Lead attribution: enquiry_id for join
create index if not exists idx_lead_attribution_enquiry_id on lead_attribution(enquiry_id);

-- Updated_at trigger already exists from migration 001; no action needed.
