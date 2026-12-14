-- Run in Supabase SQL Editor for project yzjseutfgatrcobzrlhl
grant usage on schema public to anon, authenticated;
grant select on services, blog_posts, portfolio_projects, blog_categories, site_settings to anon;
grant insert on enquiries, lead_attribution, chat_conversations, chat_messages to anon;
