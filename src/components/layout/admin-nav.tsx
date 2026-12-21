import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  Bolt, Briefcase, FileText, Inbox, Layers, LayoutDashboard, LogOut, Menu,
  Settings, UserPlus, X, type LucideIcon,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

type AdminLink = { to: string; label: string; ownerOnly: boolean; icon: LucideIcon };

const navLinks: AdminLink[] = [
  { to: '/admin', label: 'Overview', ownerOnly: false, icon: LayoutDashboard },
  { to: '/admin/invite', label: 'Invite Admin', ownerOnly: true, icon: UserPlus },
  { to: '/admin/enquiries', label: 'Enquiries', ownerOnly: false, icon: Inbox },
  { to: '/admin/services', label: 'Services', ownerOnly: false, icon: Layers },
  { to: '/admin/portfolio', label: 'Portfolio', ownerOnly: false, icon: Briefcase },
  { to: '/admin/blog', label: 'Blog', ownerOnly: false, icon: FileText },
  { to: '/admin/settings', label: 'Settings', ownerOnly: false, icon: Settings },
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

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `group flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt ${
      isActive
        ? 'bg-volt font-semibold text-ink shadow-[0_10px_28px_rgba(203,251,69,0.25)]'
        : 'text-white/65 hover:bg-white/[0.07] hover:text-white'
    }`;

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col overflow-hidden bg-ink text-white md:flex lg:w-64">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-volt/15 blur-[70px]" />
        <div className="relative px-6 pb-6 pt-7">
          <NavLink to="/admin" className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt rounded-xl">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-volt text-ink shadow-[0_10px_28px_rgba(203,251,69,0.35)]">
              <Bolt className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <span>
              <span className="block font-display text-base font-bold leading-tight tracking-tight">Kallazhagar</span>
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-volt">Admin</span>
            </span>
          </NavLink>
        </div>

        <nav aria-label="Admin" className="relative flex-1 space-y-1.5 overflow-y-auto px-4">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/admin'} className={linkClass}>
              <l.icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="relative border-t border-white/10 px-4 py-5">
          <p className="truncate px-2 font-mono text-[11px] text-white/45" title={user?.email ?? undefined}>
            {user?.email}
          </p>
          <button
            onClick={handleSignOut}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-medium text-white transition hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out ({user?.email})
          </button>
        </div>
      </aside>

      {/* Mobile topbar */}
      <div className="bg-ink text-white md:hidden">
        <div className="flex h-16 items-center justify-between px-5">
          <NavLink to="/admin" className="flex items-center gap-2.5 rounded-xl font-display text-lg font-bold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-volt text-ink">
              <Bolt className="h-5 w-5" strokeWidth={2.5} />
            </span>
            Kallazhagar <span className="text-volt">Admin</span>
          </NavLink>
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
          <nav aria-label="Admin mobile" className="border-t border-white/10 px-4 py-4">
            <div className="space-y-1.5">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/admin'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt ${
                      isActive ? 'bg-volt font-semibold text-ink' : 'text-white/70 hover:bg-white/[0.07] hover:text-white'
                    }`
                  }
                >
                  <l.icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  {l.label}
                </NavLink>
              ))}
              <button
                onClick={handleSignOut}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-3 text-sm font-medium text-white transition hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign out ({user?.email})
              </button>
            </div>
          </nav>
        )}
      </div>
    </>
  );
}
