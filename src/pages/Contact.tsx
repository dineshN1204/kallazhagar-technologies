import { useState, useEffect, useRef } from 'react';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { ArrowRight, Check, ChevronDown, Mail, MessageCircle, Phone } from 'lucide-react';
import { PageHero, Reveal } from '@/components/ui/page';

const inputStyle =
  'w-full px-5 py-3.5 text-sm font-sans text-ink bg-background border border-ink/15 rounded-2xl placeholder:text-slate-400 outline-none transition focus:border-ink focus:ring-2 focus:ring-volt disabled:bg-muted disabled:cursor-not-allowed';

const labelStyle = (required: boolean) =>
  `block text-[11px] font-mono font-semibold uppercase tracking-[0.18em] mb-2.5 ${required ? 'text-ink' : 'text-slate-500'}`;

const fieldErrorStyle = 'text-[11px] font-mono text-red-600 mt-2';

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
      if (!sb) return;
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

  const directContacts = [
    { label: 'Email', value: email, href: `mailto:${email}`, icon: Mail, external: false },
    { label: 'Phone', value: phone, href: `tel:${phone}`, icon: Phone, external: false },
    { label: 'WhatsApp', value: whatsapp, href: `https://wa.me/${whatsapp.replace(/\D/g, '')}`, icon: MessageCircle, external: true },
  ];

  const socialLinks = [
    { label: 'LinkedIn', href: social.linkedin },
    { label: 'Instagram', href: social.instagram },
    { label: 'Facebook', href: social.facebook },
  ].filter((s) => Boolean(s.href));

  return (
    <div className="min-h-screen bg-background text-foreground">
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

      <PageHero
        eyebrow="Contact — Get in touch"
        title="Send us your project"
        accent="details."
        sub="We will reply with next steps through your preferred contact method."
      >
        <div className="rounded-3xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-md">
          <p className="eyebrow text-volt">
            <span className="h-px w-8 bg-volt" aria-hidden="true" /> Contact us directly
          </p>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white">Prefer to talk?</h2>
          <p className="mt-2 text-sm text-white/55">Reach us by email, phone or WhatsApp.</p>
          <ul className="mt-6 space-y-3">
            {directContacts.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition hover:border-volt/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
                >
                  <c.icon className="h-5 w-5 shrink-0 text-volt" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">{c.label}</span>
                    <span className="block truncate text-sm font-medium text-white group-hover:text-volt">{c.value}</span>
                  </span>
                  <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-white/35 transition group-hover:translate-x-0.5 group-hover:text-volt" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          {socialLinks.length > 0 && (
            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">Follow us</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70 transition hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </PageHero>

      <main className="mx-auto max-w-3xl px-6 pb-24 pt-14 lg:pb-32">
        <Reveal>
          {status === 'success' ? (
            <section className="rounded-3xl border border-ink/10 bg-white p-10 text-center shadow-[0_30px_70px_rgba(5,11,20,0.10)]" aria-live="polite">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-volt text-ink shadow-[0_14px_36px_rgba(203,251,69,0.4)]">
                <Check className="h-7 w-7" strokeWidth={3} aria-hidden="true" />
              </span>
              <p aria-hidden="true" className="mt-5 rotate-[-2deg] font-hand text-2xl text-lime-700">got it — thank you!</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">Thank you.</h2>
              <p className="mx-auto mt-4 max-w-lg leading-relaxed text-slate-600">
                Your project enquiry has been submitted. We will follow up through your preferred contact method.
              </p>
              <button type="button" onClick={resetForm} className="btn-primary mt-8">
                Send another enquiry <ArrowRight className="h-4 w-4" />
              </button>
            </section>
          ) : (
            <section aria-labelledby="enquiry-heading" className="rounded-3xl border border-ink/10 bg-white p-7 shadow-[0_30px_70px_rgba(5,11,20,0.08)] sm:p-10">
              <p className="eyebrow text-ink/50">
                <span className="h-px w-8 bg-ink" aria-hidden="true" /> Project enquiry
              </p>
              <h2 id="enquiry-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-ink">
                Tell us about your <span className="font-serifit font-normal italic text-lime-700">project.</span>
              </h2>

              <form ref={formRef} onSubmit={handleSubmit} className="mt-9 space-y-7" noValidate={false}>
                <div className="grid gap-7 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelStyle(true)}>
                      Full Name <span className="font-normal normal-case tracking-normal text-slate-400">(required)</span>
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
                      <p id="name-error" className={fieldErrorStyle} role="alert">{fieldErrors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className={labelStyle(true)}>
                      Email Address <span className="font-normal normal-case tracking-normal text-slate-400">(required)</span>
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
                      <p id="email-error" className={fieldErrorStyle} role="alert">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className={labelStyle(false)}>
                    Company Name <span className="font-normal normal-case tracking-normal text-slate-400">(optional)</span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    className={inputStyle}
                  />
                </div>

                <div className="grid gap-7 md:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className={labelStyle(false)}>
                      Phone Number <span className="font-normal normal-case tracking-normal text-slate-400">(optional)</span>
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
                      Service Required <span className="font-normal normal-case tracking-normal text-slate-400">(required)</span>
                    </label>
                    <div className="relative">
                      <select
                        id="service"
                        name="service"
                        required
                        aria-describedby={fieldErrors.service ? 'service-error' : undefined}
                        className={inputStyle + ' cursor-pointer appearance-none pr-12'}
                      >
                        <option value="">Choose a service</option>
                        <option>Website Design & Development</option>
                        <option>Custom Web Applications</option>
                        <option>AI & Business Automation</option>
                        <option>UI/UX & Product Design</option>
                        <option>E-commerce & Digital Platforms</option>
                        <option>SEO & Digital Growth</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                    </div>
                    {fieldErrors.service && (
                      <p id="service-error" className={fieldErrorStyle} role="alert">{fieldErrors.service}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact_method" className={labelStyle(true)}>
                    Preferred Contact Method <span className="font-normal normal-case tracking-normal text-slate-400">(required)</span>
                  </label>
                  <div className="relative">
                    <select
                      id="contact_method"
                      name="contact_method"
                      required
                      aria-describedby={fieldErrors.contact_method ? 'contact_method-error' : undefined}
                      className={inputStyle + ' cursor-pointer appearance-none pr-12'}
                    >
                      <option>Email</option>
                      <option>Phone</option>
                      <option>WhatsApp</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                  </div>
                  {fieldErrors.contact_method && (
                    <p id="contact_method-error" className={fieldErrorStyle} role="alert">{fieldErrors.contact_method}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="budget" className={labelStyle(false)}>
                    Estimated Budget <span className="font-normal normal-case tracking-normal text-slate-400">(optional)</span>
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
                    Project Description <span className="font-normal normal-case tracking-normal text-slate-400">(required)</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    required
                    aria-describedby={fieldErrors.description ? 'description-error' : undefined}
                    className={inputStyle + ' resize-y'}
                  />
                  {fieldErrors.description && (
                    <p id="description-error" className={fieldErrorStyle} role="alert">{fieldErrors.description}</p>
                  )}
                </div>

                {error && (
                  <p className="rounded-2xl border border-red-200 bg-red-50 px-5 py-3.5 font-mono text-xs text-red-700" role="alert">{error}</p>
                )}

                <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full disabled:bg-volt disabled:opacity-80">
                  {status === 'submitting' ? 'Submitting…' : 'Submit Project Enquiry'}
                  {status !== 'submitting' ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
                </button>
                <p className="text-center font-mono text-[11px] leading-relaxed tracking-wider text-slate-400">
                  Your enquiry is stored securely and used only to follow up on your project.
                </p>
              </form>
            </section>
          )}
        </Reveal>
      </main>

      <Footer contact={contact} social={social} />
    </div>
  );
}
