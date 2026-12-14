-- Run in Supabase SQL Editor for project yzjseutfgatrcobzrlhl (role: postgres)
grant usage on schema public to anon, authenticated, service_role;

grant select on services, blog_posts, portfolio_projects, blog_categories, site_settings to anon;
grant insert on enquiries, lead_attribution, chat_conversations, chat_messages to anon;

grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;

-- Verify
select grantee, table_name, privilege_type
from information_schema.table_privileges
where table_schema = 'public' and table_name = 'enquiries'
order by grantee;
