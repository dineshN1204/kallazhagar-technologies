import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { CtaBand, PageHero, Reveal, SectionHead, ServiceIcon } from '@/components/ui/page';

const visionPoints = [
  'Digital systems that serve real workflows.',
  'Custom software over off-the-shelf compromise.',
  'Engineering that lasts beyond launch day.',
];

const missionItems = [
  { t: 'Websites', d: 'Corporate, business and landing pages built responsively.', icon: 'globe' },
  { t: 'Custom software', d: 'Dashboards, management systems and SaaS platforms.', icon: 'code' },
  { t: 'AI & automation', d: 'Assistants, chatbots and workflow integrations.', icon: 'bot' },
  { t: 'UI/UX design', d: 'Product interfaces and design systems.', icon: 'palette' },
  { t: 'E-commerce', d: 'Online ordering and product management.', icon: 'cart' },
  { t: 'SEO & growth', d: 'Technical SEO and performance optimization.', icon: 'search' },
];

const approachSteps = [
  { n: '01', t: 'Discover', d: 'Learn your goals, constraints and users before proposing anything.' },
  { n: '02', t: 'Design', d: 'Interfaces and architecture validated before a line of code.' },
  { n: '03', t: 'Develop', d: 'Clean, tested code built on React, TypeScript and PostgreSQL.' },
  { n: '04', t: 'Launch', d: 'Deployed, verified and handed over with documentation.' },
  { n: '05', t: 'Support', d: 'Maintenance, monitoring and iteration after launch.' },
  { n: '06', t: 'Evolve', d: 'Metrics-driven improvements as your business grows.' },
];

const differenceItems = [
  { t: 'Business-first thinking', d: 'Every solution starts with your challenge, not the tech stack.' },
  { t: 'Tailored solutions', d: 'Custom-built around your workflows, not off-the-shelf compromises.' },
  { t: 'Scalable architecture', d: 'Systems designed to grow with your users, data and traffic.' },
  { t: 'User-centered design', d: 'Interfaces built for real people, with accessibility from day one.' },
  { t: 'Reliable support', d: 'Maintenance and iteration after launch, not a handoff and goodbye.' },
  { t: 'Transparent process', d: 'Discover, strategize, design, develop, launch, evolve — documented.' },
];

const commitmentItems = [
  { t: 'Honest estimates', d: 'Scope, timeline and pricing discussed before work begins.' },
  { t: 'No invented outcomes', d: 'We do not publish statistics, testimonials or ROI we cannot verify.' },
  { t: 'Clear documentation', d: 'Every handover includes the records you need to run the system.' },
  { t: 'Ongoing support', d: 'Launch is the start of support, not the end of the relationship.' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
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

      {/* HERO */}
      <PageHero
        eyebrow="Digital Engineering"
        title="Technology with purpose."
        accent="Innovation with impact."
        sub="Kallazhagar Technologies is a digital engineering company that transforms business ideas into powerful digital products and intelligent business solutions. We do more than build websites — we help businesses establish a powerful digital presence, automate repetitive operations, develop customized software and grow through technology."
      >
        <div className="relative">
          <p aria-hidden="true" className="absolute -top-9 right-2 hidden rotate-[-4deg] font-hand text-2xl text-volt lg:block">
            the studio at work
          </p>
          <div className="relative overflow-hidden rounded-3xl border border-white/12 shadow-[0_40px_120px_rgba(0,0,0,0.5)]">
            <img
              src="/images/about-hero.webp"
              alt="Developer writing code in a dark-themed code editor with terminal"
              className="aspect-[4/3] w-full object-cover"
              loading="eager"
              decoding="async"
            />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/70 to-transparent" />
          </div>
          <div aria-hidden="true" className="absolute -bottom-4 -right-4 -z-10 h-24 w-24 rotate-6 rounded-3xl bg-volt/80" />
        </div>
      </PageHero>

      {/* PHILOSOPHY — editorial pull-quote */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-ink/60">
              <span className="h-px w-8 bg-ink" aria-hidden="true" /> Our philosophy
            </p>
            <p aria-hidden="true" className="mt-6 font-serifit text-7xl leading-none text-volt">&ldquo;</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <blockquote className="font-serifit text-3xl italic leading-snug text-ink md:text-4xl lg:text-[2.6rem]">
              We engineer better ways for businesses to work, connect and grow — combining the visual
              sophistication of a premium technology studio with the credibility of an enterprise software company.
            </blockquote>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-lime-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
              Work with us <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* VISION */}
      <section className="border-y border-ink/10 bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead
            center
            eyebrow="Vision"
            title="Shape how businesses meet their"
            accent="future."
          />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-slate-600">
              A world where every business — regardless of size — can run on technology built around its actual work, not around software compromises.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {visionPoints.map((v, i) => (
              <Reveal key={v} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-ink/10 bg-background p-8 transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_24px_50px_rgba(5,11,20,0.10)]">
                  <span aria-hidden="true" className="block h-1.5 w-12 rounded-full bg-volt" />
                  <span className="mt-6 block font-mono text-xs font-bold text-ink/40">{String(i + 1).padStart(2, '0')}</span>
                  <p className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-ink">{v}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <SectionHead
          eyebrow="Mission"
          title="Build digital experiences that move business"
          accent="forward."
        />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            We partner with teams to design, develop and launch websites, web applications, automation and AI integrations — scoped to the problem, not to a price list.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {missionItems.map((m, i) => (
            <Reveal key={m.t} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-3xl border border-ink/10 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_24px_50px_rgba(5,11,20,0.10)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink/[0.06] text-ink transition-colors group-hover:bg-volt">
                  <ServiceIcon icon={m.icon} />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-ink">{m.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{m.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* APPROACH — dark */}
      <section className="bg-ink py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead
            dark
            eyebrow="Approach"
            title="Our approach to"
            accent="technology."
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
              We start from your business constraint and work backward to the stack — never the other way around.
            </p>
          </Reveal>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {approachSteps.map((a, i) => (
              <Reveal key={a.n} delay={(i % 3) * 0.08}>
                <li className="h-full rounded-3xl border border-white/12 bg-white/[0.05] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-volt/50">
                  <span aria-hidden="true" className="font-display text-5xl font-extrabold tracking-tight text-volt/25">{a.n}</span>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white">{a.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{a.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* DIFFERENCE */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <SectionHead
          eyebrow="Difference"
          title="What makes us"
          accent="different."
        />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            We build what actually works for your operation — not what looks good in a demo.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {differenceItems.map((d, i) => (
            <Reveal key={d.t} delay={(i % 3) * 0.08}>
              <div className={`h-full rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                i === 0
                  ? 'border-ink bg-ink text-white'
                  : 'border-ink/10 bg-white hover:border-ink/30 hover:shadow-[0_24px_50px_rgba(5,11,20,0.10)]'
              }`}>
                <span aria-hidden="true" className={`flex h-11 w-11 items-center justify-center rounded-2xl font-mono text-sm font-bold ${i === 0 ? 'bg-volt text-ink' : 'bg-ink/[0.06] text-ink'}`}>◆</span>
                <h3 className="mt-8 font-display text-xl font-bold tracking-tight">{d.t}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${i === 0 ? 'text-white/60' : 'text-slate-600'}`}>{d.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="border-t border-ink/10 bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead
            center
            eyebrow="Commitment"
            title="Our commitment to"
            accent="clients."
          />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-slate-600">
              We do not fabricate history or inflate outcomes. What we show is what we can deliver.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {commitmentItems.map((c, i) => (
              <Reveal key={c.t} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-ink/10 bg-background p-8 transition-all duration-300 hover:-translate-y-1 hover:border-ink/30">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-volt text-ink">
                    <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-bold tracking-tight text-ink">{c.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:py-28">
        <CtaBand
          title="Share your vision."
          accent="Tell us your goals."
          text="Tell us your goals and we will craft a digital experience tailored to them."
          primaryLabel="Start a Project"
        />
      </section>

      <Footer />
    </div>
  );
}
