-- Kallazhagar Technologies — initial schema
-- Phase 05: Supabase Foundation & Data Model
-- Apply only to a non-production (development/staging) Supabase project.
-- Never run against production without explicit authorization and a backup/rollback plan.

-- enable extensions
create extension if not exists pgcrypto;

-- site_settings: non-secret public configuration only
create table site_settings (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  value jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

-- services
create table services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  summary text,
  content text,
  icon text,
  display_order integer not null default 0,
  published boolean not null default false,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

-- blog_categories
create table blog_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  created_at timestamptz not null default now()
);

-- blog_posts
create table blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  body text,
  author_id uuid references auth.users(id),
  category_id uuid references blog_categories(id),
  featured_image text,
  alt_text text,
  seo_title text,
  seo_description text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- portfolio_projects
create table portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text not null,
  summary text,
  overview text,
  business_context text,
  scope_role text,
  verified_features text[],
  verified_tech_stack text[],
  project_url text,
  media text[],
  published boolean not null default false,
  featured boolean not null default false,
  display_order integer not null default 0,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

-- enquiries
create table enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  email text not null,
  phone text,
  service text,
  budget text,
  description text,
  preferred_contact_method text,
  status text not null default 'new' check (status in ('new','reviewing','contacted','qualified','proposal_sent','won','lost','spam','archived')),
  assigned_to uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz
);

-- lead_attribution (one per enquiry)
create table lead_attribution (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid unique not null references enquiries(id) on delete cascade,
  landing_page text,
  referrer_url text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  captured_at timestamptz not null default now()
);

-- admin_profiles
create table admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'editor' check (role in ('owner','administrator','editor','sales')),
  full_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- chat_conversations
create table chat_conversations (
  id uuid primary key default gen_random_uuid(),
  session_id text unique not null,
  visitor_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- chat_messages
create table chat_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references chat_conversations(id) on delete cascade,
  role text not null check (role in ('user','assistant','system')),
  content text not null,
  created_at timestamptz not null default now()
);

-- audit_logs
create table audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id),
  action text not null,
  target_type text,
  target_id text,
  summary text,
  created_at timestamptz not null default now()
);

-- indexes
create index idx_services_slug on services(slug);
create index idx_services_published on services(published);
create index idx_blog_posts_slug on blog_posts(slug);
create index idx_blog_posts_published on blog_posts(published);
create index idx_portfolio_projects_slug on portfolio_projects(slug);
create index idx_portfolio_projects_published on portfolio_projects(published);
create index idx_enquiries_status on enquiries(status);
create index idx_enquiries_created_at on enquiries(created_at);
create index idx_lead_attribution_enquiry on lead_attribution(enquiry_id);
create index idx_chat_messages_conversation on chat_messages(conversation_id);
create index idx_audit_logs_created_at on audit_logs(created_at);

-- updated_at triggers
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

do $$
declare
  t text;
begin
  for t in select unnest(array['site_settings','services','blog_categories','blog_posts','portfolio_projects','enquiries','admin_profiles','chat_conversations']) loop
    execute format('create trigger update_%I_updated_at before update on %I for each row execute function update_updated_at_column()', t, t);
  end loop;
end $$;

-- Row Level Security: enable on all exposed tables
alter table site_settings enable row level security;
alter table services enable row level security;
alter table blog_categories enable row level security;
alter table blog_posts enable row level security;
alter table portfolio_projects enable row level security;
alter table enquiries enable row level security;
alter table lead_attribution enable row level security;
alter table admin_profiles enable row level security;
alter table chat_conversations enable row level security;
alter table chat_messages enable row level security;
alter table audit_logs enable row level security;

-- Public read: published content only
create policy "Public read published services" on services for select to anon using (published);
create policy "Public read published blog posts" on blog_posts for select to anon using (published);
create policy "Public read published portfolio projects" on portfolio_projects for select to anon using (published);
create policy "Public read categories" on blog_categories for select to anon;
create policy "Public read site settings" on site_settings for select to anon;

-- Enquiries: anonymous insert via controlled form workflow only; no public read
create policy "Anonymous insert enquiries" on enquiries for insert to anon with check (true);
create policy "No public read enquiries" on enquiries for select to anon using (false);

-- Lead attribution: anonymous insert only
create policy "Anonymous insert lead attribution" on lead_attribution for insert to anon with check (true);
create policy "No public read lead attribution" on lead_attribution for select to anon using (false);

-- Chat: anonymous insert for visitor messages; no public read
create policy "Anonymous insert chat conversations" on chat_conversations for insert to anon with check (true);
create policy "Anonymous insert chat messages" on chat_messages for insert to anon with check (true);
create policy "No public read chat conversations" on chat_conversations for select to anon using (false);
create policy "No public read chat messages" on chat_messages for select to anon using (false);

-- Admin profiles: no public read; owners/admins manage
create policy "No public read admin profiles" on admin_profiles for select to anon using (false);

-- Audit logs: no public access
create policy "No public read audit logs" on audit_logs for select to anon using (false);

-- Table-level privileges for anon/authenticated roles
grant usage on schema public to anon, authenticated;
grant select on services, blog_posts, portfolio_projects, blog_categories, site_settings to anon;
grant insert on enquiries, lead_attribution, chat_conversations, chat_messages to anon;

-- Authenticated (non-admin): read published content only (covered by anon policies above)
-- Authenticated users cannot write except via the controlled form/chat insert policies above.

-- Admin role policies (owners/administrators/editors) are enforced server-side in Phase 06/07;
-- RLS here defaults to deny for authenticated non-service operations unless a policy grants access.
