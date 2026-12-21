import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl, serviceSchema } from '@/lib/seo';
import { getServiceBySlug } from '@/lib/data';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { CtaBand, FaqItem, PageHero, PageState, Reveal, ServiceIcon } from '@/components/ui/page';

const DEFAULT_PROCESS = ['Discover', 'Strategize', 'Design', 'Develop', 'Launch', 'Evolve'];

const DEFAULT_FEATURES = [
  'Responsive design across all devices',
  'Fast, accessible pages',
  'Content you can manage yourself',
  'Integrations with your existing tools',
  'Launch support and handover documentation',
];

type ServiceDetailData = {
  title: string;
  summary: string;
  icon: string | null;
  challenges: string[] | null;
  solution: string;
  scope_of_work: string | null;
  development_process: string[] | null;
  relevant_projects: string[] | null;
  faqs: Array<{ q: string; a: string }> | null;
};

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [service, setService] = useState<ServiceDetailData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const row = await getServiceBySlug(slug ?? '');
        if (cancelled) return;
        if (!row) { setError(true); return; }
        setService({
          title: row.title,
          summary: row.summary,
          icon: row.icon ?? null,
          challenges: row.challenges ?? null,
          solution: row.content ?? '',
          scope_of_work: row.scope_of_work ?? null,
          development_process: row.development_process ?? null,
          relevant_projects: row.relevant_projects ?? null,
          faqs: row.faqs ?? null,
        });
      } catch {
        if (cancelled) return;
        setError(true);
      }
    })();
    return () => { cancelled = true; };
  }, [slug]);

  if (error) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Service not found | Kallazhagar Technologies" description="The requested service is not published." path="/services" type="service" />
        <Nav />
        <PageState title="Service not found." text="This service is not published yet.">
          <Link to="/services" className="btn-primary">Back to Services <ArrowRight className="h-4 w-4" /></Link>
        </PageState>
      </div>
    );
  }

  if (service === null) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Service | Kallazhagar Technologies" description="Service detail." path="/services" type="service" />
        <Nav />
        <PageState title="Loading service…" text="Preparing the details." />
      </div>
    );
  }

  const serviceUrl = canonicalUrl(`/services/${slug}`);
  const processList = service.development_process && service.development_process.length > 0
    ? service.development_process
    : DEFAULT_PROCESS;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageSEO
        title={service.title}
        description={service.summary}
        path={`/services/${slug}`}
        type="service"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Services', url: canonicalUrl('/services') },
          { name: service.title, url: serviceUrl },
        ]}
        ld={serviceSchema({
          name: service.title,
          description: service.summary,
          url: serviceUrl,
          provider: 'Kallazhagar Technologies',
        })}
      />
      <Nav />

      <PageHero eyebrow="Service" title={service.title} sub={service.summary}>
        <div className="overflow-hidden rounded-3xl border border-white/12 bg-white/[0.06] backdrop-blur-md">
          <div className="flex items-center gap-4 border-b border-white/10 px-6 py-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-volt text-ink">
              <ServiceIcon icon={service.icon ?? undefined} />
            </span>
            <p className="font-display text-lg font-bold leading-tight text-white">{service.title}</p>
          </div>
          <dl className="divide-y divide-white/10">
            <div className="flex items-center justify-between px-6 py-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Process steps</dt>
              <dd className="font-display text-lg font-bold text-white">{processList.length}</dd>
            </div>
            <div className="flex items-center justify-between px-6 py-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">FAQs</dt>
              <dd className="font-display text-lg font-bold text-volt">{service.faqs?.length ?? 0}</dd>
            </div>
          </dl>
          <div className="border-t border-white/10 px-6 py-5">
            <Link to="/contact" className="btn-primary w-full">
              Start a Project <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </PageHero>

      <main className="mx-auto max-w-7xl px-6 pb-24 pt-12 lg:pb-32">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            <li><Link to="/" className="transition hover:text-ink">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/services" className="transition hover:text-ink">Services</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">{service.title}</li>
          </ol>
        </nav>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-8">
            <Reveal>
              <div className="grid gap-4 md:grid-cols-2">
                <section aria-labelledby="solution-heading" className="rounded-3xl bg-ink p-8 text-white">
                  <p className="eyebrow text-volt"><span className="h-px w-8 bg-volt" aria-hidden="true" /> Our solution</p>
                  <h2 id="solution-heading" className="mt-4 font-display text-2xl font-bold tracking-tight">What we build</h2>
                  <p className="mt-4 text-sm leading-relaxed text-white/65">{service.solution}</p>
                </section>
                <section aria-labelledby="scope-heading" className="rounded-3xl border border-ink/10 bg-white p-8">
                  <p className="eyebrow text-ink/50"><span className="h-px w-8 bg-ink" aria-hidden="true" /> Scope of work</p>
                  <h2 id="scope-heading" className="mt-4 font-display text-2xl font-bold tracking-tight text-ink">Defined around you</h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">{service.scope_of_work ?? 'Defined during discovery based on your requirements and timeline.'}</p>
                </section>
              </div>
            </Reveal>

            {service.challenges && service.challenges.length > 0 && (
              <Reveal>
                <section aria-labelledby="challenges-heading">
                  <p className="eyebrow text-ink/50"><span className="h-px w-8 bg-ink" aria-hidden="true" /> The problem</p>
                  <h2 id="challenges-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-ink">Business challenges we address</h2>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {service.challenges.map((c, i) => (
                      <li key={i} className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-white p-5 text-sm leading-relaxed text-slate-700">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-volt text-ink"><Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /></span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            )}

            <Reveal>
              <section aria-labelledby="features-heading">
                <p className="eyebrow text-ink/50"><span className="h-px w-8 bg-ink" aria-hidden="true" /> Included</p>
                <h2 id="features-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-ink">Main features</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {DEFAULT_FEATURES.map((f, i) => (
                    <li key={i} className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-white p-5 text-sm leading-relaxed text-slate-700">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-volt"><Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /></span>
                      {f}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="tech-heading" className="relative overflow-hidden rounded-3xl bg-ink p-8 text-white lg:p-10">
                <div aria-hidden="true" className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-volt/15 blur-[80px]" />
                <p className="eyebrow relative text-volt"><span className="h-px w-8 bg-volt" aria-hidden="true" /> Technology approach</p>
                <h2 id="tech-heading" className="relative mt-4 font-display text-2xl font-bold tracking-tight">React, TypeScript and PostgreSQL.</h2>
                <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-white/65">Built for your stack, deployed with CI-backed delivery.</p>
                <ul className="relative mt-6 flex flex-wrap gap-2">
                  {['React', 'TypeScript', 'PostgreSQL', 'CI-backed delivery'].map((t) => (
                    <li key={t} className="rounded-full border border-white/20 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">{t}</li>
                  ))}
                </ul>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="process-heading">
                <p className="eyebrow text-ink/50"><span className="h-px w-8 bg-ink" aria-hidden="true" /> How it works</p>
                <h2 id="process-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-ink">Development process</h2>
                <ol className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {processList.map((p, i) => (
                    <li key={i}>
                      <span aria-hidden="true" className="font-display text-4xl font-extrabold tracking-tight text-ink/15">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="-mt-1 font-display text-lg font-bold tracking-tight text-ink">{p}</h3>
                      <span aria-hidden="true" className="mt-3 block h-1.5 w-10 rounded-full bg-volt" />
                    </li>
                  ))}
                </ol>
              </section>
            </Reveal>

            {service.relevant_projects && service.relevant_projects.length > 0 && (
              <Reveal>
                <section aria-labelledby="related-heading">
                  <h2 id="related-heading" className="font-display text-3xl font-bold tracking-tight text-ink">Relevant projects</h2>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {service.relevant_projects.map((p, i) => (
                      <li key={i}>
                        <Link to="/portfolio" className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
                          {p} <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            )}

            {service.faqs && service.faqs.length > 0 && (
              <Reveal>
                <section aria-labelledby="faq-heading">
                  <p className="eyebrow text-ink/50"><span className="h-px w-8 bg-ink" aria-hidden="true" /> FAQ</p>
                  <h2 id="faq-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-ink">Frequently asked questions</h2>
                  <div className="mt-6">
                    {service.faqs.map((faq, i) => (
                      <FaqItem key={i} q={faq.q} a={faq.a} index={i} />
                    ))}
                  </div>
                </section>
              </Reveal>
            )}
          </div>

          <aside className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-24">
              <div className="rounded-3xl bg-ink p-8 text-white">
                <p aria-hidden="true" className="rotate-[-3deg] font-hand text-2xl text-volt">sounds like you?</p>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight">Start with {service.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/60">Tell us your goals and we will craft a digital experience tailored to them.</p>
                <div className="mt-7 space-y-3">
                  <Link to="/contact" className="btn-primary w-full">
                    Start a Project <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link to="/services" className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
                    All services <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>

        <CtaBand
          className="mt-20"
          title="Share your vision."
          accent="Tell us your goals."
          text="Tell us your goals and we will craft a digital experience tailored to them."
          primaryLabel="Start a Project"
        />
      </main>

      <Footer />
    </div>
  );
}
