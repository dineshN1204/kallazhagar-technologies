import { createClient } from './supabase/client';

type Service = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string | null;
  icon: string | null;
  challenges: string[] | null;
  scope_of_work: string | null;
  development_process: string[] | null;
  relevant_projects: string[] | null;
  faqs: Array<{ q: string; a: string }> | null;
  display_order: number;
  published: boolean;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
  published_at: string | null;
};

type Project = {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string | null;
  overview: string | null;
  business_context: string | null;
  scope_role: string | null;
  verified_features: string[] | null;
  verified_tech_stack: string[] | null;
  project_url: string | null;
  media: string[] | null;
  published: boolean;
  featured: boolean;
  display_order: number;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
  published_at: string | null;
};

type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  body: string | null;
  author_id: string | null;
  category_id: string | null;
  featured_image: string | null;
  alt_text: string | null;
  seo_title: string | null;
  seo_description: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export async function getPublishedServices(): Promise<Service[]> {
  const sb = createClient();
  const { data, error } = await sb
    .from('services')
    .select('*')
    .eq('published', true)
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: false });
  if (error || !data) return [];
  return data;
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const sb = createClient();
  const { data, error } = await sb
    .from('services')
    .select('id, title, slug, summary, content, icon, challenges, scope_of_work, development_process, relevant_projects, faqs, display_order, published, seo_title, seo_description, created_at, updated_at, published_at')
    .eq('slug', slug)
    .eq('published', true)
    .single();
  if (error || !data) return null;
  return data;
}

export async function getPublishedProjects(): Promise<Project[]> {
  const sb = createClient();
  const { data, error } = await sb
    .from('portfolio_projects')
    .select('*')
    .eq('published', true)
    .order('featured', { ascending: false })
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: false });
  if (error || !data) return [];
  return data;
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const sb = createClient();
  const { data, error } = await sb
    .from('portfolio_projects')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single();
  if (error || !data) return null;
  return data;
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const sb = createClient();
  const { data, error } = await sb
    .from('blog_posts')
    .select('*')
    .eq('published', true)
    .order('published_at', { ascending: false })
    .order('created_at', { ascending: false });
  if (error || !data) return [];
  return data;
}

export async function getSiteSettings(): Promise<Record<string, unknown>> {
  const sb = createClient();
  const { data, error } = await sb.from('site_settings').select('key, value');
  if (error || !data) return {};
  const result: Record<string, unknown> = {};
  for (const row of data as Array<{ key: string; value: unknown }>) {
    result[row.key] = row.value;
  }
  return result;
}

export async function getSiteSetting(key: string): Promise<unknown> {
  const sb = createClient();
  const { data, error } = await sb
    .from('site_settings')
    .select('value')
    .eq('key', key)
    .single();
  if (error || !data) return null;
  return (data as { value: unknown }).value;
}

export async function updateSiteSetting(key: string, value: unknown): Promise<void> {
  const sb = createClient();
  const { error } = await (sb as any)
    .from('site_settings')
    .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
  if (error) throw error;
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const sb = createClient();
  const { data, error } = await sb
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single();
  if (error || !data) return null;
  return data;
}
