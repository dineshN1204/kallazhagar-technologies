-- Run in Supabase SQL Editor for project yzjseutfgatrcobzrlhl
-- Must be run as the table owner (typically postgres)

grant usage on schema public to anon, authenticated, service_role;

-- anon: read published content only
grant select on services, blog_posts, portfolio_projects, blog_categories, site_settings to anon;

-- anon: controlled insert via public forms (RLS policies enforce the rules)
grant insert on enquiries, lead_attribution, chat_conversations, chat_messages to anon;

-- service_role: full access for server-side admin operations (bypasses RLS)
grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;

-- Verify grants
select grantee, table_name, privilege_type
from information_schema.table_privileges
where table_schema = 'public'
order by grantee, table_name;
