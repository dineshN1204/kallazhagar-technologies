import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { createClient } from '@/lib/supabase/client';

type BlogForm = {
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  category_id: string;
  featured_image: string;
  alt_text: string;
  published: boolean;
  featured: boolean;
  seo_title: string;
  seo_description: string;
};

export default function BlogEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isNew = id === 'new';
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [form, setForm] = useState<BlogForm>({
    title: '',
    slug: '',
    excerpt: '',
    body: '',
    category_id: '',
    featured_image: '',
    alt_text: '',
    published: false,
    featured: false,
    seo_title: '',
    seo_description: '',
  });

  const supabase = createClient();

  useEffect(() => {
    loadCategories();
    if (!isNew && id) {
      loadArticle(id);
    } else {
      setLoading(false);
    }
  }, [id]);

  const loadCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('blog_categories')
        .select('id, name')
        .order('name');
      if (error) throw error;
      setCategories(data || []);
    } catch (err: any) {
      console.error('Failed to load categories:', err);
    }
  };

  const loadArticle = async (articleId: string) => {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('id', articleId)
        .single();
      if (error) throw error;
      if (data) {
        const d = data as any;
        setForm({
          title: d.title || '',
          slug: d.slug || '',
          excerpt: d.excerpt || '',
          body: d.body || '',
          category_id: d.category_id || '',
          featured_image: d.featured_image || '',
          alt_text: d.alt_text || '',
          published: d.published || false,
          featured: d.featured || false,
          seo_title: d.seo_title || '',
          seo_description: d.seo_description || '',
        });
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const payload = { ...form } as any;

      if (isNew) {
        const result = await (supabase as any)
          .from('blog_posts')
          .insert(payload)
          .select('id')
          .single();
        if (result.error) throw result.error;
        navigate(`/admin/blog/${result.data.id}`);
      } else {
        const result = await (supabase as any)
          .from('blog_posts')
          .update(payload)
          .eq('id', id);
        if (result.error) throw result.error;
      }
      navigate('/admin/blog');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBooleanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.checked }));
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setForm(prev => ({
      ...prev,
      title: value,
      slug: generateSlug(value),
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-navy text-white">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/admin/blog" className="font-display font-bold text-xl">Kallazhagar — Admin</Link>
          <div className="flex items-center gap-4 text-sm">
            <Link to="/admin" className="text-indigo-200 hover:text-white">Dashboard</Link>
            <Link to="/admin/blog" className="text-indigo-200 hover:text-white">Blog</Link>
          </div>
        </div>
      </nav>

      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-navy mb-2">
                {isNew ? 'Create New Article' : 'Edit Article'}
              </h1>
              <p className="text-slate-600">
                {isNew
                  ? 'Write and publish a new blog article'
                  : 'Update article content and publishing status'}
              </p>
            </div>
            <Link to="/admin/blog" className="btn-secondary">
              ← Back to Blog
            </Link>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-2xl border border-slate-200">
            {/* Basic Info */}
            <fieldset>
              <legend className="text-lg font-semibold text-navy mb-6">Basic Information</legend>
              <div className="space-y-4">
                <div>
                  <label htmlFor="title" className="input-label">Title *</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={form.title}
                    onChange={handleTitleChange}
                    required
                    className="input-field"
                    placeholder="e.g., Digital Transformation for Manufacturing"
                  />
                </div>
                <div>
                  <label htmlFor="slug" className="input-label">Slug *</label>
                  <input
                    type="text"
                    id="slug"
                    name="slug"
                    value={form.slug}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="auto-generated from title"
                  />
                  <p className="text-caption text-muted-foreground mt-1">
                    URL-friendly identifier. Auto-generated from title.
                  </p>
                </div>
                <div>
                  <label htmlFor="category_id" className="input-label">Category *</label>
                  <select
                    id="category_id"
                    name="category_id"
                    value={form.category_id}
                    onChange={handleChange}
                    required
                    className="input-field"
                  >
                    <option value="">Select a category</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        name="published"
                        checked={form.published}
                        onChange={handleBooleanChange}
                        className="w-4 h-4 rounded border-border text-accent focus:ring-ring"
                      />
                      <span className="text-sm font-medium text-slate-700">Published</span>
                    </label>
                  </div>
                  <div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        name="featured"
                        checked={form.featured}
                        onChange={handleBooleanChange}
                        className="w-4 h-4 rounded border-border text-accent focus:ring-ring"
                      />
                      <span className="text-sm font-medium text-slate-700">Featured</span>
                    </label>
                  </div>
                </div>
              </div>
            </fieldset>

            {/* Content */}
            <fieldset>
              <legend className="text-lg font-semibold text-navy mb-6">Article Content</legend>
              <div className="space-y-4">
                <div>
                  <label htmlFor="excerpt" className="input-label">Excerpt</label>
                  <textarea
                    id="excerpt"
                    name="excerpt"
                    value={form.excerpt}
                    onChange={handleChange}
                    rows={3}
                    className="textarea-field"
                    placeholder="Brief summary shown in blog listings and SEO..."
                    maxLength={300}
                  />
                </div>
                <div>
                  <label htmlFor="body" className="input-label">Body (Markdown supported)</label>
                  <textarea
                    id="body"
                    name="body"
                    value={form.body}
                    onChange={handleChange}
                    rows={20}
                    className="textarea-field font-mono text-sm"
                    placeholder="Write your article content here using Markdown..."
                  />
                </div>
              </div>
            </fieldset>

            {/* Featured Image */}
            <fieldset>
              <legend className="text-lg font-semibold text-navy mb-6">Featured Image</legend>
              <div className="space-y-4">
                <div>
                  <label htmlFor="featured_image" className="input-label">Featured Image URL</label>
                  <input
                    type="url"
                    id="featured_image"
                    name="featured_image"
                    value={form.featured_image}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="https://example.com/image.png"
                  />
                </div>
                <div>
                  <label htmlFor="alt_text" className="input-label">Alt Text</label>
                  <input
                    type="text"
                    id="alt_text"
                    name="alt_text"
                    value={form.alt_text}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Describe the image for accessibility and SEO"
                  />
                </div>
              </div>
            </fieldset>

            {/* SEO */}
            <fieldset>
              <legend className="text-lg font-semibold text-navy mb-6">SEO</legend>
              <div className="space-y-4">
                <div>
                  <label htmlFor="seo_title" className="input-label">SEO Title</label>
                  <input
                    type="text"
                    id="seo_title"
                    name="seo_title"
                    value={form.seo_title}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Custom page title for search results (max 60 chars)"
                    maxLength={60}
                  />
                </div>
                <div>
                  <label htmlFor="seo_description" className="input-label">SEO Description</label>
                  <textarea
                    id="seo_description"
                    name="seo_description"
                    value={form.seo_description}
                    onChange={handleChange}
                    rows={3}
                    className="textarea-field"
                    placeholder="Meta description for search results (max 160 chars)"
                    maxLength={160}
                  />
                </div>
              </div>
            </fieldset>

            {/* Actions */}
            <div className="flex justify-end gap-4 pt-6 border-t border-border">
              <Link to="/admin/blog" className="btn-secondary">
                Cancel
              </Link>
              <button
                type="submit"
                disabled={saving}
                className="btn-primary"
              >
                {saving ? 'Saving…' : (isNew ? 'Create Article' : 'Save Changes')}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}