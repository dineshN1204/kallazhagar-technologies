import { Link } from 'react-router-dom';
import { ArrowRight, Play, ArrowUpRight, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { getSiteSettings, getPublishedServices, getPublishedProjects, getPublishedPosts } from '@/lib/data';

const faqs = [
  { q: 'What services does Kallazhagar Technologies offer?', a: 'Website design and development, custom web applications, AI and business automation, UI/UX product design, e-commerce platforms and SEO — scoped around your business challenge.' },
  { q: 'Can you build customized business applications?', a: 'Yes. We build custom business management systems, dashboards, workflow platforms and SaaS applications tailored to your operations.' },
  { q: 'Do you develop websites for small businesses?', a: 'Yes. Corporate, business and landing-page websites built responsively, for teams of any size.' },
  { q: 'Can you automate existing business processes?', a: 'Yes. Workflow automation, intelligent chatbots and AI integrations that fit your current tools.' },
  { q: 'Can you integrate AI into our applications?', a: 'Yes. AI assistants, integrations and automation layered into new or existing applications.' },
  { q: 'How does your development process work?', a: 'Discover, strategize, design, develop, launch and evolve — with documentation and support at every step.' },
  { q: 'Do you provide ongoing support?', a: 'Yes. Maintenance, monitoring and iteration after launch, not a handoff and goodbye.' },
  { q: 'How can we discuss a new project?', a: 'Use the contact form or book a time with the team. We will reply with next steps and a rough outline.' },
];

export default function Home() {
  const [settings, setSettings] = useState<Record<string, unknown> | null>(null);
  const [services, setServices] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [s, svc, prj, pst] = await Promise.all([
          getSiteSettings(),
          getPublishedServices(),
          getPublishedProjects(),
          getPublishedPosts(),
        ]);
        if (cancelled) return;
        setSettings(s ?? {});
        setServices(svc ?? []);
        setProjects(prj ?? []);
        setPosts(pst ?? []);
      } catch {
        // ignore
      } finally {
        if (!cancelled) setLoading(false);
      }
      return () => { cancelled = true; };
    })();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-navy text-white">
        <PageSEO title="Kallazhagar Technologies" description="Technology that moves your business forward." path="/" type="website" />
        <Nav />
        <section className="py-32 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-2 border-indigo-500/50 rounded-full flex items-center justify-center mx-auto mb-4 animate-[spin_4s_linear_infinite]">
              <ArrowRight className="w-6 h-6 text-indigo-400"/>
            </div>
            <h1 className="text-4xl font-display font-bold tracking-tight mb-2">Loading…</h1>
            <p className="text-slate-400 text-sm">Preparing the experience.</p>
          </div>
        </section>
      </div>
    );
  }

  const contact = (settings?.contact as Record<string, string> | undefined) ?? {};
  const social = (settings?.social as Record<string, string> | undefined) ?? {};
  const footerText = (settings?.footer_text as string | undefined) ?? '© 2026 Kallazhagar Technologies. All rights reserved.';

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent/20">
      <PageSEO
        title="Technology That Moves Your Business Forward."
        description="We design and build powerful digital experiences, intelligent applications and automated business solutions that turn ambitious ideas into real business outcomes."
        path="/"
        type="website"
        breadcrumbs={[{ name: 'Home', url: canonicalUrl('/') }]}
      />
      <Nav />

      {/* SECTION 01 — DUAL-COLOR HERO */}
      <header className="relative overflow-hidden bg-navy text-white min-h-[70vh]">
        <div className="absolute inset-0 z-0 bg-[linear-gradient(135deg,#071426_0%,#0a1f36_45%,#625BFF_100%)] opacity-60"/>
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_60%_at_85%_20%,rgba(98,91,255,0.35),transparent_55%)]"/>
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_60%_40%_at_15%_85%,rgba(53,215,232,0.15),transparent_50%)]"/>

        <div className="absolute top-0 right-0 z-0 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px] -mt-20"/>
        <div className="absolute bottom-0 left-0 z-0 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[100px]"/>

        <div className="max-w-7xl mx-auto px-6 relative z-10 pt-20 pb-32 lg:pt-32 lg:pb-40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-center">

            {/* Left: content */}
            <div className="col-span-1 lg:col-span-7">
              <div className="inline-flex items-center gap-2 mb-8">
                <span className="w-px h-3 bg-accent"/>
                <span className="text-[11px] font-mono font-semibold text-cyan-400 uppercase tracking-widest">Digital Engineering</span>
              </div>
              <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-tight mb-8">
                <span className="block">Technology That Moves Your Business</span>
                <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-indigo-600">Forward.</span>
              </h1>
              <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-xl mb-10">
                We design and build powerful digital experiences, intelligent applications and automated business
                solutions that turn ambitious ideas into real business outcomes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary flex items-center justify-center gap-2">
                  Let's Build Something Great <ArrowRight className="w-4 h-4 ml-1"/>
                </Link>
                <Link to="/portfolio" className="btn-secondary flex items-center justify-center gap-2">
                  <Play className="w-4 h-4"/> Explore Our Work
                </Link>
              </div>
              <div className="mt-14 flex items-center gap-3">
                <span className="w-px h-5 bg-indigo-500/50"/>
                <span className="text-indigo-400 font-semibold text-xs tracking-wider">Build Smarter.</span>
                <span className="text-white font-semibold text-xs tracking-wider">Work Faster.</span>
                <span className="text-cyan-400 font-semibold text-xs tracking-wider">Grow Further.</span>
              </div>
            </div>

            {/* Right: digital interface composition — premium tech dashboard */}
            <div className="col-span-1 lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[580px] aspect-[1.1]">
                {/* Main container */}
                <div className="absolute inset-0 bg-navy/60 border border-white/10 rounded-2xl shadow-[0_0_100px_rgba(98,91,255,0.3),inset_0_1px_0_rgba(255,255,255,0.05)] overflow-hidden"/>
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(98,91,255,0.06)_0%,transparent_50%,rgba(53,215,232,0.04)_100%)]"/>

                {/* Floating dashboard panels */}
                <div className="absolute top-6 left-6 w-64 h-40 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm shadow-[0_8px_32px_rgba(0,0,0,0.3)] animate-float">
                  <div className="p-4 h-full">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Analytics</span>
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"/>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm"><span className="text-slate-400">Revenue</span><span className="text-white font-semibold">$127.4K</span></div>
                      <div className="flex justify-between text-sm"><span className="text-slate-400">Users</span><span className="text-white font-semibold">8.2K</span></div>
                      <div className="flex justify-between text-sm"><span className="text-slate-400">Conversion</span><span className="text-white font-semibold">3.2%</span></div>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 h-12 bg-white/5 rounded-lg border border-white/5 flex items-end p-2">
                      <div className="flex w-full h-full items-end justify-around gap-1">
                        <div className="flex-1 bg-indigo-500/60 rounded-t" style={{height: '65%'}}/>
                        <div className="flex-1 bg-indigo-400/60 rounded-t" style={{height: '85%'}}/>
                        <div className="flex-1 bg-indigo-500/80 rounded-t" style={{height: '45%'}}/>
                        <div className="flex-1 bg-indigo-400/80 rounded-t" style={{height: '75%'}}/>
                        <div className="flex-1 bg-cyan-400/60 rounded-t" style={{height: '90%'}}/>
                        <div className="flex-1 bg-indigo-500/60 rounded-t" style={{height: '55%'}}/>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-6 right-6 w-56 h-48 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm shadow-[0_8px_32px_rgba(0,0,0,0.3)] animate-float" style={{animationDelay: '1s'}}>
                  <div className="p-4 h-full">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Pipeline</span>
                      <div className="w-2 h-2 bg-indigo-400 rounded-full"/>
                    </div>
                    <div className="space-y-3">
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Onboarding</span><span className="text-cyan-400 font-medium">Active</span></div>
                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-indigo-500 rounded-full" style={{width: '78%'}}/></div>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Integration</span><span className="text-indigo-400 font-medium">Pending</span></div>
                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-indigo-400 rounded-full" style={{width: '45%'}}/></div>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Testing</span><span className="text-slate-500 font-medium">Queued</span></div>
                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-slate-500 rounded-full" style={{width: '12%'}}/></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Central interactive node map */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="relative w-80 h-80">
                    {/* Orbiting nodes */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 bg-cyan-400/20 border border-cyan-400/40 rounded-full flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(53,215,232,0.8)]"/>
                    </div>
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-5 h-5 bg-indigo-500/20 border border-indigo-500/40 rounded-full flex items-center justify-center">
                      <div className="w-1 h-1 bg-indigo-400 rounded-full shadow-[0_0_8px_rgba(98,91,255,0.8)]"/>
                    </div>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-white/10 border border-white/20 rounded-full flex items-center justify-center">
                      <div className="w-0.5 h-0.5 bg-white/50 rounded-full"/>
                    </div>
                    <div className="absolute top-1/2 left-0 -translate-y-1/2 w-4 h-4 bg-white/10 border border-white/20 rounded-full flex items-center justify-center">
                      <div className="w-0.5 h-0.5 bg-white/50 rounded-full"/>
                    </div>
                    {/* Center hub */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-600/30 to-indigo-900/50 border border-indigo-400/30 flex items-center justify-center shadow-[0_0_40px_rgba(98,91,255,0.5),inset_0_1px_0_rgba(255,255,255,0.1)]">
                        <div className="w-14 h-14 rounded-full bg-navy/80 flex items-center justify-center border border-indigo-500/20 shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)]">
                          <span className="text-5xl font-display font-bold text-cyan-400 drop-shadow-[0_0_12px_rgba(53,215,232,0.6)]">K</span>
                        </div>
                      </div>
                    </div>
                    {/* Connecting lines */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 320 320">
                      <defs>
                        <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#625BFF" stopOpacity="0.4"/>
                          <stop offset="100%" stopColor="#35D7E8" stopOpacity="0.2"/>
                        </linearGradient>
                      </defs>
                      <line x1="160" y1="20" x2="160" y2="140" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="8,6"/>
                      <line x1="300" y1="160" x2="180" y2="160" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="8,6"/>
                      <line x1="160" y1="300" x2="160" y2="180" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="8,6"/>
                      <line x1="20" y1="160" x2="140" y2="160" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="8,6"/>
                    </svg>
                  </div>
                </div>

                {/* Floating metric cards */}
                <div className="absolute bottom-8 left-8 w-40 h-24 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm shadow-[0_8px_32px_rgba(0,0,0,0.3)] animate-float" style={{animationDelay: '2s'}}>
                  <div className="p-3 h-full flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Uptime</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-display font-bold text-white">99.9%</span>
                      <span className="text-[10px] text-cyan-400">SLA</span>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-8 right-8 w-40 h-24 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm shadow-[0_8px_32px_rgba(0,0,0,0.3)] animate-float" style={{animationDelay: '2.5s'}}>
                  <div className="p-3 h-full flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Latency</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-display font-bold text-white">12ms</span>
                      <span className="text-[10px] text-indigo-400">p99</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
          <div className="w-6 h-10 rounded-full border border-accent/40 flex items-center justify-center">
            <div className="w-1 h-2 bg-accent rounded-full animate-[bounce_1.5s_infinite]"/>
          </div>
          <span className="text-[10px] text-accent/60 font-semibold tracking-widest">Scroll</span>
        </div>
      </header>

      {/* SECTION 02 — VALUE PROPOSITION */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-6">
              Not Just Technology. A Better Way to
              <br/><span className="text-gradient">Grow.</span>
            </h2>
            <p className="text-slate-600 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
              We partner with ambitious teams to establish a digital presence, automate repetitive operations and build
              custom software that grows with the business.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.length > 0 ? (
              services.map((card) => (
                <div key={card.title} className="card p-8">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-muted text-muted-foreground">
                    <span className="text-sm font-mono font-semibold">{card.icon ?? '◆'}</span>
                  </div>
                  <h3 className="font-semibold text-xl mb-3 tracking-tight">{card.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{card.summary}</p>
                  <Link to={`/services/${card.slug || card.title.toLowerCase().replace(/\s+/g, '-')}`} className="text-[11px] font-mono font-semibold text-accent hover:text-indigo-600 transition uppercase tracking-wider inline-flex items-center gap-1 mt-4">
                    Learn more<ArrowRight className="w-3 h-3"/>
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center col-span-full">No published services available yet.</p>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 03 — SERVICES TEASER */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-6">
              Technology Solutions Designed Around Your
              <br/><span className="text-gradient">Business.</span>
            </h2>
          </div>
          <div className="flex justify-center">
            <Link to="/services" className="btn-secondary px-10 py-3">Explore All Services</Link>
          </div>
        </div>
      </section>

      {/* SECTION 04 — FEATURED PROJECTS */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(98,91,255,0.06),transparent_40%)]"/>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
            <div>
              <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-3">
                Real Projects. Practical Solutions. Digital Impact.
              </h2>
              <p className="text-slate-600 text-lg">Published work across manufacturing, business management and automotive digital platforms.</p>
            </div>
            <Link to="/portfolio" className="text-sm font-semibold text-accent inline-flex items-center gap-1 hover:text-indigo-600 transition">
              View all projects<ArrowRight className="w-3 h-3"/>
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.length > 0 ? (
              projects.map((p) => (
                <div key={p.slug} className="card p-7 group">
                  <div className="relative h-40 rounded-xl overflow-hidden border border-border mb-5 group-hover:border-accent/50 transition-colors">
                    <img
                      src={p.media?.[0] ?? `/projects/${p.slug}/screenshot.png`}
                      alt={`${p.title} screenshot`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] font-mono font-semibold text-accent uppercase tracking-wider">{p.category}</span>
                    {p.project_url && p.project_url !== '#' ? (
                      <a href={p.project_url} target="_blank" rel="noopener noreferrer" className="ml-auto text-[10px] font-mono font-semibold text-accent hover:text-indigo-600 transition inline-flex items-center gap-1">
                        Live site<ArrowUpRight className="w-2.5 h-2.5 ml-0.5"/>
                      </a>
                    ) : null}
                  </div>
                  <h3 className="font-semibold text-xl text-foreground mb-3 tracking-tight">{p.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{p.summary ?? ''}</p>
                  <Link to={`/portfolio/${p.slug}`} className="text-sm font-semibold text-accent inline-flex items-center gap-1 hover:text-indigo-600 transition">
                    Case study<ArrowRight className="w-3 h-3"/>
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center col-span-full">No published projects available yet.</p>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 05 — WHY CHOOSE US */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(53,215,232,0.05),transparent_40%)]"/>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-6">
              Your Vision. Our Engineering. One Powerful Outcome.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Business-First Thinking', desc: 'Every solution starts with your business challenge, not the tech stack.' },
              { title: 'Tailored Technology Solutions', desc: 'Custom-built software shaped around your workflows, not off-the-shelf compromises.' },
              { title: 'Modern Development Practices', desc: 'React, TypeScript, Node.js and PostgreSQL with CI-backed delivery.' },
              { title: 'Scalable Architecture', desc: 'Systems designed to grow with your users, data and traffic.' },
              { title: 'User-Centered Design', desc: 'Interfaces built for real people, with usability and accessibility from day one.' },
              { title: 'Reliable Technical Support', desc: 'Ongoing maintenance and support after launch, not a handoff and goodbye.' },
            ].map(({ title, desc }) => (
              <div key={title} className="card p-8">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 bg-accent/10 text-accent">
                  <span className="text-sm font-mono font-semibold">◆</span>
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-3 tracking-tight">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — DEVELOPMENT PROCESS */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-6">
              From First Conversation to Final Launch.
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden lg:block"/>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { step: '01', title: 'Discover', desc: 'We learn your business, goals and constraints.' },
                { step: '02', title: 'Strategize', desc: 'A plan shaped around your timeline and budget.' },
                { step: '03', title: 'Design', desc: 'Interfaces and architecture before a line of code.' },
                { step: '04', title: 'Develop', desc: 'Clean, tested code built for your stack.' },
                { step: '05', title: 'Launch', desc: 'Deployed, verified and handed over with documentation.' },
                { step: '06', title: 'Evolve', desc: 'Support, metrics and iteration after launch.' },
              ].map(({ step, title, desc }) => (
                <div key={step} className="card p-7 relative">
                  <div className="w-8 h-8 rounded-full bg-accent text-on-accent flex items-center justify-center text-sm font-bold mb-4">{step}</div>
                  <h3 className="font-semibold text-lg text-foreground mb-2 tracking-tight">{title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — TECHNOLOGY STACK */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-6">
              Built With Modern Technologies.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Frontend', items: ['React 19', 'TypeScript', 'Tailwind CSS', 'React Router'] },
              { title: 'Backend', items: ['Node.js', 'Express', 'REST APIs'] },
              { title: 'Database', items: ['PostgreSQL', 'Supabase', 'Row Level Security'] },
              { title: 'AI & Automation', items: ['AI assistants', 'Workflow automation', 'Intelligent integrations'] },
              { title: 'Infrastructure', items: ['Cloud hosting', 'CI/CD', 'Performance optimization'] },
              { title: 'Design', items: ['Design systems', 'Product interface', 'Accessibility'] },
            ].map(({ title, items }) => (
              <div key={title} className="card p-6">
                <h3 className="font-semibold text-lg text-foreground mb-4 tracking-tight">{title}</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent/20 rounded-full"/>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08 — INDUSTRIES */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-6">
              Technology Across Different Business Worlds.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Manufacturing',
              'Automotive',
              'Retail & E-commerce',
              'Education',
              'Professional Services',
              'Small & Medium Businesses',
              'Startups',
            ].map((industry) => (
              <div key={industry} className="card p-6">
                <h3 className="font-semibold text-lg text-foreground mb-3 tracking-tight">{industry}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Digital solutions tailored to the operating context of {industry.toLowerCase()}.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09 — BLOG & INSIGHTS */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-6">
              Insights for a Smarter Digital Future.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {posts.length > 0 ? (
              posts.slice(0, 3).map((p) => (
                <div key={p.slug} className="card p-7">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] font-mono font-semibold text-accent uppercase tracking-wider">{p.category_id ? 'Insights' : 'Articles'}</span>
                  </div>
                  <h3 className="font-semibold text-xl text-foreground mb-3 tracking-tight">{p.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{p.excerpt ?? ''}</p>
                  <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                    <span>{new Date(p.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })} · 5 min read</span>
                    <Link to={`/blog/${p.slug}`} className="text-sm font-semibold text-accent inline-flex items-center gap-1 hover:text-indigo-600 transition">
                      Read article<ArrowRight className="w-3 h-3 ml-0.5"/>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center col-span-full">No published articles available yet.</p>
            )}
          </div>
          <div className="flex justify-center mt-12">
            <Link to="/blog" className="btn-secondary px-10 py-3">Explore All Articles</Link>
          </div>
        </div>
      </section>

      {/* SECTION 10 — FAQ */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-6">
              Questions? Let's Make Things Clear.
            </h2>
          </div>
          <div className="space-y-2">
            {faqs.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 — FINAL CTA */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,#625BFF_0%,#071426_100%)] opacity-40"/>
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative rounded-[3rem] bg-[linear-gradient(135deg,#625BFF_0%,#071426_100%)] p-12 md:p-20 text-center overflow-hidden">
            <div className="absolute inset-0 -z-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9ImciIGN4PSI1MCUiIGN5PSI1MCUiIHI9IjUwJSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSJyZ2JhKDk4LDk4LDI1NSwwLjAyKSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0icmdiYSg5OCw5OCwyNTUsMCkiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2cpIi8+PC9zdmc+')] opacity-20 pointer-events-none"/>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight mb-4">
              Have an Idea? Let's Turn It Into Something Powerful.
            </h2>
            <p className="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Whether you're building your first website, modernizing your business operations or developing your next digital product, we're ready to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary flex items-center justify-center gap-2">
                Start Your Project <ArrowRight className="w-4 h-4 ml-1"/>
              </Link>
              <a href={`mailto:${contact.email || 'kallatech23@gmail.com'}`} className="btn-secondary flex items-center justify-center gap-2">
                Talk to Our Team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12 — FOOTER */}
      <Footer contact={contact} social={social} projects={projects} footerText={footerText} />
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-6 py-4 text-left text-sm font-medium text-foreground hover:bg-muted transition"
      >
        {q}
        <ChevronRight className={`w-4 h-4 text-accent transition-transform duration-300 ${open ? 'rotate-90' : ''}`}/>
      </button>
      {open && (
        <div className="px-6 pb-4 text-muted-foreground text-sm leading-relaxed">
          {a}
        </div>
      )}
    </div>
  );
}
