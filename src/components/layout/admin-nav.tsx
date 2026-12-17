import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export function AdminNav() {
  const { signOut, user, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth/login');
  };

  return (
    <nav className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/admin" className="font-display font-bold text-xl">
          Kallazhagar — Admin
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/admin" className="text-indigo-200 hover:text-white">Overview</Link>
          {isAdmin() && (
            <Link to="/admin/invite" className="text-indigo-200 hover:text-white">Invite Admin</Link>
          )}
          <Link to="/admin/enquiries" className="text-indigo-200 hover:text-white">Enquiries</Link>
          <Link to="/admin/services" className="text-indigo-200 hover:text-white">Services</Link>
          <Link to="/admin/portfolio" className="text-indigo-200 hover:text-white">Portfolio</Link>
          <Link to="/admin/blog" className="text-indigo-200 hover:text-white">Blog</Link>
          <Link to="/admin/settings" className="text-indigo-200 hover:text-white">Settings</Link>
          <button
            onClick={handleSignOut}
            className="bg-transparent hover:bg-white/10 text-white px-4 py-2 rounded-lg border border-white/20 transition font-medium"
          >
            Sign out ({user?.email})
          </button>
        </div>
      </div>
    </nav>
  );
}
