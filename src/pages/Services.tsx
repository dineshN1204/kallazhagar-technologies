import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getPublishedServices } from '@/lib/data';
import { CtaBand, PageHero, PageState, Reveal, SectionHead, ServiceIcon, Ticker } from '@/components/ui/page';

const processSteps = ['Discover', 'Strategize', 'Design', 'Develop', 'Launch', 'Evolve'];

export default function Services() {
  const [services, setServices] = useState<{ title: string; slug: string; summary: string; icon: string | null }[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const rows = await getPublishedServices();
        if (cancelled) return;
        setServices(rows.map((s) => ({ title: s.title, slug: s.slug, summary: s.summary ?? '', icon: s.icon ?? null })));
      } catch {
        if (cancelled) return;
        setError(true);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  if (error) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Services | Kallazhagar Technologies" description="Technology solutions designed around your business." path="/services" type="website" />
        <Nav />
        <PageState title="Could not load services." text="Please try again in a moment.">
          <button onClick={() => window.location.reload()} className="btn-primary">Try again</button>
        </PageState>
      </div>
    );
  }

  if (services === null) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Services | Kallazhagar Technologies" description="Technology solutions designed around your business." path="/services" type="website" />
        <Nav />
        <PageState title="Loading services…" text="We're preparing the latest solutions." />
      </div>
    );
  }

  if (services.length === 0) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Services | Kallazhagar Technologies" description="No published services yet." path="/services" type="website" />
        <Nav />
        <PageState title="Technology Solutions Designed Around Your Business." text="No published services available yet.">
          <Link to="/contact" className="btn-primary">Start a Project <ArrowRight className="h-4 w-4" /></Link>
        </PageState>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageSEO
        title="Technology Solutions Designed Around Your Business."
        description="Choose the solution that matches your challenge. Website design, custom web applications, AI automation, UI/UX design, e-commerce and SEO."
        path="/services"
        type="website"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Services', url: canonicalUrl('/services') },
        ]}
      />
      <Nav />

      <PageHero
        eyebrow="Services"
        title="Technology solutions designed around your"
        accent="business."
        sub="Choose the solution that matches your challenge. Each service below links to a detailed page with scope, features and next steps."
      >
        <div className="overflow-hidden rounded-3xl border border-white/12 bg-white/[0.06] backdrop-blur-md">
          <div className="grid grid-cols-2 divide-x divide-white/10">
            <div className="px-6 py-6">
              <p className="font-display text-4xl font-extrabold text-white">{services.length}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Published services</p>
            </div>
            <div className="px-6 py-6">
              <p className="font-display text-4xl font-extrabold text-volt">{processSteps.length}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Process steps</p>
            </div>
          </div>
          <p className="border-t border-white/10 px-6 py-4 font-hand text-xl text-volt">pick the one that fits your challenge ↓</p>
        </div>
      </PageHero>

      <Ticker items={services.map((s) => s.title)} />

      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            <li><Link to="/" className="transition hover:text-ink">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">Services</li>
          </ol>
        </nav>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 0.08} className={i === 0 ? 'sm:col-span-2' : ''}>
              <Link
                to={`/services/${s.slug}`}
                className={`group flex h-full flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt ${
                  i === 0
                    ? 'border-ink bg-ink text-white shadow-[0_30px_70px_rgba(5,11,20,0.35)]'
                    : 'border-ink/10 bg-white text-ink hover:border-ink/30 hover:shadow-[0_24px_50px_rgba(5,11,20,0.12)]'
                }`}
              >
                <span className={`font-mono text-xs font-bold ${i === 0 ? 'text-volt' : 'text-ink/40'}`}>{String(i + 1).padStart(2, '0')}</span>
                <span className={`mt-6 flex h-12 w-12 items-center justify-center rounded-2xl ${i === 0 ? 'bg-volt text-ink' : 'bg-ink/[0.06] text-ink'}`}>
                  <ServiceIcon icon={s.icon ?? undefined} />
                </span>
                <h2 className="mt-6 font-display text-xl font-bold tracking-tight">{s.title}</h2>
                <p className={`mt-3 text-sm leading-relaxed ${i === 0 ? 'text-white/60' : 'text-slate-600'}`}>{s.summary}</p>
                <span className={`mt-auto inline-flex items-center gap-1 pt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${i === 0 ? 'text-volt' : 'text-ink'}`}>
                  Learn more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-24">
          <SectionHead eyebrow="How an engagement works" title="From first conversation" accent="to launch, and beyond." />
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, i) => (
              <li key={step} className="relative">
                <span aria-hidden="true" className="font-display text-5xl font-extrabold tracking-tight text-ink/10">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="-mt-2 font-display text-xl font-bold tracking-tight text-ink">{step}</h3>
                <span aria-hidden="true" className="mt-4 block h-1.5 w-10 rounded-full bg-volt" />
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mt-20">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-ink/10 bg-white p-8">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">Not sure which service fits?</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">Tell us your challenge and we will reply with next steps and a rough outline.</p>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
              Start a Project <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <CtaBand
          className="mt-16"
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
