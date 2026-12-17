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
    <nav className="sticky top-0 z-50 border-b border-indigo-500/30 bg-navy/90 backdrop-blur-md relative">
      <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,_transparent_0%,rgba(98,91,255,0.06)_50%,transparent_100%)] pointer-events-none -z-10"/>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between relative z-10">
        <Link to="/" className="font-display font-bold text-xl text-white tracking-tight">
          K<span className="text-cyan-400">k</span>allazhagar Technologies
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              onClick={handleLinkClick}
              className={`transition ${isActive(l.href) ? 'text-white' : 'text-slate-300 hover:text-white'}`}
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
          className="md:hidden p-2 text-slate-300 hover:text-white transition"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-navy border-b border-indigo-500/30">
          <div className="px-6 py-4 space-y-3">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                onClick={handleLinkClick}
                className={`block text-sm py-2 transition ${isActive(l.href) ? 'text-indigo-400' : 'text-slate-300 hover:text-white'}`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={handleLinkClick}
              className="block text-sm text-white py-2 px-4 rounded-lg border border-indigo-500/50 hover:bg-indigo-500/20 transition w-fit"
            >
              Start a Project
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
