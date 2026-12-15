import { Link } from 'react-router-dom';
import { ArrowRight, Play, BarChart3, Globe, Cpu, Cloud } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Nav } from '@/components/layout/nav';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';

const serviceCards = [
  {
    title: 'Digital Transformation',
    icon: Cpu,
    desc: 'Modernize your business with cutting-edge technology.',
    color: 'cyan',
  },
  {
    title: 'Intelligent Automation',
    icon: BarChart3,
    desc: 'Automate workflows and boost productivity.',
    color: 'indigo',
  },
  {
    title: 'Custom Software Engineering',
    icon: Globe,
    desc: 'Build scalable solutions tailored to your needs.',
    color: 'blue',
  },
  {
    title: 'Digital Growth',
    icon: Cloud,
    desc: 'Grow your business with data-driven strategies.',
    color: 'emerald',
  },
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -100px 0px' },
    );
    root.querySelectorAll('.reveal').forEach((el) => observer.observe(el as Element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#071426] text-white selection:bg-indigo-500/30" ref={containerRef}>
      <PageSEO
        title="Technology That Moves Your Business Forward."
        description="We design and build powerful digital experiences, intelligent applications and automated business solutions that turn ambitious ideas into real business outcomes."
        path="/"
        type="website"
        breadcrumbs={[{ name: 'Home', url: canonicalUrl('/') }]}
      />
      <Nav />

      {/* Hero */}
      <header className="relative overflow-hidden pt-20 pb-32 lg:pt-32 lg:pb-40">
        {/* Background glow */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(98,91,255,0.18),transparent_60%)]"/>
        <div className="absolute inset-0 -z-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9ImciIGN4PSI1MCUiIGN5PSI1MCUiIHI9IjUwJSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSJyZ2JhKDk4LDk4LDI1NSwwLjAyKSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0icmdiYSg5OCw5OCwyNTUsMCkiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2cpIi8+PC9zdmc+')] opacity-30 pointer-events-none"/>
        <div className="absolute inset-0 -z-10 opacity-40 animate-[float_6s_ease-in-out_infinite] bg-[radial-gradient(circle_at_10%_20%,rgba(53,215,232,0.15),transparent_40%)]"/>
        <div className="absolute inset-0 -z-10 opacity-30 animate-[float_8s_ease-in-out_infinite_reverse] bg-[radial-gradient(circle_at_90%_80%,rgba(98,91,255,0.1),transparent_40%)]"/>

        {/* Floating cubes */}
        <div className="absolute top-1/4 left-10 w-4 h-4 bg-cyan-400/60 rounded animate-[float_4s_ease-in-out_infinite]"/>
        <div className="absolute top-1/3 right-12 w-5 h-5 bg-indigo-400/50 rounded animate-[float_5s_ease-in-out_infinite_reverse] delay-1000"/>
        <div className="absolute bottom-1/3 left-20 w-3 h-3 bg-cyan-400/40 rounded animate-[float_3s_ease-in-out_infinite] delay-1000"/>
        <div className="absolute bottom-1/4 right-24 w-6 h-6 bg-indigo-400/40 rounded animate-[float_6s_ease-in-out_infinite_reverse] delay-1000"/>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left: copy */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 mb-6 reveal">
                <span className="text-indigo-400 text-xs font-semibold tracking-wider uppercase">Digital Engineering</span>
                <span className="w-px h-3 bg-indigo-500/50"/>
                <span className="text-cyan-400 text-xs font-semibold tracking-wider uppercase">Business Automation</span>
              </div>
              <div className="w-20 h-0.5 bg-indigo-500/50 mx-0 mb-10 reveal delay-100"/>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight leading-tight mb-6 reveal delay-200">
                Technology That Moves Your Business
                <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-indigo-600">Forward.</span>
              </h1>

              <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-lg mb-10 reveal delay-300">
                We design and build powerful digital experiences, intelligent applications and automated business
                solutions that turn ambitious ideas into real business outcomes.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 reveal delay-400">
                <Link to="/contact" className="btn-primary flex items-center gap-2">
                  Let's Build Something Great <ArrowRight className="w-4 h-4 ml-1"/>
                </Link>
                <Link to="/portfolio" className="btn-secondary flex items-center gap-2">
                  <Play className="w-4 h-4"/> Explore Our Work
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-3 reveal delay-500">
                <span className="w-px h-5 bg-indigo-500/50"/>
                <span className="text-indigo-400 font-semibold tracking-wider text-xs uppercase">Build Smarter.</span>
                <span className="text-white font-semibold tracking-wider text-xs">Work Faster.</span>
                <span className="text-cyan-400 font-semibold tracking-wider text-xs">Grow Further.</span>
              </div>
            </div>

            {/* Right: tech illustration */}
            <div className="lg:col-span-6 flex justify-center reveal delay-300">
              <div className="relative w-full max-w-[460px] aspect-[1.05]">
                {/* Central monitor */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full max-w-[380px] max-h-[260px]">
                    <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/80 via-navy to-black/90 rounded-3xl border border-indigo-500/30 shadow-[0_0_60px_rgba(98,91,255,0.35)] overflow-hidden">
                      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQ1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIDEgPSIwJSIgeDI9IjEwMCUiIHI9IjAuNCI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSJyZ2JhKDk4LDk4LDI1NSwwLjE1KSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0icmdiYSg5OCw5OCwyNTUsMCkiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2cpIi8+PC9zdmc+')] opacity-40 animate-[float_7s_ease-in-out_infinite]"/>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[-100%] animate-[spotlight_3s_ease-in-out_infinite]"/>
                      <div className="absolute inset-6 flex flex-col items-center justify-center text-center p-6">
                        <svg className="w-24 h-24 mb-4 text-cyan-400 drop-shadow-[0_0_20px_rgba(53,215,232,0.6)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                          <path d="M2 17l10 5 10-5"/>
                          <path d="M2 12l10 5 10-5"/>
                        </svg>
                        <div className="text-2xl font-display font-bold tracking-tight">K</div>
                        <p className="text-xs text-indigo-300/70 mt-2 tracking-widest uppercase">Kallazhagar</p>
                      </div>
                    </div>
                    {/* Monitor base/stand */}
                    <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-32 h-3 bg-gradient-to-r from-indigo-500/40 via-indigo-500 to-indigo-500/40 rounded-full blur-md shadow-[0_0_30px_rgba(98,91,255,0.5)]"/>
                    <div className="absolute bottom-[-14px] left-1/2 -translate-x-1/2 w-4 h-1 bg-indigo-500/60 rounded-full"/>
                  </div>
                </div>

                {/* Top-left analytics screen */}
                <div className="absolute -top-10 left-1/4 w-48 h-32 bg-indigo-900/60 backdrop-blur-sm border border-indigo-500/20 rounded-2xl shadow-[0_0_40px_rgba(98,91,255,0.25)] rotate-[-8deg] p-3">
                  <div className="flex justify-between items-start mb-2">
                    <div className="w-3 h-3 bg-indigo-400/60 rounded-full"/>
                    <span className="text-[10px] text-indigo-300/70 font-mono">Business Analytics</span>
                  </div>
                  <div className="h-20 w-full flex items-end gap-1 px-1 pb-2">
                    {[20, 55, 35, 75, 50, 90, 65, 100].map((v, i) => (
                      <div key={i} className="w-full bg-indigo-500/40 rounded-sm" style={{ height: `${v}%` }} />
                    ))}
                  </div>
                </div>

                {/* Right solutions panel */}
                <div className="absolute top-1/4 right-[-10px] w-40 h-44 bg-indigo-900/70 backdrop-blur-md border border-indigo-500/30 rounded-2xl shadow-[0_0_50px_rgba(98,91,255,0.3)] p-4 transform rotate-2">
                  <div className="space-y-3">
                    {[
                      { label: 'Web Solutions', icon: Globe },
                      { label: 'Automation', icon: BarChart3 },
                      { label: 'AI Integration', icon: Cpu },
                      { label: 'Cloud Solutions', icon: Cloud },
                    ].map(({ label, icon: Icon }) => (
                      <div key={label} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded bg-indigo-500/20 flex items-center justify-center text-indigo-300">
                          <Icon className="w-3 h-3"/>
                        </div>
                        <span className="text-xs text-indigo-100/90 font-medium">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom-right metrics screen */}
                <div className="absolute bottom-10 right-1/4 w-36 h-24 bg-indigo-900/60 backdrop-blur-sm border border-indigo-500/20 rounded-2xl shadow-[0_0_35px_rgba(98,91,255,0.25)] rotate-3 p-3">
                  <div className="h-12 w-full flex items-end gap-1 px-1 pb-1">
                    {[30, 70, 45, 85, 60].map((v, i) => (
                      <div key={i} className="w-full bg-cyan-500/50 rounded-sm" style={{ height: `${v}%` }} />
                    ))}
                  </div>
                </div>

                {/* Connection lines */}
                <div className="absolute inset-0 -z-10 pointer-events-none">
                  <svg className="absolute inset-0 w-full h-full" style={{ overflow: 'visible' }}>
                    <defs>
                      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    <path d="M 210 130 Q 260 130, 260 180" stroke="rgba(98,91,255,0.35)" strokeWidth="1.5" fill="none"/>
                    <path d="M 300 200 Q 340 200, 340 250" stroke="rgba(53,215,232,0.35)" strokeWidth="1.5" fill="none"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 reveal delay-700">
          <div className="w-5 h-8 rounded-full border border-indigo-500/40 flex items-center justify-center">
            <div className="w-1 h-2 bg-indigo-400 rounded-full animate-[bounce_1.5s_infinite]"/>
          </div>
          <span className="text-[10px] text-indigo-400/60 font-semibold uppercase tracking-widest">Scroll</span>
        </div>
      </header>

      {/* What We Do */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(98,91,255,0.08),transparent_40%)]"/>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="w-16 h-0.5 bg-indigo-500/50"/>
              <span className="text-indigo-400 text-xs font-semibold tracking-wider uppercase">What We Do</span>
              <span className="w-16 h-0.5 bg-indigo-500/50"/>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6">
              Not Just Technology. A Better Way to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">Grow.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceCards.map((card) => {
              const Icon = card.icon;
              const colorClass = card.color === 'cyan' ? 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' :
                card.color === 'indigo' ? 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' :
                card.color === 'blue' ? 'text-blue-400 bg-blue-500/10 border-blue-500/20' :
                'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
              return (
                <div
                  key={card.title}
                  className={`group rounded-2xl border p-8 transition-all duration-500 ease-out hover:border-indigo-500/40 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(98,91,255,0.15)] ${colorClass} bg-white/5`}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6"/>
                  </div>
                  <h3 className="font-semibold text-xl mb-3 tracking-tight">{card.title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{card.desc}</p>
                  <div className="mt-6 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xs font-semibold text-indigo-400">View details</span>
                    <ArrowRight className="w-3 h-3 text-indigo-400"/>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Services header (teaser) */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(53,215,232,0.06),transparent_40%)]"/>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="w-16 h-0.5 bg-cyan-500/50"/>
              <span className="text-cyan-400 text-xs font-semibold tracking-wider uppercase">Our Services</span>
              <span className="w-16 h-0.5 bg-cyan-500/50"/>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6">
              Technology Solutions Designed Around Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">Business.</span>
            </h2>
          </div>
          <div className="flex justify-center">
            <Link to="/services" className="btn-secondary px-10 py-3">Explore All Services</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-indigo-500/20 bg-navy/80 pt-20 pb-12 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="font-display font-bold text-xl text-white mb-3 tracking-tight">
                K<span className="text-cyan-400">k</span>allazhagar Technologies
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">Technology that moves your business forward.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-6">Quick Links</h4>
              <ul className="text-sm text-slate-400 space-y-3">
                <li><Link to="/" className="hover:text-cyan-400 transition">Home</Link></li>
                <li><Link to="/about" className="hover:text-cyan-400 transition">About</Link></li>
                <li><Link to="/services" className="hover:text-cyan-400 transition">Services</Link></li>
                <li><Link to="/portfolio" className="hover:text-cyan-400 transition">Portfolio</Link></li>
                <li><Link to="/blog" className="hover:text-cyan-400 transition">Blog</Link></li>
                <li><Link to="/contact" className="hover:text-cyan-400 transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-6">Services</h4>
              <ul className="text-sm text-slate-400 space-y-3">
                <li><Link to="/services" className="hover:text-cyan-400 transition">Website Development</Link></li>
                <li><Link to="/services" className="hover:text-cyan-400 transition">Custom Software</Link></li>
                <li><Link to="/services" className="hover:text-cyan-400 transition">AI Automation</Link></li>
                <li><Link to="/services" className="hover:text-cyan-400 transition">UI/UX Design</Link></li>
                <li><Link to="/services" className="hover:text-cyan-400 transition">E-commerce</Link></li>
                <li><Link to="/services" className="hover:text-cyan-400 transition">SEO</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-6">Contact</h4>
              <p className="text-sm text-slate-400 mb-2">Configurable email, telephone, and WhatsApp.</p>
              <p className="text-xs text-slate-500">LinkedIn · Instagram · Facebook</p>
            </div>
          </div>
          <div className="border-t border-indigo-500/20 pt-8">
            <p className="text-xs text-slate-500 text-center">
              Privacy Policy · Terms and Conditions · Sitemap · © 2026 Kallazhagar Technologies.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
