import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Nav } from '@/components/layout/nav';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';

const vision = [
  'Digital systems that serve real workflows.',
  'Custom software over off-the-shelf compromise.',
  'Engineering that lasts beyond launch day.',
];

const mission = [
  { t: 'Websites', d: 'Corporate, business and landing pages built responsively.', c: 'indigo' },
  { t: 'Custom software', d: 'Dashboards, management systems and SaaS platforms.', c: 'cyan' },
  { t: 'AI & automation', d: 'Assistants, chatbots and workflow integrations.', c: 'indigo' },
  { t: 'UI/UX design', d: 'Product interfaces and design systems.', c: 'cyan' },
  { t: 'E-commerce', d: 'Online ordering and product management.', c: 'indigo' },
  { t: 'SEO & growth', d: 'Technical SEO and performance optimization.', c: 'cyan' },
];

const approach = [
  { n: '01', t: 'Discover', d: 'Learn your goals, constraints and users before proposing anything.' },
  { n: '02', t: 'Design', d: 'Interfaces and architecture validated before a line of code.' },
  { n: '03', t: 'Develop', d: 'Clean, tested code built on React, TypeScript and PostgreSQL.' },
  { n: '04', t: 'Launch', d: 'Deployed, verified and handed over with documentation.' },
  { n: '05', t: 'Support', d: 'Maintenance, monitoring and iteration after launch.' },
  { n: '06', t: 'Evolve', d: 'Metrics-driven improvements as your business grows.' },
];

const diff = [
  { t: 'Business-first thinking', d: 'Every solution starts with your challenge, not the tech stack.', c: 'indigo' },
  { t: 'Tailored solutions', d: 'Custom-built around your workflows, not off-the-shelf compromises.', c: 'cyan' },
  { t: 'Scalable architecture', d: 'Systems designed to grow with your users, data and traffic.', c: 'indigo' },
  { t: 'User-centered design', d: 'Interfaces built for real people, with accessibility from day one.', c: 'cyan' },
  { t: 'Reliable support', d: 'Maintenance and iteration after launch, not a handoff and goodbye.', c: 'indigo' },
  { t: 'Transparent process', d: 'Discover, strategize, design, develop, launch, evolve — documented.', c: 'cyan' },
];

const commitment = [
  { t: 'Honest estimates', d: 'Scope, timeline and pricing discussed before work begins.' },
  { t: 'No invented outcomes', d: 'We do not publish statistics, testimonials or ROI we cannot verify.' },
  { t: 'Clear documentation', d: 'Every handover includes the records you need to run the system.' },
  { t: 'Ongoing support', d: 'Launch is the start of support, not the end of the relationship.' },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -100px 0px' },
    );
    root.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el as Element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-navy text-white selection:bg-indigo-500/30" ref={containerRef}>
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
      <Nav />

      {/* 1. Company Introduction */}
      <section className="relative px-6 pt-20 pb-32 lg:pt-28 lg:pb-40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(98,91,255,0.14),transparent_60%)]"/>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-7 reveal-on-scroll">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight leading-tight mb-8 text-white">
                Technology With Purpose.<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-indigo-600">Innovation With Impact.</span>
              </h1>
              <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-xl mb-10">
                Kallazhagar Technologies is a digital engineering company that transforms business ideas into powerful
                digital products and intelligent business solutions. We do more than build websites — we help businesses
                establish a powerful digital presence, automate repetitive operations, develop customized software and grow
                through technology.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="px-5 py-3 rounded-xl border border-white/10 bg-white/5 text-indigo-400 text-xs font-mono font-semibold uppercase tracking-wider">Digital engineering</div>
                <div className="px-5 py-3 rounded-xl border border-white/10 bg-white/5 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider">Real outcomes</div>
              </div>
            </div>
            <div className="lg:col-span-5 flex justify-center reveal-on-scroll delay-800">
              <div className="relative w-full max-w-[460px] aspect-square">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-transparent rounded-full blur-3xl -z-10"/>
                <div className="relative w-full h-full rounded-3xl border border-indigo-500/20 bg-white/5 overflow-hidden shadow-[0_0_60px_rgba(98,91,255,0.25)]">
                  <div className="inset-0 flex items-center justify-center p-10">
                    <div className="text-8xl font-display font-bold text-indigo-400/10 tracking-tighter">K</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-6 pb-24 lg:pb-32 reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl border border-white/10 bg-white/5 p-8 lg:p-12">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-600/20 to-navy/90 rounded-3xl blur-sm"/>
            <div className="relative p-8 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="font-display font-bold text-xl text-white mb-3 tracking-tight">Our philosophy</h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                We engineer better ways for businesses to work, connect and grow — combining the visual
                sophistication of a premium technology studio with the credibility of an enterprise software company.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Vision */}
      <section className="py-20 lg:py-28 relative overflow-hidden reveal-on-scroll">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(53,215,232,0.06),transparent_50%)]"/>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white">Shape how businesses meet their future.</h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">A world where every business — regardless of size — can run on technology built around its actual work, not around software compromises.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {vision.map((v) => (
              <div key={v} className="relative p-8 rounded-2xl border border-white/10 bg-white/5">
                <div className="w-2 h-24 bg-indigo-500/40 rounded-full mx-auto mb-6"/>
                <p className="text-slate-300 text-sm leading-relaxed text-center">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Mission */}
      <section className="py-20 lg:py-28 px-6 reveal-on-scroll">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white">Build digital experiences that move business forward.</h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">We partner with teams to design, develop and launch websites, web applications, automation and AI integrations — scoped to the problem, not to a price list.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mission.map((m, i) => {
              const ring = m.c === 'indigo' ? 'border-indigo-500/20 text-indigo-400 bg-indigo-500/5' : 'border-cyan-500/20 text-cyan-400 bg-cyan-500/5';
              return (
                <div key={m.t} className={`relative p-8 rounded-2xl border bg-white/5 delay-${i * 100} hover:border-${m.c}-500/40 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(${m.c === 'indigo' ? '98,91,255' : '53,215,232'},0.12)] transition-all duration-500 ${ring}`}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 ring-1 ring-inset ${ring}">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      {m.c === 'indigo' ? (
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                      ) : (
                        <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      )}
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 tracking-tight">{m.t}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{m.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Our Approach to Technology */}
      <section className="py-24 lg:py-32 relative overflow-hidden reveal-on-scroll">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(98,91,255,0.06),transparent_50%)]"/>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white">Our Approach to Technology.</h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">We start from your business constraint and work backward to the stack — never the other way around.</p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/10 hidden lg:block"/>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {approach.map((a, i) => (
                <div key={a.n} className={`relative p-8 rounded-2xl border bg-white/5 delay-${i * 120} hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-500`}>
                  <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold mb-5 ring-8 ring-indigo-600/20">{a.n}</div>
                  <h3 className="text-lg font-bold text-white mb-2 tracking-tight">{a.t}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{a.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. What Makes Us Different */}
      <section className="py-20 lg:py-28 px-6 reveal-on-scroll">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white">What Makes Us Different.</h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">We build what actually works for your operation — not what looks good in a demo.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {diff.map((d, i) => {
              const filled = i % 2 === 0;
              return (
                <div key={d.t} className={`relative p-8 rounded-2xl border transition-all duration-500 delay-${i * 100} ${filled ? 'bg-white/5 border-white/10 hover:border-indigo-500/50 hover:bg-white/10 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(98,91,255,0.12)]' : 'bg-white/3 border-white/5 hover:border-cyan-500/50 hover:bg-white/5 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(53,215,232,0.1)]'}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 ring-1 ring-inset ${d.c === 'indigo' ? 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' : 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      {d.c === 'indigo' ? (
                        <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      ) : (
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                      )}
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 tracking-tight">{d.t}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{d.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Commitment to Clients */}
      <section className="py-20 lg:py-28 relative overflow-hidden reveal-on-scroll">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(53,215,232,0.06),transparent_50%)]"/>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white">Our Commitment to Clients.</h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">We do not fabricate history or inflate outcomes. What we show is what we can deliver.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {commitment.map((c) => (
              <div key={c.t} className="p-8 rounded-2xl border border-white/10 bg-white/5 text-center delay-${commitment.indexOf(c) * 100} hover:border-indigo-500/40 transition-all duration-500">
                <svg className="w-10 h-10 text-indigo-400 mx-auto mb-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                <h3 className="text-lg font-bold text-white mb-2 tracking-tight">{c.t}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="py-24 lg:py-32 px-6 reveal-on-scroll">
        <div className="max-w-2xl mx-auto">
          <div className="relative rounded-[3rem] bg-gradient-to-br from-indigo-600 to-navy/90 p-12 md:p-20 text-center overflow-hidden">
            <div className="absolute inset-0 -z-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9ImciIGN4PSI1MCUiIGN5PSI1MCUiIHI9IjUwJSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSJyZ2JhKDk4LDk4LDI1NSwwLjAyKSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0icmdiYSg5OCw5OCwyNTUsMCkiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2cpIi8+PC9zdmc+')] opacity-20 pointer-events-none"/>
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-6 text-white">Share your vision.</h2>
            <p className="text-indigo-100 mb-10 max-w-lg mx-auto leading-relaxed">Tell us your goals and we will craft a digital experience tailored to them.</p>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-semibold bg-indigo-600 text-white hover:bg-indigo-500 transition shadow-[0_0_20px_rgba(98,91,255,0.35)]">
              Start a Project <ArrowRight className="w-4 h-4"/>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
