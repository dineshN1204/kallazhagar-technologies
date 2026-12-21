import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { FaqItem, Reveal, SectionHead, ServiceIcon, Ticker } from '@/components/ui/page';
import { motion, useReducedMotion } from 'motion/react';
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

const processSteps = [
  { step: '01', title: 'Discover', desc: 'We learn your business, goals and constraints.' },
  { step: '02', title: 'Strategize', desc: 'A plan shaped around your timeline and budget.' },
  { step: '03', title: 'Design', desc: 'Interfaces and architecture before a line of code.' },
  { step: '04', title: 'Develop', desc: 'Clean, tested code built for your stack.' },
  { step: '05', title: 'Launch', desc: 'Deployed, verified and handed over with documentation.' },
  { step: '06', title: 'Evolve', desc: 'Support, metrics and iteration after launch.' },
];

const stackGroups = [
  { title: 'Frontend', items: ['React 19', 'TypeScript', 'Tailwind CSS', 'React Router'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'REST APIs'] },
  { title: 'Database', items: ['PostgreSQL', 'Supabase', 'Row Level Security'] },
  { title: 'AI & Automation', items: ['AI assistants', 'Workflow automation', 'Intelligent integrations'] },
  { title: 'Infrastructure', items: ['Cloud hosting', 'CI/CD', 'Performance optimization'] },
  { title: 'Design', items: ['Design systems', 'Product interface', 'Accessibility'] },
];

const industries = ['Manufacturing', 'Automotive', 'Retail & E-commerce', 'Education', 'Professional Services', 'Small & Medium Businesses', 'Startups'];

const whyUs = [
  { title: 'Business-First Thinking', desc: 'Every solution starts with your business challenge, not the tech stack.' },
  { title: 'Tailored Technology Solutions', desc: 'Custom-built software shaped around your workflows, not off-the-shelf compromises.' },
  { title: 'Modern Development Practices', desc: 'React, TypeScript, Node.js and PostgreSQL with CI-backed delivery.' },
  { title: 'Scalable Architecture', desc: 'Systems designed to grow with your users, data and traffic.' },
  { title: 'User-Centered Design', desc: 'Interfaces built for real people, with usability and accessibility from day one.' },
  { title: 'Reliable Technical Support', desc: 'Ongoing maintenance and support after launch, not a handoff and goodbye.' },
];

export default function Home() {
  const [settings, setSettings] = useState<Record<string, unknown> | null>(null);
  const [services, setServices] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const reduce = useReducedMotion();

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
      <div className="min-h-screen bg-ink text-white">
        <PageSEO title="Kallazhagar Technologies" description="Technology that moves your business forward." path="/" type="website" />
        <Nav />
        <section className="flex min-h-[70vh] items-center justify-center px-6" aria-busy="true" aria-label="Loading">
          <div className="text-center">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border-2 border-volt/40">
              <ArrowRight className="h-6 w-6 animate-pulse text-volt" />
            </div>
            <p className="font-display text-2xl font-bold">Loading…</p>
            <p className="mt-2 text-sm text-white/50">Preparing the experience.</p>
          </div>
        </section>
      </div>
    );
  }

  const contact = (settings?.contact as Record<string, string> | undefined) ?? {};
  const social = (settings?.social as Record<string, string> | undefined) ?? {};
  const footerText = (settings?.footer_text as string | undefined) ?? '© 2026 Kallazhagar Technologies. All rights reserved.';
  const tickerItems = services.length > 0
    ? services.map((s: any) => s.title)
    : ['Websites', 'Web Apps', 'AI Automation', 'UI/UX Design', 'E-commerce', 'SEO'];
  const heroAnim = reduce ? {} : { initial: { opacity: 0, y: 36 }, animate: { opacity: 1, y: 0 } };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageSEO
        title="Technology That Moves Your Business Forward."
        description="We design and build powerful digital experiences, intelligent applications and automated business solutions that turn ambitious ideas into real business outcomes."
        path="/"
        type="website"
        breadcrumbs={[{ name: 'Home', url: canonicalUrl('/') }]}
      />
      <Nav />

      {/* HERO — dark editorial (Slash) + loud accent (Crazy Creative) */}
      <header className="relative overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div aria-hidden="true" className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-volt/15 blur-[140px]" />
        <div aria-hidden="true" className="absolute -bottom-52 left-1/4 h-[420px] w-[420px] rounded-full bg-sunshine/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-16 lg:grid-cols-12 lg:pb-32 lg:pt-24">
          <div className="min-w-0 lg:col-span-7">
            <motion.p {...heroAnim} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="eyebrow text-volt">
              <span className="h-px w-8 bg-volt" aria-hidden="true" /> Digital Engineering
            </motion.p>
            <motion.h1
              {...heroAnim}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-[2.55rem] font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.2rem]"
            >
              Technology that moves your business{' '}
              <span className="font-serifit font-normal italic tracking-normal text-volt">forward.</span>
            </motion.h1>
            <motion.p
              {...heroAnim}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-white/65 md:text-xl"
            >
              We design and build powerful digital experiences, intelligent applications and automated business
              solutions that turn ambitious ideas into real business outcomes.
            </motion.p>
            <motion.div {...heroAnim} transition={{ duration: 0.7, delay: 0.36, ease: [0.22, 1, 0.36, 1] }} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link to="/contact" className="btn-primary">
                Let&apos;s build something great <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
              >
                <Play className="h-4 w-4" /> Explore our work
              </Link>
            </motion.div>
            <motion.p {...heroAnim} transition={{ duration: 0.7, delay: 0.48, ease: [0.22, 1, 0.36, 1] }} className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
              <span className="text-volt">Build smarter.</span>
              <span aria-hidden="true" className="text-white/25">/</span><span>Work faster.</span>
              <span aria-hidden="true" className="text-white/25">/</span><span>Grow further.</span>
              {projects.length > 0 && <><span aria-hidden="true" className="text-white/25">/</span><span>{projects.length} published project{projects.length === 1 ? '' : 's'}</span></>}
            </motion.p>
          </div>

          {/* Capability panel — product-style UI, real counts only */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 44, rotate: 1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-w-0 lg:col-span-5"
          >
            <p aria-hidden="true" className="absolute -top-9 right-2 hidden rotate-[-4deg] font-hand text-2xl text-volt lg:block">
              real work, scroll down ↓
            </p>
            <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.06] shadow-[0_40px_120px_rgba(0,0,0,0.5)] backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white/55">How we work</span>
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-volt" />
                </span>
              </div>
              <ul className="divide-y divide-white/8">
                {processSteps.slice(0, 4).map((s) => (
                  <li key={s.step} className="flex items-center gap-4 px-6 py-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-volt/15 font-mono text-xs font-bold text-volt">{s.step}</span>
                    <span className="min-w-0">
                      <span className="block font-display font-bold text-white">{s.title}</span>
                      <span className="block truncate text-sm text-white/50">{s.desc}</span>
                    </span>
                    <Check className="ml-auto h-4 w-4 shrink-0 text-volt" aria-hidden="true" />
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 divide-x divide-white/10 border-t border-white/10">
                <div className="px-6 py-5">
                  <p className="font-display text-3xl font-extrabold text-white">{services.length || '—'}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Published services</p>
                </div>
                <div className="px-6 py-5">
                  <p className="font-display text-3xl font-extrabold text-volt">{projects.length || '—'}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Published projects</p>
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="absolute -bottom-5 -left-5 -z-10 h-28 w-28 rounded-3xl bg-sunshine/80 rotate-6" />
          </motion.div>
        </div>
        <Ticker items={tickerItems} />
      </header>

      {/* SERVICES — bento */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead eyebrow="What we do" title="Not just technology. A better way to" accent="grow." />
          <Reveal delay={0.1}>
            <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
              All services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
          We partner with ambitious teams to establish a digital presence, automate repetitive operations and build
          custom software that grows with the business.
        </p>

        {services.length > 0 ? (
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((card: any, i: number) => (
              <Reveal key={card.title} delay={(i % 4) * 0.08} className={i === 0 ? 'sm:col-span-2 lg:row-span-1' : ''}>
                <Link
                  to={`/services/${card.slug || card.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`group flex h-full flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt ${
                    i === 0 ? 'border-ink bg-ink text-white shadow-[0_30px_70px_rgba(5,11,20,0.35)]' : 'border-ink/10 bg-white text-ink hover:border-ink/30 hover:shadow-[0_24px_50px_rgba(5,11,20,0.12)]'
                  }`}
                >
                  <span className={`font-mono text-xs font-bold ${i === 0 ? 'text-volt' : 'text-ink/40'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={`mt-6 flex h-12 w-12 items-center justify-center rounded-2xl ${i === 0 ? 'bg-volt text-ink' : 'bg-ink/[0.06] text-ink'}`}>
                    <ServiceIcon icon={card.icon} />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold tracking-tight">{card.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${i === 0 ? 'text-white/60' : 'text-slate-600'}`}>{card.summary}</p>
                  <span className={`mt-auto inline-flex items-center gap-1 pt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${i === 0 ? 'text-volt' : 'text-ink'}`}>
                    Learn more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-14 rounded-3xl border border-dashed border-ink/20 p-10 text-center text-slate-500" role="status">No published services available yet.</p>
        )}
      </section>

      {/* PROJECTS — dark editorial */}
      <section className="bg-ink py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHead dark eyebrow="Selected work" title="Real projects. Practical solutions." accent="Impact." />
            <Reveal delay={0.1}>
              <Link to="/portfolio" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
                View all projects <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <p className="mt-6 max-w-2xl text-lg text-white/55">Published work across manufacturing, business management and automotive digital platforms.</p>

          {projects.length > 0 ? (
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {projects.map((p: any, i: number) => (
                <Reveal key={p.slug} delay={i * 0.08}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/12 bg-white/[0.05] transition-all duration-300 hover:-translate-y-1.5 hover:border-volt/50">
                    <div className="relative h-48 overflow-hidden bg-white/5">
                      <img
                        src={p.media?.[0] ?? `/projects/${p.slug}/screenshot.png`}
                        alt={`${p.title} screenshot`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-volt px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">{p.category}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <h3 className="font-display text-xl font-bold tracking-tight">{p.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/55">{p.summary ?? ''}</p>
                      <div className="mt-auto flex items-center justify-between pt-6">
                        <Link to={`/portfolio/${p.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-volt hover:text-white">
                          Case study <ArrowRight className="h-4 w-4" />
                        </Link>
                        {p.project_url && p.project_url !== '#' ? (
                          <a href={p.project_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60 hover:text-volt">
                            Live site <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-14 rounded-3xl border border-dashed border-white/20 p-10 text-center text-white/50" role="status">No published projects available yet.</p>
          )}
        </div>
      </section>

      {/* WHY US — bento with one dark anchor cell */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <SectionHead eyebrow="Why Kallazhagar" title="Your vision. Our engineering." accent="One outcome." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.08}>
              <div className={`h-full rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                i === 0
                  ? 'flex flex-col justify-between border-ink bg-ink text-white'
                  : 'border-ink/10 bg-white hover:border-ink/30 hover:shadow-[0_24px_50px_rgba(5,11,20,0.10)]'
              }`}>
                <span aria-hidden="true" className={`flex h-11 w-11 items-center justify-center rounded-2xl font-mono text-sm font-bold ${i === 0 ? 'bg-volt text-ink' : 'bg-ink/[0.06] text-ink'}`}>◆</span>
                <div className="pt-8">
                  <h3 className="font-display text-xl font-bold tracking-tight">{item.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${i === 0 ? 'text-white/60' : 'text-slate-600'}`}>{item.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Ticker items={['React 19', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Supabase', 'Node.js', 'AI Automation']} reverse />

      {/* PROCESS */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <SectionHead eyebrow="How it works" title="From first conversation" accent="to launch, and beyond." />
        <ol className="relative mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <span aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-ink/10 lg:block" />
          {processSteps.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.07}>
              <li className="relative">
                <span className="relative z-10 font-display text-6xl font-extrabold tracking-tight text-ink/10">{s.step}</span>
                <h3 className="-mt-3 font-display text-2xl font-bold tracking-tight text-ink">{s.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600">{s.desc}</p>
                <span aria-hidden="true" className="mt-5 block h-1.5 w-10 rounded-full bg-volt" />
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* STACK */}
      <section className="border-y border-ink/10 bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead center eyebrow="Technology stack" title="Built with modern" accent="technologies." />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stackGroups.map((g, i) => (
              <Reveal key={g.title} delay={(i % 3) * 0.08}>
                <div className="h-full rounded-3xl border border-ink/10 bg-background p-7 transition hover:border-ink/30">
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-ink/60">{g.title}</h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((item) => (
                      <li key={item} className="rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-sm font-medium text-ink">{item}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:py-28">
        <SectionHead eyebrow="Industries" title="Technology across different" accent="business worlds." />
        <ul className="mt-12 flex flex-wrap gap-3">
          {industries.map((industry, i) => (
            <Reveal key={industry} delay={i * 0.05}>
              <li className="group cursor-default rounded-full border border-ink/15 bg-white px-6 py-3.5 transition hover:border-ink hover:bg-ink hover:text-white">
                <span className="font-display font-bold tracking-tight">{industry}</span>
                <span className="mt-0.5 block text-xs text-slate-500 group-hover:text-white/60">Digital solutions tailored to {industry.toLowerCase()}.</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* BLOG */}
      <section className="border-t border-ink/10 bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHead eyebrow="Insights" title="Insights for a smarter" accent="digital future." />
            <Reveal delay={0.1}>
              <Link to="/blog" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
                Explore all articles <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          {posts.length > 0 ? (
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {posts.slice(0, 3).map((p: any, i: number) => (
                <Reveal key={p.slug} delay={i * 0.08}>
                  <article className="flex h-full flex-col rounded-3xl border border-ink/10 bg-background p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/30 hover:shadow-[0_24px_50px_rgba(5,11,20,0.10)]">
                    <span className="w-fit rounded-full bg-ink px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-volt">{p.category_id ? 'Insights' : 'Articles'}</span>
                    <h3 className="mt-6 font-display text-xl font-bold leading-snug tracking-tight text-ink">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.excerpt ?? ''}</p>
                    <div className="mt-auto flex items-center justify-between pt-8">
                      <span className="font-mono text-[11px] text-slate-500">{new Date(p.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })} · 5 min read</span>
                      <Link to={`/blog/${p.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-ink hover:text-ink/60">
                        Read <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-14 rounded-3xl border border-dashed border-ink/20 p-10 text-center text-slate-500" role="status">No published articles available yet.</p>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 py-24 lg:py-32">
        <SectionHead center eyebrow="FAQ" title="Questions? Let&apos;s make" accent="things clear." />
        <div className="mt-14">
          {faqs.map((item, i) => (
            <FaqItem key={item.q} q={item.q} a={item.a} index={i} />
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-24 lg:pb-32">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-ink px-8 py-16 text-center text-white sm:px-12 lg:py-24">
            <div aria-hidden="true" className="absolute -top-32 left-1/2 h-80 w-[560px] -translate-x-1/2 rounded-full bg-volt/20 blur-[110px]" />
            <p aria-hidden="true" className="relative mx-auto w-fit rotate-[-3deg] font-hand text-2xl text-volt">your idea goes here →</p>
            <h2 className="relative mx-auto mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Have an idea? Let&apos;s turn it into something{' '}
              <span className="font-serifit font-normal italic text-volt">powerful.</span>
            </h2>
            <p className="relative mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
              Whether you&apos;re building your first website, modernizing your business operations or developing your
              next digital product, we&apos;re ready to help.
            </p>
            <div className="relative mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/contact" className="btn-white">
                Start your project <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${contact.email || 'kallatech23@gmail.com'}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
              >
                Talk to our team
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer contact={contact} social={social} projects={projects} footerText={footerText} />
    </div>
  );
}

