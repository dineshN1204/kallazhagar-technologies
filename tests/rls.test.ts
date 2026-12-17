import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

function migrationSql(file: string): string {
  return readFileSync(`supabase/migrations/${file}`, 'utf-8');
}

describe('RLS policies', () => {
  const initial = migrationSql('001_initial.sql');

  it('enables RLS on every exposed table', () => {
    const tables = [
      'site_settings', 'services', 'blog_categories', 'blog_posts',
      'portfolio_projects', 'enquiries', 'lead_attribution', 'admin_profiles',
      'chat_conversations', 'chat_messages', 'audit_logs',
    ];
    for (const table of tables) {
      expect(initial).toContain(`alter table ${table} enable row level security`);
    }
  });

  it('defaults to deny for public read on private tables', () => {
    expect(initial).toContain('create policy "No public read enquiries" on enquiries for select to anon using (false)');
    expect(initial).toContain('create policy "No public read lead attribution" on lead_attribution for select to anon using (false)');
    expect(initial).toContain('create policy "No public read chat conversations" on chat_conversations for select to anon using (false)');
    expect(initial).toContain('create policy "No public read chat messages" on chat_messages for select to anon using (false)');
    expect(initial).toContain('create policy "No public read admin profiles" on admin_profiles for select to anon using (false)');
    expect(initial).toContain('create policy "No public read audit logs" on audit_logs for select to anon using (false)');
  });

  it('allows public read of published content only', () => {
    expect(initial).toContain('create policy "Public read published services" on services for select to anon using (published)');
    expect(initial).toContain('create policy "Public read published blog posts" on blog_posts for select to anon using (published)');
    expect(initial).toContain('create policy "Public read published portfolio projects" on portfolio_projects for select to anon using (published)');
  });

  it('allows anonymous insert for enquiries, attribution and chat', () => {
    expect(initial).toContain('create policy "Anonymous insert enquiries" on enquiries for insert to anon with check (true)');
    expect(initial).toContain('create policy "Anonymous insert lead attribution" on lead_attribution for insert to anon with check (true)');
    expect(initial).toContain('create policy "Anonymous insert chat conversations" on chat_conversations for insert to anon with check (true)');
    expect(initial).toContain('create policy "Anonymous insert chat messages" on chat_messages for insert to anon with check (true)');
  });

  it('has storage bucket policies in migration 003', () => {
    const storage = migrationSql('003_storage_buckets.sql');
    expect(storage).toContain('insert into storage.buckets');
    expect(storage).toContain('site-assets');
    expect(storage).toContain('project-media');
    expect(storage).toContain('blog-media');
    expect(storage).toContain('Public read site assets');
    expect(storage).toContain('No public read private buckets');
  });

  it('has check constraint on enquiry status values', () => {
    expect(initial).toContain("check (status in ('new','reviewing','contacted','qualified','proposal_sent','won','lost','spam','archived'))");
  });

  it('has unique slug constraints', () => {
    expect(initial).toContain('slug text unique not null');
  });

  it('has foreign keys with deliberate ON DELETE behavior', () => {
    expect(initial).toContain('references auth.users(id) on delete cascade');
    expect(initial).toContain('references blog_categories(id)');
    expect(initial).toContain('on delete cascade');
  });
});
