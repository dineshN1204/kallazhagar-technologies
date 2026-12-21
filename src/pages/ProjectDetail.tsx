import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { getProjectBySlug } from '@/lib/data';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { CtaBand, PageHero, PageState, Reveal } from '@/components/ui/page';

const processSteps = ['Discover', 'Strategize', 'Design', 'Develop', 'Launch', 'Evolve'];

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<{
    title: string;
    category: string;
    overview: string;
    business_context: string | null;
    scope_role: string | null;
    features: string[];
    stack: string[];
    media: string[];
    url: string;
  } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const row = await getProjectBySlug(slug ?? '');
        if (cancelled) return;
        if (!row) { setError(true); return; }
        setProject({
          title: row.title,
          category: row.category,
          overview: row.overview ?? '',
          business_context: row.business_context ?? null,
          scope_role: row.scope_role ?? null,
          features: row.verified_features ?? [],
          stack: row.verified_tech_stack ?? [],
          media: row.media ?? [],
          url: row.project_url ?? '#',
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
        <PageSEO title="Project not found | Kallazhagar Technologies" description="The requested project is not published." path="/portfolio" type="product" />
        <Nav />
        <PageState title="Project not found." text="This project is not published yet.">
          <Link to="/portfolio" className="btn-primary">Back to Portfolio <ArrowRight className="h-4 w-4" /></Link>
        </PageState>
      </div>
    );
  }

  if (project === null) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Project | Kallazhagar Technologies" description="Project case study." path="/portfolio" type="product" />
        <Nav />
        <PageState title="Loading project…" text="Preparing the case study." />
      </div>
    );
  }

  const projectUrl = canonicalUrl(`/portfolio/${slug}`);
  const hasLiveUrl = Boolean(project.url && project.url !== '#');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageSEO
        title={project.title}
        description={project.overview}
        path={`/portfolio/${slug}`}
        type="product"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Portfolio', url: canonicalUrl('/portfolio') },
          { name: project.title, url: projectUrl },
        ]}
      />
      <Nav />

      <PageHero eyebrow={`Case Study — ${project.category}`} title={project.title} sub={project.overview}>
        <div className="overflow-hidden rounded-3xl border border-white/12 bg-white/[0.06] backdrop-blur-md">
          <dl className="divide-y divide-white/10">
            <div className="flex items-center justify-between px-6 py-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Category</dt>
              <dd className="rounded-full bg-volt px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink">{project.category}</dd>
            </div>
            <div className="flex items-center justify-between px-6 py-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Features</dt>
              <dd className="font-display text-lg font-bold text-white">{project.features.length}</dd>
            </div>
            <div className="flex items-center justify-between px-6 py-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Technologies</dt>
              <dd className="font-display text-lg font-bold text-white">{project.stack.length}</dd>
            </div>
          </dl>
          <div className="border-t border-white/10 px-6 py-5">
            {hasLiveUrl ? (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                Visit Live Site <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <button disabled className="w-full cursor-not-allowed rounded-full border border-white/15 px-8 py-4 text-base font-semibold text-white/40">
                Visit Live Site
              </button>
            )}
          </div>
        </div>
      </PageHero>

      <main className="mx-auto max-w-7xl px-6 pb-24 pt-12 lg:pb-32">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            <li><Link to="/" className="transition hover:text-ink">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/portfolio" className="transition hover:text-ink">Portfolio</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">{project.title}</li>
          </ol>
        </nav>

        <Reveal className="mt-10">
          <section aria-labelledby="screenshots-heading">
            <h2 id="screenshots-heading" className="font-display text-2xl font-bold tracking-tight text-ink">Project Screenshots</h2>
            {project.media.length > 0 ? (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {project.media.map((m, i) => (
                  <img
                    key={i}
                    src={m}
                    alt={`${project.title} screenshot ${i + 1}`}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className={`w-full rounded-3xl border border-ink/10 object-cover ${i === 0 ? 'h-72 sm:col-span-2 lg:row-span-2 lg:h-full lg:min-h-[400px]' : 'h-48'}`}
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-3xl border border-dashed border-ink/20 p-12 text-center" role="status">
                <p className="font-hand text-2xl text-ink/50">screenshots on the way…</p>
                <p className="mt-2 text-sm text-slate-500">No project screenshots available yet.</p>
              </div>
            )}
          </section>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-8">
            <Reveal>
              <section aria-labelledby="overview-heading">
                <p className="eyebrow text-ink/50"><span className="h-px w-8 bg-ink" aria-hidden="true" /> Overview</p>
                <h2 id="overview-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-ink">Project Overview</h2>
                <p className="mt-4 leading-relaxed text-slate-600">{project.business_context ?? 'Project details to be confirmed from the live website.'}</p>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="features-heading">
                <p className="eyebrow text-ink/50"><span className="h-px w-8 bg-ink" aria-hidden="true" /> What was built</p>
                <h2 id="features-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-ink">Features &amp; Functionalities</h2>
                {project.features.length > 0 ? (
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {project.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-white p-4 text-sm leading-relaxed text-slate-700">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-volt text-ink"><Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /></span>
                        {f}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-sm text-slate-500" role="status">Feature details to be confirmed from the live project.</p>
                )}
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="stack-heading">
                <p className="eyebrow text-ink/50"><span className="h-px w-8 bg-ink" aria-hidden="true" /> Under the hood</p>
                <h2 id="stack-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-ink">Technology Stack</h2>
                {project.stack.length > 0 ? (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((t) => (
                      <li key={t} className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-medium text-ink">{t}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 leading-relaxed text-slate-600">To be verified from the live project.</p>
                )}
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="background-heading">
                <h2 id="background-heading" className="font-display text-3xl font-bold tracking-tight text-ink">Business Background</h2>
                <p className="mt-4 leading-relaxed text-slate-600">{project.business_context ?? 'Business background to be confirmed from the live website.'}</p>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="problem-heading">
                <h2 id="problem-heading" className="font-display text-3xl font-bold tracking-tight text-ink">Problem or Opportunity</h2>
                <p className="mt-4 leading-relaxed text-slate-600">Identified during engagement with the client; details to be confirmed from the live project.</p>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="approach-heading">
                <h2 id="approach-heading" className="font-display text-3xl font-bold tracking-tight text-ink">Our Approach</h2>
                <p className="mt-4 leading-relaxed text-slate-600">{project.scope_role ?? 'Approach tailored to the client\'s operational context.'}</p>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="process-heading">
                <h2 id="process-heading" className="font-display text-3xl font-bold tracking-tight text-ink">Design &amp; Development Process</h2>
                <ol className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {processSteps.map((p, i) => (
                    <li key={p} className="rounded-2xl border border-ink/10 bg-white p-5">
                      <span className="font-display text-2xl font-extrabold text-ink/15">{String(i + 1).padStart(2, '0')}</span>
                      <span className="mt-1 block font-display font-bold text-ink">{p}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="solution-heading">
                <h2 id="solution-heading" className="font-display text-3xl font-bold tracking-tight text-ink">Final Solution</h2>
                <p className="mt-4 leading-relaxed text-slate-600">A digital solution built around the client&apos;s workflow, with live site link below.</p>
              </section>
            </Reveal>
          </div>

          <aside className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-24">
              <div className="rounded-3xl bg-ink p-8 text-white">
                <p aria-hidden="true" className="rotate-[-3deg] font-hand text-2xl text-volt">like what you see?</p>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight">Start your project</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/60">Tell us about your project and we will reply with next steps and a rough outline.</p>
                <div className="mt-7 space-y-3">
                  {hasLiveUrl ? (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                      Visit Live Site <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <button disabled className="w-full cursor-not-allowed rounded-full border border-white/15 px-8 py-4 text-base font-semibold text-white/40">
                      Visit Live Site
                    </button>
                  )}
                  <Link to="/contact" className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
                    Start a Project <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>

        <Reveal className="mt-20">
          <section aria-labelledby="related-heading" className="flex flex-wrap items-end justify-between gap-6 rounded-3xl border border-ink/10 bg-white p-8">
            <div>
              <h2 id="related-heading" className="font-display text-2xl font-bold tracking-tight text-ink">Related Projects</h2>
              <p className="mt-2 text-sm text-slate-500">Explore other projects in the portfolio.</p>
            </div>
            <Link to="/portfolio" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
              View all projects <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        </Reveal>

        <CtaBand
          className="mt-16"
          note="your project could be next →"
          title="Have an idea?"
          accent="Let's build it."
          text="Tell us about your project and we will reply with next steps and a rough outline."
          primaryLabel="Start a project"
        />
      </main>

      <Footer />
    </div>
  );
}
