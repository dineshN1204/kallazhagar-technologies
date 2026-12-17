-- Run in Supabase SQL Editor
-- Allow authenticated users to read their own admin_profiles row
create policy "Users can read own admin profile" on admin_profiles
  for select to authenticated
  using (auth.uid() = id);

-- Also allow service_role full access (for server-side)
create policy "Service role full access admin_profiles" on admin_profiles
  for all to service_role
  using (true);