import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const navLinks = [
  { to: '/admin', label: 'Overview', ownerOnly: false },
  { to: '/admin/invite', label: 'Invite Admin', ownerOnly: true },
  { to: '/admin/enquiries', label: 'Enquiries', ownerOnly: false },
  { to: '/admin/services', label: 'Services', ownerOnly: false },
  { to: '/admin/portfolio', label: 'Portfolio', ownerOnly: false },
  { to: '/admin/blog', label: 'Blog', ownerOnly: false },
  { to: '/admin/settings', label: 'Settings', ownerOnly: false },
];

export function AdminNav() {
  const { signOut, user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth/login');
  };

  const links = navLinks.filter((l) => !l.ownerOnly || isAdmin());

  return (
    <nav className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <NavLink
          to="/admin"
          className="font-display font-bold text-xl flex items-center gap-2"
        >
          Kallazhagar — Admin
        </NavLink>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => `
                text-indigo-200 hover:text-white transition
                ${isActive ? 'text-white after:underline after:accent after:after:accent-200' : ''}
              `}
              end={l.to === '/admin'}
            >
              {l.label}
            </NavLink>
          ))}
          <button
            onClick={handleSignOut}
            className="bg-transparent hover:bg-white/10 text-white px-4 py-2 rounded-lg border border-white/20 transition font-medium"
          >
            Sign out ({user?.email})
          </button>
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden p-2 text-indigo-200 hover:text-white transition"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10">
          <div className="px-6 py-4 space-y-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `
                  block text-sm py-2 ${isActive ? 'text-white bg-white/10' : 'text-indigo-200 hover:text-white'}
                  transition`
                }
                end={l.to === '/admin'}
              >
                {l.label}
              </NavLink>
            ))}
            <button
              onClick={handleSignOut}
              className="block w-full text-left text-xs md:text-sm py-2 px-4 mt-2 rounded-lg border border-white/20 hover:bg-white/10 transition font-medium"
            >
              Sign out ({user?.email})
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
