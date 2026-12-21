import { Link } from 'react-router-dom';
import { Bolt, Facebook, Instagram, Linkedin, Mail, Phone } from 'lucide-react';

interface FooterProps {
  contact?: Record<string, string>;
  social?: Record<string, string>;
  projects?: Array<{ slug: string; title: string }>;
  footerText?: string;
}

const DEFAULT_CONTACT = {
  email: 'kallatech23@gmail.com',
  phone: '+91 98765 43210',
  whatsapp: '+91 98765 43210',
};

const DEFAULT_SOCIAL = {
  linkedin: 'https://www.linkedin.com',
  instagram: 'https://www.instagram.com',
  facebook: 'https://www.facebook.com',
};

export function Footer({ contact, social, projects, footerText }: FooterProps) {
  const c = { ...DEFAULT_CONTACT, ...(contact ?? {}) };
  const s = { ...DEFAULT_SOCIAL, ...(social ?? {}) };
  const text = footerText ?? '© 2026 Kallazhagar Technologies. All rights reserved.';

  const quickLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/portfolio', label: 'Portfolio' },
    { to: '/blog', label: 'Blog' },
    { to: '/contact', label: 'Contact' },
  ];
  const serviceLinks = ['Website Development', 'Custom Software', 'AI Automation', 'UI/UX Design', 'E-commerce', 'SEO'];

  return (
    <footer className="overflow-hidden bg-ink text-white">
      <div className="mx-auto max-w-7xl px-6 pt-20">
        <div className="grid gap-12 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-3" aria-label="Kallazhagar Technologies — home">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-volt text-ink">
                <Bolt className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="font-display text-xl font-bold tracking-tight">Kallazhagar Technologies</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Technology that moves your business forward — digital experiences, intelligent applications and
              business automation.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[c.email, c.phone].map((item) => (
                <span key={item} className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] text-white/70">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <nav className="md:col-span-2" aria-label="Quick links">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-volt">Explore</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              {quickLinks.map((l) => (
                <li key={l.label}><Link to={l.to} className="transition hover:text-white">{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-2" aria-label="Services">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-volt">Services</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              {serviceLinks.map((label) => (
                <li key={label}><Link to="/services" className="transition hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-volt">Work</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              {projects && projects.length > 0 ? (
                projects.slice(0, 5).map((p) => (
                  <li key={p.slug}><Link to={`/portfolio/${p.slug}`} className="transition hover:text-white">{p.title}</Link></li>
                ))
              ) : (
                <>
                  <li><Link to="/portfolio" className="transition hover:text-white">Kallazhagar Industries</Link></li>
                  <li><Link to="/portfolio" className="transition hover:text-white">Billing Management</Link></li>
                  <li><Link to="/portfolio" className="transition hover:text-white">Kalla Motors</Link></li>
                </>
              )}
            </ul>
            <div className="mt-6 flex gap-3">
              {s.linkedin ? <a href={s.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-volt hover:text-volt"><Linkedin className="h-4 w-4" /></a> : null}
              {s.instagram ? <a href={s.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-volt hover:text-volt"><Instagram className="h-4 w-4" /></a> : null}
              {s.facebook ? <a href={s.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-volt hover:text-volt"><Facebook className="h-4 w-4" /></a> : null}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-volt" /><a href={`mailto:${c.email}`} className="hover:text-white">{c.email}</a></span>
            <span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-volt" /><a href={`tel:${c.phone}`} className="hover:text-white">{c.phone}</a></span>
            <a href={`https://wa.me/${c.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link><span aria-hidden="true">·</span>
            <Link to="/terms-and-conditions" className="hover:text-white">Terms</Link><span aria-hidden="true">·</span>
            <Link to="/sitemap.xml" className="hover:text-white">Sitemap</Link><span aria-hidden="true">·</span>
            <span>{text}</span>
          </p>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none select-none px-2 pb-5 text-center font-display text-[12.5vw] font-extrabold leading-none tracking-tight text-white/[0.06]">
        KALLAZHAGAR
      </div>
    </footer>
  );
}
