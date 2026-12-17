import { useState, useEffect, useRef } from 'react';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { Mail, Phone } from 'lucide-react';

const inputStyle =
  'w-full px-4 py-3 text-sm font-sans text-white bg-white/5 border border-white/10 rounded-xl placeholder-slate-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all';

const labelStyle = (required: boolean) =>
  `block text-[10px] font-mono font-medium text-slate-400 mb-2 ${required ? 'text-indigo-400' : 'text-slate-500'}`;

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const [attribution, setAttribution] = useState<Record<string, string>>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [settings, setSettings] = useState<Record<string, unknown> | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const url = new URL(window.location.href);
    const attributionData: Record<string, string> = {
      landing_page: url.pathname,
      referrer_url: document.referrer || '',
    };
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((param) => {
      const value = url.searchParams.get(param);
      if (value) attributionData[param] = value;
    });
    setAttribution(attributionData);
  }, []);

  useEffect(() => {
    (async () => {
      const sb = await import('@/lib/supabase/client').then((m) => m.createClient());
      const { data, error } = await sb.from('site_settings').select('key, value');
      if (error || !data) return;
      const result: Record<string, unknown> = {};
      for (const row of data as Array<{ key: string; value: unknown }>) {
        result[row.key] = row.value;
      }
      setSettings(result);
    })();
  }, []);

  const contact = (settings?.contact as Record<string, string> | undefined) ?? {};
  const social = (settings?.social as Record<string, string> | undefined) ?? {};

  const email = contact.email || 'kallatech23@gmail.com';
  const phone = contact.phone || '6383713932';
  const whatsapp = contact.whatsapp || '6383713932';

  const buttonStyle =
    'inline-flex items-center justify-center gap-2 px-8 py-3 text-sm font-sans font-semibold text-white bg-indigo-600 border border-transparent rounded-xl hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071426] transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(98,91,255,0.35)]';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setError('');
    setFieldErrors({});
    try {
      const form = new FormData(e.currentTarget as HTMLFormElement);
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          company: form.get('company'),
          phone: form.get('phone'),
          service: form.get('service'),
          budget: form.get('budget'),
          description: form.get('description'),
          preferred_contact_method: form.get('contact_method'),
          attribution,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        if (json.errors && typeof json.errors === 'object') {
          setFieldErrors(json.errors as Record<string, string>);
        }
        throw new Error(json.error || 'Submission failed');
      }
      setStatus('success');
    } catch (err: any) {
      setStatus('error');
      setError(err.message || 'Submission failed');
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setError('');
    setFieldErrors({});
    formRef.current?.reset();
  };

  return (
    <div className="min-h-screen bg-navy text-white selection:bg-indigo-500/30">
      <PageSEO
        title="Contact Kallazhagar Technologies"
        description="Send us your project details and we will reply with next steps."
        path="/contact"
        type="website"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Contact', url: canonicalUrl('/contact') },
        ]}
      />
      <Nav />

      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7">
            <header className="mb-14">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-px h-3 bg-indigo-500"/>
                <span className="text-[10px] font-mono font-semibold text-indigo-400 tracking-wider">Contact</span>
                <span className="text-[10px] font-mono font-semibold text-white/60 tracking-tighter">·</span>
                <span className="text-[10px] font-mono font-semibold text-cyan-400 tracking-wider">Get in touch</span>
              </div>
              <div className="w-24 h-0.5 bg-indigo-500/40 mb-8"/>
              <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight leading-tight text-white mb-6">
                Send us your project details.
              </h1>
              <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-xl mb-8">
                We will reply with next steps through your preferred contact method.
              </p>
              <p className="text-[10px] font-mono text-slate-500 tracking-wider">
                Your enquiry is stored securely and used only to follow up on your project.
              </p>
            </header>

            {status === 'success' ? (
              <section className="p-10 rounded-2xl border border-white/10 bg-white/5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  </div>
                  <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-white">Thank you.</h2>
                </div>
                <p className="text-slate-300 mb-8 max-w-lg">
                  Your project enquiry has been submitted. We will follow up through your preferred contact method.
                </p>
                <button type="button" onClick={resetForm} className={buttonStyle}>
                  Send another enquiry
                </button>
              </section>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelStyle(true)}>
                      Full Name <span className="text-slate-600 font-normal">(required)</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      aria-describedby={fieldErrors.name ? 'name-error' : undefined}
                      className={inputStyle}
                    />
                    {fieldErrors.name && (
                      <p id="name-error" className="text-[10px] font-mono text-indigo-400 mt-2" role="alert">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className={labelStyle(true)}>
                      Email Address <span className="text-slate-600 font-normal">(required)</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                      className={inputStyle}
                    />
                    {fieldErrors.email && (
                      <p id="email-error" className="text-[10px] font-mono text-indigo-400 mt-2" role="alert">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className={labelStyle(false)}>
                    Company Name <span className="text-slate-600 font-normal">(optional)</span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    className={inputStyle}
                  />
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className={labelStyle(false)}>
                      Phone Number <span className="text-slate-600 font-normal">(optional)</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      className={inputStyle}
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className={labelStyle(true)}>
                      Service Required <span className="text-slate-600 font-normal">(required)</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      aria-describedby={fieldErrors.service ? 'service-error' : undefined}
                      className={inputStyle + ' cursor-pointer appearance-none'}
                    >
                      <option value="">Choose a service</option>
                      <option>Website Design & Development</option>
                      <option>Custom Web Applications</option>
                      <option>AI & Business Automation</option>
                      <option>UI/UX & Product Design</option>
                      <option>E-commerce & Digital Platforms</option>
                      <option>SEO & Digital Growth</option>
                    </select>
                    {fieldErrors.service && (
                      <p id="service-error" className="text-[10px] font-mono text-indigo-400 mt-2" role="alert">
                        {fieldErrors.service}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact_method" className={labelStyle(true)}>
                    Preferred Contact Method <span className="text-slate-600 font-normal">(required)</span>
                  </label>
                  <select
                    id="contact_method"
                    name="contact_method"
                    required
                    aria-describedby={fieldErrors.contact_method ? 'contact_method-error' : undefined}
                    className={inputStyle + ' cursor-pointer appearance-none'}
                  >
                    <option>Email</option>
                    <option>Phone</option>
                    <option>WhatsApp</option>
                  </select>
                  {fieldErrors.contact_method && (
                    <p id="contact_method-error" className="text-[10px] font-mono text-indigo-400 mt-2" role="alert">
                      {fieldErrors.contact_method}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="budget" className={labelStyle(false)}>
                    Estimated Budget <span className="text-slate-600 font-normal">(optional)</span>
                  </label>
                  <input
                    id="budget"
                    name="budget"
                    type="text"
                    placeholder="e.g. $5,000 - $10,000"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label htmlFor="description" className={labelStyle(true)}>
                    Project Description <span className="text-slate-600 font-normal">(required)</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    required
                    aria-describedby={fieldErrors.description ? 'description-error' : undefined}
                    className={inputStyle}
                  />
                  {fieldErrors.description && (
                    <p id="description-error" className="text-[10px] font-mono text-indigo-400 mt-2" role="alert">
                      {fieldErrors.description}
                    </p>
                  )}
                </div>

                {error && (
                  <p className="text-[10px] font-mono text-indigo-400" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" disabled={status === 'submitting'} className={buttonStyle}>
                  {status === 'submitting' ? 'Submitting…' : 'Submit Project Enquiry'}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <section className="p-8 rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_40px_rgba(98,91,255,0.12)]">
              <div className="flex items-center gap-2 mb-8">
                <span className="w-px h-3 bg-indigo-500"/>
                <span className="text-[10px] font-mono font-semibold text-indigo-400 tracking-wider">Contact us directly</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-white mb-6">
                Prefer to talk?
              </h2>
              <p className="text-slate-300 mb-8">Reach us by email, phone or WhatsApp.</p>
              <div className="space-y-5">
                <div className="flex items-center gap-4 px-6 py-4 rounded-xl border border-white/10 bg-white/5 group hover:border-indigo-500/40 transition-all duration-300">
                  <Mail className="w-5 h-5 text-slate-400 shrink-0 group-hover:text-indigo-400 transition" />
                  <div>
                    <p className="text-[10px] font-mono font-medium text-slate-500 tracking-wider">
                      Email
                    </p>
                    <a href={`mailto:${email}`} className="text-sm font-medium text-indigo-400 hover:text-cyan-400 transition">
                      {email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4 px-6 py-4 rounded-xl border border-white/10 bg-white/5 group hover:border-indigo-500/40 transition-all duration-300">
                  <Phone className="w-5 h-5 text-slate-400 shrink-0 group-hover:text-indigo-400 transition" />
                  <div>
                    <p className="text-[10px] font-mono font-medium text-slate-500 tracking-wider">
                      Phone
                    </p>
                    <a href={`tel:${phone}`} className="text-sm font-medium text-indigo-400 hover:text-cyan-400 transition">
                      {phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4 px-6 py-4 rounded-xl border border-white/10 bg-white/5 group hover:border-indigo-500/40 transition-all duration-300">
                  <Phone className="w-5 h-5 text-slate-400 shrink-0 group-hover:text-indigo-400 transition" />
                  <div>
                    <p className="text-[10px] font-mono font-medium text-slate-500 tracking-wider">
                      WhatsApp
                    </p>
                    <a
                      href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-indigo-400 hover:text-cyan-400 transition"
                    >
                      {whatsapp}
                    </a>
                  </div>
                </div>

                {Object.values(social).length > 0 && (
                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-4">
                    <p className="text-[10px] font-mono font-medium text-slate-500 tracking-wider mb-3">
                      Follow us
                    </p>
                    {social.linkedin && (
                      <a
                        href={social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-40 text-center px-4 py-3 text-xs font-mono text-indigo-400 rounded-xl border border-white/10 hover:border-indigo-500/50 hover:bg-white/5 hover:text-cyan-400 transition">
                        LinkedIn
                      </a>
                    )}
                    {social.instagram && (
                      <a
                        href={social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-40 text-center px-4 py-3 text-xs font-mono text-indigo-400 rounded-xl border border-white/10 hover:border-indigo-500/50 hover:bg-white/5 hover:text-cyan-400 transition">
                        Instagram
                      </a>
                    )}
                    {social.facebook && (
                      <a
                        href={social.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-40 text-center px-4 py-3 text-xs font-mono text-indigo-400 rounded-xl border border-white/10 hover:border-indigo-500/50 hover:bg-white/5 hover:text-cyan-400 transition">
                        Facebook
                      </a>
                    )}
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
