import { Link } from 'react-router-dom';

export function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-indigo-500/30 bg-navy/90 backdrop-blur-md relative">
      <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,_transparent_0%,rgba(98,91,255,0.06)_50%,transparent_100%)] pointer-events-none -z-10"/>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between relative z-10">
        <Link to="/" className="font-display font-bold text-xl text-white tracking-tight">
          K<span className="text-cyan-400">k</span>allazhagar Technologies
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <Link to="/about" className="hover:text-white transition">About</Link>
          <Link to="/services" className="hover:text-white transition">Services</Link>
          <Link to="/portfolio" className="hover:text-white transition">Portfolio</Link>
          <Link to="/blog" className="hover:text-white transition">Blog</Link>
          <Link to="/contact" className="hover:text-white transition">Contact</Link>
          <Link to="/contact" className="btn-primary text-sm px-6 py-2.5 gap-1.5">
            Start a Project <span className="text-[10px]">→</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
