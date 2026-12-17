-- Kallazhagar Technologies — Phase 05/16 storage buckets
-- Apply only to a non-production (development/staging) Supabase project.
-- Creates public site-assets bucket and private uploads bucket with RLS policies.

-- Enable storage extension if not already enabled
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('site-assets', 'site-assets', true, 52428800, ARRAY['image/png','image/jpeg','image/webp','image/svg+xml','video/mp4','video/webm']),
  ('project-media', 'project-media', false, 104857600, ARRAY['image/png','image/jpeg','image/webp','image/svg+xml','video/mp4','video/webm']),
  ('blog-media', 'blog-media', false, 52428800, ARRAY['image/png','image/jpeg','image/webp','image/svg+xml'])
on conflict (id) do nothing;

-- Public read for site-assets bucket
do $$ begin
  create policy "Public read site assets" on storage.objects
  for select to anon
  using (bucket_id = 'site-assets');
exception when duplicate_object then end $$;

-- Authenticated upload to project-media and blog-media (admin only via server)
do $$ begin
  create policy "Authenticated upload project media" on storage.objects
  for insert to authenticated
  with check (bucket_id in ('project-media','blog-media'));
exception when duplicate_object then end $$;

do $$ begin
  create policy "Authenticated read project media" on storage.objects
  for select to authenticated
  using (bucket_id in ('project-media','blog-media'));
exception when duplicate_object then end $$;

do $$ begin
  create policy "Authenticated update project media" on storage.objects
  for update to authenticated
  using (bucket_id in ('project-media','blog-media'));
exception when duplicate_object then end $$;

do $$ begin
  create policy "Authenticated delete project media" on storage.objects
  for delete to authenticated
  using (bucket_id in ('project-media','blog-media'));
exception when duplicate_object then end $$;

-- No public access to private buckets
do $$ begin
  create policy "No public read private buckets" on storage.objects
  for select to anon
  using (false);
exception when duplicate_object then end $$;
