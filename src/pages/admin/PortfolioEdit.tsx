import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { createClient } from '@/lib/supabase/client';

type PortfolioForm = {
  title: string;
  slug: string;
  category: string;
  summary: string;
  overview: string;
  business_context: string;
  scope_role: string;
  verified_features: string;
  verified_tech_stack: string;
  project_url: string;
  media: string;
  published: boolean;
  featured: boolean;
  display_order: number;
  seo_title: string;
  seo_description: string;
};

const categories = [
  'Websites',
  'Web Applications',
  'Business Systems',
  'Digital Platforms',
  'E-commerce',
  'Other',
];

export default function PortfolioEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isNew = id === 'new';
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState<PortfolioForm>({
    title: '',
    slug: '',
    category: 'Websites',
    summary: '',
    overview: '',
    business_context: '',
    scope_role: '',
    verified_features: '',
    verified_tech_stack: '',
    project_url: '',
    media: '',
    published: false,
    featured: false,
    display_order: 0,
    seo_title: '',
    seo_description: '',
  });

  const supabase = createClient();

  useEffect(() => {
    if (!isNew && id) {
      loadProject(id);
    } else {
      setLoading(false);
    }
  }, [id]);

  const loadProject = async (projectId: string) => {
    try {
      const { data, error } = await supabase
        .from('portfolio_projects')
        .select('*')
        .eq('id', projectId)
        .single();
      if (error) throw error;
      if (data) {
        const d = data as any;
        setForm({
          title: d.title || '',
          slug: d.slug || '',
          category: d.category || 'Websites',
          summary: d.summary || '',
          overview: d.overview || '',
          business_context: d.business_context || '',
          scope_role: d.scope_role || '',
          verified_features: Array.isArray(d.verified_features)
            ? d.verified_features.join('\n')
            : d.verified_features || '',
          verified_tech_stack: Array.isArray(d.verified_tech_stack)
            ? d.verified_tech_stack.join('\n')
            : d.verified_tech_stack || '',
          project_url: d.project_url || '',
          media: Array.isArray(d.media) ? d.media.join('\n') : d.media || '',
          published: d.published || false,
          featured: d.featured || false,
          display_order: d.display_order || 0,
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
      const payload = {
        ...form,
        verified_features: form.verified_features.split('\n').filter(Boolean),
        verified_tech_stack: form.verified_tech_stack.split('\n').filter(Boolean),
        media: form.media.split('\n').filter(Boolean),
      } as any;

      if (isNew) {
        const result = await (supabase as any)
          .from('portfolio_projects')
          .insert(payload)
          .select('id')
          .single();
        if (result.error) throw result.error;
        navigate(`/admin/portfolio/${result.data.id}`);
      } else {
        const result = await (supabase as any)
          .from('portfolio_projects')
          .update(payload)
          .eq('id', id);
        if (result.error) throw result.error;
      }
      navigate('/admin/portfolio');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: parseInt(e.target.value) || 0 }));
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
          <Link to="/admin/portfolio" className="font-display font-bold text-xl">Kallazhagar — Admin</Link>
          <div className="flex items-center gap-4 text-sm">
            <Link to="/admin" className="text-indigo-200 hover:text-white">Dashboard</Link>
            <Link to="/admin/portfolio" className="text-indigo-200 hover:text-white">Portfolio</Link>
          </div>
        </div>
      </nav>

      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-navy mb-2">
                {isNew ? 'Create New Project' : 'Edit Project'}
              </h1>
              <p className="text-slate-600">
                {isNew
                  ? 'Add a new portfolio project'
                  : 'Update project details and publishing status'}
              </p>
            </div>
            <Link to="/admin/portfolio" className="btn-secondary">
              ← Back to Portfolio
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
                    placeholder="e.g., Kallazhagar Industries"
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
                  <label htmlFor="category" className="input-label">Category *</label>
                  <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="input-field"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="display_order" className="input-label">Display Order</label>
                    <input
                      type="number"
                      id="display_order"
                      name="display_order"
                      value={form.display_order}
                      onChange={handleNumberChange}
                      className="input-field"
                      min="0"
                    />
                  </div>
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

            {/* Project URLs */}
            <fieldset>
              <legend className="text-lg font-semibold text-navy mb-6">Project Links</legend>
              <div className="space-y-4">
                <div>
                  <label htmlFor="project_url" className="input-label">Live Project URL</label>
                  <input
                    type="url"
                    id="project_url"
                    name="project_url"
                    value={form.project_url}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="https://example.com"
                  />
                </div>
              </div>
            </fieldset>

            {/* Content */}
            <fieldset>
              <legend className="text-lg font-semibold text-navy mb-6">Project Details</legend>
              <div className="space-y-4">
                <div>
                  <label htmlFor="summary" className="input-label">Short Summary</label>
                  <textarea
                    id="summary"
                    name="summary"
                    value={form.summary}
                    onChange={handleChange}
                    rows={3}
                    className="textarea-field"
                    placeholder="Brief description shown in portfolio cards..."
                  />
                </div>
                <div>
                  <label htmlFor="overview" className="input-label">Project Overview</label>
                  <textarea
                    id="overview"
                    name="overview"
                    value={form.overview}
                    onChange={handleChange}
                    rows={5}
                    className="textarea-field"
                    placeholder="Detailed overview of the project, client, and outcomes..."
                  />
                </div>
                <div>
                  <label htmlFor="business_context" className="input-label">Business Context</label>
                  <textarea
                    id="business_context"
                    name="business_context"
                    value={form.business_context}
                    onChange={handleChange}
                    rows={4}
                    className="textarea-field"
                    placeholder="Client background, industry, challenges faced..."
                  />
                </div>
                <div>
                  <label htmlFor="scope_role" className="input-label">Scope & Role</label>
                  <textarea
                    id="scope_role"
                    name="scope_role"
                    value={form.scope_role}
                    onChange={handleChange}
                    rows={4}
                    className="textarea-field"
                    placeholder="What was our role? What did we deliver?..."
                  />
                </div>
                <div>
                  <label htmlFor="verified_features" className="input-label">Verified Features (one per line)</label>
                  <textarea
                    id="verified_features"
                    name="verified_features"
                    value={form.verified_features}
                    onChange={handleChange}
                    rows={5}
                    className="textarea-field font-mono text-sm"
                    placeholder="Feature 1\nFeature 2\nFeature 3"
                  />
                </div>
                <div>
                  <label htmlFor="verified_tech_stack" className="input-label">Verified Technology Stack (one per line)</label>
                  <textarea
                    id="verified_tech_stack"
                    name="verified_tech_stack"
                    value={form.verified_tech_stack}
                    onChange={handleChange}
                    rows={4}
                    className="textarea-field font-mono text-sm"
                    placeholder="React\nTypeScript\nNode.js\nPostgreSQL"
                  />
                </div>
                <div>
                  <label htmlFor="media" className="input-label">Media URLs (one per line)</label>
                  <textarea
                    id="media"
                    name="media"
                    value={form.media}
                    onChange={handleChange}
                    rows={4}
                    className="textarea-field font-mono text-sm"
                    placeholder="https://example.com/screenshot1.png\nhttps://example.com/screenshot2.png"
                  />
                  <p className="text-caption text-muted-foreground mt-1">
                    Image/video URLs. Will be displayed in project gallery.
                  </p>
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
              <Link to="/admin/portfolio" className="btn-secondary">
                Cancel
              </Link>
              <button
                type="submit"
                disabled={saving}
                className="btn-primary"
              >
                {saving ? 'Saving…' : (isNew ? 'Create Project' : 'Save Changes')}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}