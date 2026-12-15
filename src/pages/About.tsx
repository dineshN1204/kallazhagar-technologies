import { Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">
      <PageSEO
        title="About Kallazhagar Technologies"
        description="Kallazhagar Technologies is a digital engineering company that transforms business ideas into powerful digital products and intelligent business solutions."
        path="/about"
        type="website"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'About', url: canonicalUrl('/about') },
        ]}
      />
      <nav className="bg-navy px-6 py-4">
        <ol className="max-w-7xl mx-auto flex gap-2 text-xs text-slate-400">
          <li><Link to="/" className="text-indigo-400 hover:text-white transition">Home</Link></li>
          <li><span>/</span></li>
          <li><span className="text-white">About</span></li>
        </ol>
      </nav>
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-navy mb-6">Technology With Purpose. Innovation With Impact.</h1>
          <p className="text-slate-600 text-lg mb-8 leading-relaxed">
            Kallazhagar Technologies is a digital engineering company that transforms business ideas into powerful
            digital products and intelligent business solutions. We do more than build websites — we help businesses
            establish a powerful digital presence, automate repetitive operations, develop customized software and grow
            through technology.
          </p>
          <div className="grid md:grid-cols-2 gap-8 mt-16">
            <div className="p-8 rounded-2xl bg-white border border-slate-200">
              <h3 className="text-xl font-bold text-navy mb-3">Our Philosophy</h3>
              <p className="text-slate-600 leading-relaxed">We engineer better ways for businesses to work, connect and grow — combining the visual sophistication of a premium technology studio with the credibility of an enterprise software company.</p>
            </div>
            <div className="p-8 rounded-2xl bg-white border border-slate-200">
              <h3 className="text-xl font-bold text-navy mb-3">Development Principles</h3>
              <p className="text-slate-600 leading-relaxed">Functional over decorative, security over convenience, and truth over appearance. Every control works or is clearly marked as coming soon.</p>
            </div>
          </div>
          <div className="mt-16 text-center">
            <Link to="/contact" className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-semibold transition">
              Start a Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
