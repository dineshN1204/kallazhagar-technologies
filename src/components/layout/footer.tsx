import { Link } from 'react-router-dom';
import { Mail, Phone, Linkedin, Instagram, Facebook } from 'lucide-react';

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

  return (
    <footer className="border-t border-border bg-background">
      <div className="section-container">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="font-display font-bold text-2xl text-foreground tracking-tight">
              K<span className="text-accent">k</span>allazhagar Technologies
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mt-4 max-w-sm">
              Technology that moves your business forward.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-6">Quick Links</h4>
            <ul className="text-sm text-muted-foreground space-y-3">
              <li><Link to="/" className="hover:text-accent transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-accent transition">About</Link></li>
              <li><Link to="/services" className="hover:text-accent transition">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-accent transition">Portfolio</Link></li>
              <li><Link to="/blog" className="hover:text-accent transition">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-6">Services</h4>
            <ul className="text-sm text-muted-foreground space-y-3">
              <li><Link to="/services" className="hover:text-accent transition">Website Development</Link></li>
              <li><Link to="/services" className="hover:text-accent transition">Custom Software</Link></li>
              <li><Link to="/services" className="hover:text-accent transition">AI Automation</Link></li>
              <li><Link to="/services" className="hover:text-accent transition">UI/UX Design</Link></li>
              <li><Link to="/services" className="hover:text-accent transition">E-commerce</Link></li>
              <li><Link to="/services" className="hover:text-accent transition">SEO</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-6">Portfolio</h4>
            <ul className="text-sm text-muted-foreground space-y-3">
              {projects && projects.length > 0 ? (
                projects.map((p) => (
                  <li key={p.slug}><Link to={`/portfolio/${p.slug}`} className="hover:text-accent transition">{p.title}</Link></li>
                ))
              ) : (
                <>
                  <li><Link to="/portfolio" className="hover:text-accent transition">Kallazhagar Industries</Link></li>
                  <li><Link to="/portfolio" className="hover:text-accent transition">Billing Management</Link></li>
                  <li><Link to="/portfolio" className="hover:text-accent transition">Kalla Motors</Link></li>
                </>
              )}
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-12 border-t border-border pt-8">
          <div>
            <h4 className="font-semibold text-foreground mb-6">Contact</h4>
            <p className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
              <Mail className="w-3 h-3 text-accent"/> <a href={`mailto:${c.email}`} className="hover:text-accent transition">{c.email}</a>
            </p>
            <p className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
              <Phone className="w-3 h-3 text-accent"/> <a href={`tel:${c.phone}`} className="hover:text-accent transition">{c.phone}</a>
            </p>
            <p className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
              <Phone className="w-3 h-3 text-accent"/> <a href={`https://wa.me/${c.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">{c.whatsapp}</a>
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-6">Follow</h4>
            <p className="text-xs text-muted-foreground mb-3">
              {(s.linkedin ? 'LinkedIn · ' : '')}{(s.instagram ? 'Instagram · ' : '')}{(s.facebook ? 'Facebook' : '')}{(s.linkedin || s.instagram || s.facebook ? '' : 'LinkedIn · Instagram · Facebook')}
            </p>
            <div className="flex gap-3">
              {s.linkedin ? (
                <a href={s.linkedin} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition">
                  <Linkedin className="w-4 h-4"/>
                </a>
              ) : null}
              {s.instagram ? (
                <a href={s.instagram} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition">
                  <Instagram className="w-4 h-4"/>
                </a>
              ) : null}
              {s.facebook ? (
                <a href={s.facebook} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition">
                  <Facebook className="w-4 h-4"/>
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 mt-8">
          <p className="text-xs text-muted-foreground text-center">
            <Link to="/privacy-policy" className="hover:text-accent transition">Privacy Policy</Link> ·
            <Link to="/terms-and-conditions" className="hover:text-accent transition">Terms and Conditions</Link> ·
            <Link to="/sitemap.xml" className="hover:text-accent transition">Sitemap</Link> ·
            <span>{text}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
