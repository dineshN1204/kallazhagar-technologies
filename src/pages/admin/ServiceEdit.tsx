import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { createClient } from '@/lib/supabase/client';

type ServiceForm = {
  title: string;
  slug: string;
  summary: string;
  content: string;
  icon: string;
  display_order: number;
  published: boolean;
  seo_title: string;
  seo_description: string;
};

export default function ServiceEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isNew = id === 'new';
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState<ServiceForm>({
    title: '',
    slug: '',
    summary: '',
    content: '',
    icon: '',
    display_order: 0,
    published: false,
    seo_title: '',
    seo_description: '',
  });

  const supabase = createClient();

  useEffect(() => {
    if (!isNew && id) {
      loadService(id);
    } else {
      setLoading(false);
    }
  }, [id]);

  const loadService = async (serviceId: string) => {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('id', serviceId)
        .single();
      if (error) throw error;
      if (data) {
        const d = data as any;
        setForm({
          title: d.title || '',
          slug: d.slug || '',
          summary: d.summary || '',
          content: d.content || '',
          icon: d.icon || '',
          display_order: d.display_order || 0,
          published: d.published || false,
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
          .from('services')
          .insert(payload)
          .select('id')
          .single();
        if (result.error) throw result.error;
        navigate(`/admin/services/${result.data.id}`);
      } else {
        const result = await (supabase as any)
          .from('services')
          .update(payload)
          .eq('id', id);
        if (result.error) throw result.error;
      }
      navigate('/admin/services');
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
          <Link to="/admin/services" className="font-display font-bold text-xl">Kallazhagar — Admin</Link>
          <div className="flex items-center gap-4 text-sm">
            <Link to="/admin" className="text-indigo-200 hover:text-white">Dashboard</Link>
            <Link to="/admin/services" className="text-indigo-200 hover:text-white">Services</Link>
          </div>
        </div>
      </nav>

      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-navy mb-2">
                {isNew ? 'Create New Service' : 'Edit Service'}
              </h1>
              <p className="text-slate-600">
                {isNew
                  ? 'Add a new service to the catalog'
                  : 'Update service details and publishing status'}
              </p>
            </div>
            <Link to="/admin/services" className="btn-secondary">
              ← Back to Services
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
                    placeholder="e.g., Website Design & Development"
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
                  <label htmlFor="icon" className="input-label">Icon (Lucide name)</label>
                  <input
                    type="text"
                    id="icon"
                    name="icon"
                    value={form.icon}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g., code, layout, rocket, sparkles"
                  />
                  <p className="text-caption text-muted-foreground mt-1">
                    Lucide React icon name. See <a href="https://lucide.dev/icons/" target="_blank" rel="noopener noreferrer" className="link-primary">lucide.dev/icons</a>.
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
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
                </div>
              </div>
            </fieldset>

            {/* Content */}
            <fieldset>
              <legend className="text-lg font-semibold text-navy mb-6">Content</legend>
              <div className="space-y-4">
                <div>
                  <label htmlFor="summary" className="input-label">Summary</label>
                  <textarea
                    id="summary"
                    name="summary"
                    value={form.summary}
                    onChange={handleChange}
                    rows={3}
                    className="textarea-field"
                    placeholder="Brief description shown in service cards..."
                  />
                </div>
                <div>
                  <label htmlFor="content" className="input-label">Full Content (Markdown supported)</label>
                  <textarea
                    id="content"
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    rows={12}
                    className="textarea-field font-mono text-sm"
                    placeholder="Full service description with features, process, technology approach..."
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
              <Link to="/admin/services" className="btn-secondary">
                Cancel
              </Link>
              <button
                type="submit"
                disabled={saving}
                className="btn-primary"
              >
                {saving ? 'Saving…' : (isNew ? 'Create Service' : 'Save Changes')}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}