import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { ArrowUpRight, Bolt, Menu, X } from 'lucide-react';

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
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-ink/90 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3" aria-label="Kallazhagar Technologies — home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-volt text-ink shadow-[0_8px_24px_rgba(203,251,69,0.35)]">
            <Bolt className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Kallazhagar <span className="hidden text-volt sm:inline">Technologies</span>
            <span className="text-volt sm:hidden">Tech</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              onClick={handleLinkClick}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={`relative py-2 font-mono text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-volt after:transition-all after:duration-300 ${
                isActive(l.href) ? 'text-volt after:w-full' : 'text-white/70 after:w-0 hover:text-white hover:after:w-full'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={handleLinkClick}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
          >
            Start a Project <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-lg p-2 text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-ink px-6 py-5 md:hidden">
          <div className="space-y-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                onClick={handleLinkClick}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className={`block rounded-xl px-4 py-3 font-mono text-sm font-semibold uppercase tracking-[0.18em] transition ${
                  isActive(l.href) ? 'bg-white/10 text-volt' : 'text-white/75 hover:bg-white/5 hover:text-white'
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={handleLinkClick}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-volt px-4 py-3.5 text-sm font-semibold text-ink"
            >
              Start a Project <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
