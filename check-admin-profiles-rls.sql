-- Run in Supabase SQL Editor to check current RLS policies
select * from pg_policies where tablename = 'admin_profiles';

-- Check if RLS is enabled
select relname, relrowsecurity from pg_class where relname = 'admin_profiles';

-- Check if the user exists in admin_profiles
select * from admin_profiles where id = 'b5e24633-cd85-4623-b3a6-a0a83916d980';

-- Check if the user exists in auth.users
select id, email, created_at from auth.users where id = 'b5e24633-cd85-4623-b3a6-a0a83916d980';