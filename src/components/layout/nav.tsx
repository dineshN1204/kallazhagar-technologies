import { Link } from 'react-router-dom';

export function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-display font-bold text-xl text-navy">
          Kallazhagar Technologies
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/about" className="text-slate-600 hover:text-navy transition">About</Link>
          <Link to="/services" className="text-slate-600 hover:text-navy transition">Services</Link>
          <Link to="/portfolio" className="text-slate-600 hover:text-navy transition">Portfolio</Link>
          <Link to="/blog" className="text-slate-600 hover:text-navy transition">Blog</Link>
          <Link to="/contact" className="text-slate-600 hover:text-navy transition">Contact</Link>
          <Link to="/contact" className="bg-navy text-white px-5 py-2 rounded-lg hover:bg-slate-900 transition">
            Start a Project
          </Link>
        </div>
      </div>
    </nav>
  );
}
