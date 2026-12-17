import { Link } from 'react-router-dom';
import { ArrowRight, Play, BarChart3, Globe, Cpu, Cloud, ShieldCheck, Target, Building2, Mail, Phone, Linkedin, Instagram, Facebook, ArrowUpRight, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Nav } from '@/components/layout/nav';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { getSiteSettings, getPublishedServices, getPublishedProjects, getPublishedPosts } from '@/lib/data';

const iconMap: Record<string, any> = {
  Cpu,
  BarChart3,
  Globe,
  Cloud,
  ShieldCheck,
  Target,
  Building2,
};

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

  return (
    <div className="min-h-screen bg-navy text-white selection:bg-indigo-500/30">
      <PageSEO
        title="Technology That Moves Your Business Forward."
        description="We design and build powerful digital experiences, intelligent applications and automated business solutions that turn ambitious ideas into real business outcomes."
        path="/"
        type="website"
        breadcrumbs={[{ name: 'Home', url: canonicalUrl('/') }]}
      />
      <Nav />

      {/* SECTION 01 — HERO */}
      <header className="relative overflow-hidden pt-20 pb-32 lg:pt-32 lg:pb-40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(98,91,255,0.18),transparent_60%)]"/>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            <div className="lg:col-span-7 ">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight leading-tight mb-6 text-white">
                Technology That Moves Your Business
                <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-indigo-600">Forward.</span>
              </h1>
              <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-xl mb-10">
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
              <div className="mt-12 flex items-center gap-3">
                <span className="w-px h-5 bg-indigo-500/50"/>
                <span className="text-indigo-400 font-semibold tracking-wider text-xs">Build Smarter.</span>
                <span className="text-white font-semibold tracking-wider text-xs">Work Faster.</span>
                <span className="text-cyan-400 font-semibold tracking-wider text-xs">Grow Further.</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center ">
              <div className="relative w-full max-w-[460px] aspect-[1.05]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full max-w-[380px] max-h-[260px]">
                    <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/80 via-navy to-black/90 rounded-3xl border border-indigo-500/30 shadow-[0_0_60px_rgba(98,91,255,0.35)] overflow-hidden">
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
                    <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-32 h-3 bg-gradient-to-r from-indigo-500/40 via-indigo-500 to-indigo-500/40 rounded-full blur-md shadow-[0_0_30px_rgba(98,91,255,0.5)]"/>
                    <div className="absolute bottom-[-14px] left-1/2 -translate-x-1/2 w-4 h-1 bg-indigo-500/60 rounded-full"/>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 ">
          <div className="w-5 h-8 rounded-full border border-indigo-500/40 flex items-center justify-center">
            <div className="w-1 h-2 bg-indigo-400 rounded-full animate-[bounce_1.5s_infinite]"/>
          </div>
          <span className="text-[10px] text-indigo-400/60 font-semibold tracking-widest">Scroll</span>
        </div>
      </header>

      {/* SECTION 02 — VALUE PROPOSITION */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(98,91,255,0.08),transparent_40%)]"/>
        <div className="max-w-7xl mx-auto px-6 ">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white">
              Not Just Technology. A Better Way to
              <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">Grow.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.length > 0 ? (
              services.map((card) => {
                const Icon = iconMap[card.icon] || Globe;
                const colorClass = card.color === 'cyan' ? 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' :
                  card.color === 'indigo' ? 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' :
                  card.color === 'blue' ? 'text-blue-400 bg-blue-500/10 border-blue-500/20' :
                  'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
                return (
                  <div
                    key={card.title}
                    className={`group rounded-2xl border p-8 transition-all duration-500 ease-out hover:border-indigo-500/40 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(98,91,255,0.15)] ${colorClass} bg-white/5 `}
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6"/>
                    </div>
                    <h3 className="font-semibold text-xl mb-3 tracking-tight">{card.title}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">{card.summary}</p>
                    <Link to={`/services/${card.slug || card.title.toLowerCase().replace(/\s+/g, '-')}`} className="text-xs font-mono font-semibold text-indigo-400 hover:text-cyan-400 transition uppercase tracking-wider inline-flex items-center gap-1">
                      Learn more<ArrowRight className="w-3 h-3"/>
                    </Link>
                  </div>
                );
              })
            ) : (
              <p className="text-slate-400 text-center col-span-full">No published services available yet.</p>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 03 — SERVICES TEASER */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(53,215,232,0.06),transparent_40%)]"/>
        <div className="max-w-7xl mx-auto px-6 ">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white">
              Technology Solutions Designed Around Your
              <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">Business.</span>
            </h2>
          </div>
          <div className="flex justify-center">
            <Link to="/services" className="btn-secondary px-10 py-3">Explore All Services</Link>
          </div>
        </div>
      </section>

      {/* SECTION 04 — FEATURED PROJECTS */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(98,91,255,0.08),transparent_40%)]"/>
        <div className="max-w-7xl mx-auto px-6 ">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white">
              Real Projects. Practical Solutions. Digital Impact.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.length > 0 ? (
              projects.map((p) => {
                const imageSrc = p.media?.[0] ?? `/projects/${p.slug}/screenshot.png`;
                return (
                  <div key={p.slug} className="group rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-indigo-500/50 hover:bg-white/10 transition-all duration-500">
                    <img
                      src={imageSrc}
                      alt={`${p.title} screenshot`}
                      className="w-full h-40 object-cover rounded-xl mb-6 group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">{p.category}</span>
                      {p.project_url && p.project_url !== '#' ? (
                        <a href={p.project_url} target="_blank" rel="noopener noreferrer" className="ml-auto text-indigo-400 hover:text-cyan-400 transition inline-flex items-center gap-1">
                          Live site<ArrowUpRight className="w-3 h-3 ml-0.5"/>
                        </a>
                      ) : null}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">{p.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">{p.summary ?? ''}</p>
                    <Link to={`/portfolio/${p.slug}`} className="text-sm font-semibold text-cyan-400 inline-flex items-center gap-1 hover:text-cyan-300 transition">
                      Case study<ArrowRight className="w-3 h-3"/>
                    </Link>
                  </div>
                )
              })
            ) : (
              <p className="text-slate-400 text-center col-span-full">No published projects available yet.</p>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 05 — WHY CHOOSE US */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(53,215,232,0.06),transparent_40%)]"/>
        <div className="max-w-7xl mx-auto px-6 ">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white">
              Your Vision. Our Engineering. One Powerful Outcome.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Business-First Thinking', desc: 'Every solution starts with your business challenge, not the tech stack.', icon: Target },
              { title: 'Tailored Technology Solutions', desc: 'Custom-built software shaped around your workflows, not off-the-shelf compromises.', icon: Building2 },
              { title: 'Modern Development Practices', desc: 'React, TypeScript, Node.js and PostgreSQL with CI-backed delivery.', icon: Globe },
              { title: 'Scalable Architecture', desc: 'Systems designed to grow with your users, data and traffic.', icon: Cloud },
              { title: 'User-Centered Design', desc: 'Interfaces built for real people, with usability and accessibility from day one.', icon: ShieldCheck },
              { title: 'Reliable Technical Support', desc: 'Ongoing maintenance and support after launch, not a handoff and goodbye.', icon: ShieldCheck },
            ].map(({ title, desc, icon: Icon }) => (
              <div key={title} className={`rounded-2xl border p-8 transition-all duration-500 hover:border-indigo-500/50 hover:bg-white/10 bg-white/5 `}>
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6"/>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3 tracking-tight">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — DEVELOPMENT PROCESS */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(98,91,255,0.08),transparent_40%)]"/>
        <div className="max-w-7xl mx-auto px-6 ">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white">
              From First Conversation to Final Launch.
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-indigo-500/20 hidden lg:block"/>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { step: '01', title: 'Discover', desc: 'We learn your business, goals and constraints.' },
                { step: '02', title: 'Strategize', desc: 'A plan shaped around your timeline and budget.' },
                { step: '03', title: 'Design', desc: 'Interfaces and architecture before a line of code.' },
                { step: '04', title: 'Develop', desc: 'Clean, tested code built for your stack.' },
                { step: '05', title: 'Launch', desc: 'Deployed, verified and handed over with documentation.' },
                { step: '06', title: 'Evolve', desc: 'Support, metrics and iteration after launch.' },
              ].map(({ step, title, desc }, _i) => (
                <div key={step} className="relative rounded-2xl border p-6 transition-all duration-500 hover:border-indigo-500/50 bg-white/5 ">
                  <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-sm font-bold mb-4">{step}</div>
                  <h3 className="text-lg font-semibold text-white mb-2 tracking-tight">{title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — TECHNOLOGY STACK */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(53,215,232,0.06),transparent_40%)]"/>
        <div className="max-w-7xl mx-auto px-6 ">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white">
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
              <div key={title} className={`rounded-2xl border p-6 transition-all duration-500 hover:border-indigo-500/50 bg-white/5 `}>
                <h3 className="text-lg font-semibold text-white mb-4 tracking-tight">{title}</h3>
                <ul className="text-sm text-slate-400 space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-indigo-500/50 rounded-full"/>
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
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(98,91,255,0.08),transparent_40%)]"/>
        <div className="max-w-7xl mx-auto px-6 ">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white">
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
              <div key={industry} className={`rounded-2xl border p-6 transition-all duration-500 hover:border-indigo-500/50 bg-white/5 `}>
                <h3 className="text-lg font-semibold text-white mb-3 tracking-tight">{industry}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Digital solutions tailored to the operating context of {industry.toLowerCase()}.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09 — BLOG & INSIGHTS */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(53,215,232,0.06),transparent_40%)]"/>
        <div className="max-w-7xl mx-auto px-6 ">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white">
              Insights for a Smarter Digital Future.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {posts.length > 0 ? (
              posts.slice(0, 3).map((p) => (
                <div key={p.slug} className="rounded-2xl border p-6 transition-all duration-500 hover:border-indigo-500/50 bg-white/5">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">{p.category_id ? 'Insights' : 'Articles'}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">{p.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{p.excerpt ?? ''}</p>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{new Date(p.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })} · 5 min read</span>
                    <Link to={`/blog/${p.slug}`} className="text-sm font-semibold text-cyan-400 inline-flex items-center gap-1 hover:text-cyan-300 transition">
                      Read article<ArrowRight className="w-3 h-3 ml-0.5"/>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-slate-400 text-center col-span-full">No published articles available yet.</p>
            )}
          </div>

          <div className="flex justify-center mt-12">
            <Link to="/blog" className="btn-secondary px-10 py-3">Explore All Articles</Link>
          </div>
        </div>
      </section>

      {/* SECTION 10 — FAQ */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(53,215,232,0.06),transparent_40%)]"/>
        <div className="max-w-7xl mx-auto px-6 ">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white">
              Questions? Let's Make Things Clear.
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 — FINAL CTA */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(98,91,255,0.08),transparent_40%)]"/>
        <div className="max-w-7xl mx-auto px-6 ">
          <div className="relative rounded-[3rem] bg-gradient-to-br from-indigo-600 to-[#071426] p-12 md:p-20 text-center overflow-hidden">
            <div className="absolute inset-0 -z-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9ImciIGN4PSI1MCUiIGN5PSI1MCUiIHI9IjUwJSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSJyZ2JhKDk4LDk4LDI1NSwwLjAyKSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0icmdiYSg5OCw5OCwyNTUsMCkiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2cpIi8+PC9zdmc+')] opacity-20 pointer-events-none"/>
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-4 text-white">
              Have an Idea? Let's Turn It Into Something Powerful.
            </h2>
            <p className="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Whether you're building your first website, modernizing your business operations or developing your next digital product, we're ready to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary flex items-center justify-center gap-2">
                Start Your Project <ArrowRight className="w-4 h-4 ml-1"/>
              </Link>
              <a href={`mailto:${contact.email || 'hello@example.com'}`} className="btn-secondary flex items-center justify-center gap-2">
                Talk to Our Team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12 — FOOTER */}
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
              <h4 className="font-semibold text-white mb-6">Portfolio</h4>
              <ul className="text-sm text-slate-400 space-y-3">
                {projects.length > 0 ? (
                  projects.map((p) => (
                    <li key={p.slug}><Link to={`/portfolio/${p.slug}`} className="hover:text-cyan-400 transition">{p.title}</Link></li>
                  ))
                ) : (
                  <>
                    <li><Link to="/portfolio" className="hover:text-cyan-400 transition">Kallazhagar Industries</Link></li>
                    <li><Link to="/portfolio" className="hover:text-cyan-400 transition">Billing Management</Link></li>
                    <li><Link to="/portfolio" className="hover:text-cyan-400 transition">Kalla Motors</Link></li>
                  </>
                )}
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-12 border-t border-indigo-500/20 pt-8">
            <div>
              <h4 className="font-semibold text-white mb-6">Contact</h4>
              <p className="text-sm text-slate-400 mb-2 flex items-center gap-2">
                <Mail className="w-3 h-3 text-indigo-400"/> {contact.email || 'kallatech23@gmail.com'}
              </p>
              <p className="text-sm text-slate-400 mb-2 flex items-center gap-2">
                <Phone className="w-3 h-3 text-indigo-400"/> {contact.phone || '+91 98765 43210'}
              </p>
              <p className="text-sm text-slate-400 mb-2 flex items-center gap-2">
                <Phone className="w-3 h-3 text-indigo-400"/> {contact.whatsapp || '+91 98765 43210'}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-6">Follow</h4>
              <p className="text-xs text-slate-500 mb-3">
                {(social.linkedin ? 'LinkedIn · ' : '')}{(social.instagram ? 'Instagram · ' : '')}{(social.facebook ? 'Facebook' : '')}{(social.linkedin || social.instagram || social.facebook ? '' : 'LinkedIn · Instagram · Facebook')}
              </p>
              <div className="flex gap-3">
                {social.linkedin ? (
                  <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg border border-indigo-500/30 flex items-center justify-center text-indigo-400 hover:text-white hover:bg-indigo-500/20 transition">
                    <Linkedin className="w-4 h-4"/>
                  </a>
                ) : null}
                {social.instagram ? (
                  <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg border border-indigo-500/30 flex items-center justify-center text-indigo-400 hover:text-white hover:bg-indigo-500/20 transition">
                    <Instagram className="w-4 h-4"/>
                  </a>
                ) : null}
                {social.facebook ? (
                  <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg border border-indigo-500/30 flex items-center justify-center text-indigo-400 hover:text-white hover:bg-indigo-500/20 transition">
                    <Facebook className="w-4 h-4"/>
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          <div className="border-t border-indigo-500/20 pt-8 mt-8">
            <p className="text-xs text-slate-500 text-center">
              <Link to="/privacy-policy" className="hover:text-cyan-400 transition">Privacy Policy</Link> ·
              <Link to="/terms-and-conditions" className="hover:text-cyan-400 transition">Terms and Conditions</Link> ·
              <Link to="/sitemap.xml" className="hover:text-cyan-400 transition">Sitemap</Link> ·
              {footerText}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-white/10 rounded-xl bg-white/5 overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-6 py-4 text-left text-sm font-medium text-slate-300 hover:text-white transition"
      >
        {q}
        <ChevronRight className={`w-4 h-4 text-indigo-400 transition-transform duration-300 ${open ? 'rotate-90' : ''}`}/>
      </button>
      {open && (
        <div className="px-6 pb-4 text-sm text-slate-400 leading-relaxed">
          {a}
        </div>
      )}
    </div>
  );
}
