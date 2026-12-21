import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getSiteSettings, updateSiteSetting } from '@/lib/data';

type SettingsForm = {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  linkedin: string;
  instagram: string;
  facebook: string;
  footer_text: string;
};

const defaultForm: SettingsForm = {
  email: '',
  phone: '',
  whatsapp: '',
  address: '',
  linkedin: '',
  instagram: '',
  facebook: '',
  footer_text: '',
};

export default function Settings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState<SettingsForm>({ ...defaultForm });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const settings = await getSiteSettings();
      const contact = (settings.contact as Record<string, string> | undefined) ?? {};
      const social = (settings.social as Record<string, string> | undefined) ?? {};
      setForm({
        email: contact.email ?? '',
        phone: contact.phone ?? '',
        whatsapp: contact.whatsapp ?? '',
        address: contact.address ?? '',
        linkedin: social.linkedin ?? '',
        instagram: social.instagram ?? '',
        facebook: social.facebook ?? '',
        footer_text: String(settings.footer_text ?? ''),
      });
    } catch (err: any) {
      setError(err.message || 'Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      await updateSiteSetting('contact', {
        email: form.email,
        phone: form.phone,
        whatsapp: form.whatsapp,
        address: form.address,
      });
      await updateSiteSetting('social', {
        linkedin: form.linkedin,
        instagram: form.instagram,
        facebook: form.facebook,
      });
      await updateSiteSetting('footer_text', form.footer_text);
      setSuccess('Settings saved.');
    } catch (err: any) {
      setError(err.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-ink/10 border-t-lime-600"></div>
      </div>
    );
  }

  return (
    <section className="py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="eyebrow text-ink/50"><span className="h-px w-8 bg-ink" aria-hidden="true" /> Admin — Settings</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">Site Settings</h1>
            <p className="mt-2 text-slate-600">Manage public contact details, social links and footer text. No secrets are stored here.</p>
          </div>
          <Link to="/admin" className="btn-secondary">← Back to Dashboard</Link>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-900 text-sm font-medium">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 sm:p-8 rounded-3xl border border-ink/10 shadow-[0_24px_60px_rgba(5,11,20,0.06)]">
            <fieldset>
              <legend className="font-display text-xl font-bold tracking-tight text-ink mb-6">Contact Details</legend>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="input-label">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="hello@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="input-label">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label htmlFor="whatsapp" className="input-label">WhatsApp</label>
                  <input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    value={form.whatsapp}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label htmlFor="address" className="input-label">Business Address</label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    value={form.address}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Street, City, State, PIN"
                  />
                </div>
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-display text-xl font-bold tracking-tight text-ink mb-6">Social Links</legend>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="linkedin" className="input-label">LinkedIn</label>
                  <input
                    id="linkedin"
                    name="linkedin"
                    type="url"
                    value={form.linkedin}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="https://linkedin.com/company/..."
                  />
                </div>
                <div>
                  <label htmlFor="instagram" className="input-label">Instagram</label>
                  <input
                    id="instagram"
                    name="instagram"
                    type="url"
                    value={form.instagram}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="https://instagram.com/..."
                  />
                </div>
                <div>
                  <label htmlFor="facebook" className="input-label">Facebook</label>
                  <input
                    id="facebook"
                    name="facebook"
                    type="url"
                    value={form.facebook}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="https://facebook.com/..."
                  />
                </div>
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-display text-xl font-bold tracking-tight text-ink mb-6">Footer</legend>
              <div>
                <label htmlFor="footer_text" className="input-label">Footer Copyright Text</label>
                <input
                  id="footer_text"
                  name="footer_text"
                  type="text"
                  value={form.footer_text}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="© 2026 Kallazhagar Technologies."
                />
              </div>
            </fieldset>

            <div className="flex justify-end gap-4 pt-6 border-t border-border">
              <Link to="/admin" className="btn-secondary">Cancel</Link>
              <button type="submit" disabled={saving} className="btn-primary">
                {saving ? 'Saving…' : 'Save Settings'}
              </button>
            </div>
          </form>
        </div>
      </section>
  );
}
