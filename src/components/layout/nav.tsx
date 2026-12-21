import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const handleLinkClick = () => setOpen(false);
  const isActive = (href: string) => location.pathname === href;

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md relative">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between relative z-10">
        <Link to="/" className="font-display font-bold text-2xl text-foreground tracking-tight">
          <span className="text-accent">K</span>allazhagar <span className="text-accent">T</span>echnologies
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              onClick={handleLinkClick}
              className={`transition ${isActive(l.href) ? 'nav-link-active' : 'nav-link'} hover:text-foreground`}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/contact" onClick={handleLinkClick} className="btn-primary text-sm px-6 py-2.5 gap-1.5">
            Start a Project
          </Link>
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden p-2 text-muted-foreground hover:text-foreground transition"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="px-6 py-4 space-y-3">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                onClick={handleLinkClick}
                className={`block text-sm py-2 transition ${isActive(l.href) ? 'text-accent' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={handleLinkClick}
              className="block text-sm text-center py-2 px-4 rounded-xl border border-border bg-white text-accent font-semibold hover:bg-accent hover:text-on-accent transition w-fit"
            >
              Start a Project
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
