import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Website Design & Development',
    description: 'Corporate websites, business websites, landing pages and custom digital experiences built responsively.',
    items: ['Corporate websites', 'Landing pages', 'Custom digital experiences', 'Responsive web development'],
  },
  {
    title: 'Custom Web Applications',
    description: 'Business management systems, custom dashboards, internal applications and workflow platforms.',
    items: ['Business management systems', 'Custom dashboards', 'Workflow platforms', 'SaaS applications'],
  },
  {
    title: 'AI & Business Automation',
    description: 'AI-powered assistants, intelligent chatbots, workflow automation and business process automation.',
    items: ['AI assistants', 'Intelligent chatbots', 'Workflow automation', 'AI integrations'],
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white min-h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#071426_0%_,#625BFF_100%)] z-0" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 lg:py-32 flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2 animate-in fade-in slide-in-from-left-4 duration-700">
            <span className="text-indigo-400 font-semibold tracking-wider uppercase text-xs mb-3 block">Premium Digital Engineering</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight leading-tight mb-6">
              Technology That Moves Your Business Forward.
            </h1>
            <p className="text-slate-300 text-lg md:text-xl mb-8 max-w-xl leading-relaxed">
              We design and build powerful digital experiences, intelligent applications and automated business
              solutions that turn ambitious ideas into real business outcomes.
            </p>
            <div className="text-indigo-400 font-medium text-sm mb-8">Build Smarter. Work Faster. Grow Further.</div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-semibold transition text-center">
                Let's Build Something Great
              </Link>
              <Link to="/portfolio" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-xl font-semibold transition text-center">
                Explore Our Work
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 animate-in fade-in slide-in-from-right-4 duration-700">
            <div className="relative h-80 md:h-96 w-full rounded-2xl bg-indigo-600/20 border border-indigo-500/30 overflow-hidden flex items-center justify-center">
              <div className="text-slate-400 text-sm">Digital technology composition</div>
            </div>
          </div>
        </div>
      </section>

      {/* Value proposition */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 animate-in fade-in duration-700">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-navy mb-4">Not Just Technology. A Better Way to Grow.</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">We help businesses establish a powerful digital presence, automate repetitive operations, develop customized software and grow through technology.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[...services].map((s) => (
              <div key={s.title} className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 transition animate-in fade-in zoom-in duration-700">
                <h3 className="text-xl font-bold text-navy mb-3">{s.title}</h3>
                <p className="text-slate-600 mb-4">{s.description}</p>
                <ul className="text-sm text-slate-500 space-y-2">
                  {s.items.map((i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-indigo-600">▸</span> {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy text-slate-300 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="font-display font-bold text-xl text-white mb-4">Kallazhagar Technologies</div>
              <p className="text-sm">Technology that moves your business forward.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="text-sm space-y-2">
                <li><Link to="/" className="hover:text-indigo-400 transition">Home</Link></li>
                <li><Link to="/about" className="hover:text-indigo-400 transition">About</Link></li>
                <li><Link to="/services" className="hover:text-indigo-400 transition">Services</Link></li>
                <li><Link to="/portfolio" className="hover:text-indigo-400 transition">Portfolio</Link></li>
                <li><Link to="/blog" className="hover:text-indigo-400 transition">Blog</Link></li>
                <li><Link to="/contact" className="hover:text-indigo-400 transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Services</h4>
              <ul className="text-sm space-y-2">
                <li><Link to="/services" className="hover:text-indigo-400 transition">Website Development</Link></li>
                <li><Link to="/services" className="hover:text-indigo-400 transition">Custom Software</Link></li>
                <li><Link to="/services" className="hover:text-indigo-400 transition">AI Automation</Link></li>
                <li><Link to="/services" className="hover:text-indigo-400 transition">UI/UX Design</Link></li>
                <li><Link to="/services" className="hover:text-indigo-400 transition">E-commerce</Link></li>
                <li><Link to="/services" className="hover:text-indigo-400 transition">SEO</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <p className="text-sm">Configurable email, telephone and WhatsApp.</p>
              <p className="text-sm mt-2">LinkedIn · Instagram · Facebook</p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-xs text-slate-500 text-center">
            Privacy Policy · Terms and Conditions · Sitemap · © 2026 Kallazhagar Technologies.
          </div>
        </div>
      </footer>
    </div>
  );
}
