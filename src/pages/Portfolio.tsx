import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { getPublishedProjects } from '@/lib/data';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CtaBand, PageHero, PageState, Reveal } from '@/components/ui/page';

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 120, damping: 22 },
  },
};

export default function Portfolio() {
  const [projects, setProjects] = useState<Array<{
    slug: string;
    title: string;
    category: string;
    description: string;
    url: string;
    tech: string[];
    media: string[];
  }> | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const rows = await getPublishedProjects();
        if (cancelled) return;
        setProjects(rows.map((p) => ({
          slug: p.slug,
          title: p.title,
          category: p.category,
          description: p.summary ?? '',
          url: p.project_url ?? '#',
          tech: p.verified_tech_stack ?? [],
          media: p.media ?? [],
        })));
      } catch {
        if (cancelled) return;
        setError(true);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const [filter, setFilter] = useState('All Projects');

  const categories = [
    'All Projects',
    'Websites',
    'Web Applications',
    'Business Systems',
    'Digital Platforms',
  ];

  const filtered = projects == null
    ? []
    : projects.filter((p) => filter === 'All Projects' || p.category === filter);

  if (projects === null && !error) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Portfolio | Kallazhagar Technologies" description="Real projects. Practical solutions." path="/portfolio" type="website" />
        <Nav />
        <PageState title="Loading projects…" text="Preparing the experience." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Portfolio | Kallazhagar Technologies" description="Real projects. Practical solutions." path="/portfolio" type="website" />
        <Nav />
        <PageState title="Could not load projects." text="Please try again in a moment.">
          <button onClick={() => window.location.reload()} className="btn-primary">Retry</button>
        </PageState>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageSEO
        title="Portfolio — Real Projects. Practical Solutions."
        description="Published projects representing our work across manufacturing, business management and automotive digital platforms."
        path="/portfolio"
        type="website"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Portfolio', url: canonicalUrl('/portfolio') },
        ]}
      />
      <Nav />

      <PageHero
        eyebrow="Portfolio — Selected Work"
        title="Real projects. Practical solutions."
        accent="Impact."
        sub="Published projects across manufacturing, business management and automotive digital platforms."
      >
        <div className="overflow-hidden rounded-3xl border border-white/12 bg-white/[0.06] backdrop-blur-md">
          <div className="grid grid-cols-2 divide-x divide-white/10">
            <div className="px-6 py-6">
              <p className="font-display text-4xl font-extrabold text-white">{projects?.length ?? 0}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Published projects</p>
            </div>
            <div className="px-6 py-6">
              <p className="font-display text-4xl font-extrabold text-volt">{categories.length - 1}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Categories</p>
            </div>
          </div>
          <p className="border-t border-white/10 px-6 py-4 font-hand text-xl text-volt">every build here shipped live ↓</p>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-14 lg:pb-32">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            <li><Link to="/" className="transition hover:text-ink">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">Portfolio</li>
          </ol>
        </nav>

        <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt ${
                filter === c
                  ? 'bg-ink text-volt shadow-[0_10px_28px_rgba(5,11,20,0.3)]'
                  : 'border border-ink/15 bg-white text-ink/60 hover:border-ink hover:text-ink'
              }`}
            >
              {c}
            </button>
          ))}
          <span className="ml-auto hidden font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500 sm:block" aria-live="polite">
            Showing {filtered.length} project{filtered.length === 1 ? '' : 's'}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-14 rounded-3xl border border-dashed border-ink/20 p-12 text-center" role="status">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">No published projects in this category.</p>
            <button
              type="button"
              onClick={() => setFilter('All Projects')}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
            >
              Show all projects <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <motion.div layout className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <motion.article
                  key={p.slug}
                  layout
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, y: -24, scale: 0.98, transition: { duration: 0.2 } }}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/30 hover:shadow-[0_28px_60px_rgba(5,11,20,0.14)]"
                >
                  <Link to={`/portfolio/${p.slug}`} className="relative block h-48 overflow-hidden bg-ink/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-volt" aria-label={`${p.title} case study`}>
                    <img
                      src={p.media?.[0] ?? `/projects/${p.slug}/screenshot.png`}
                      alt={`${p.title} screenshot`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-volt px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">{p.category}</span>
                  </Link>
                  <div className="flex flex-1 flex-col p-7">
                    <h2 className="font-display text-xl font-bold tracking-tight text-ink">
                      <Link to={`/portfolio/${p.slug}`} className="transition hover:text-ink/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">{p.title}</Link>
                    </h2>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">{p.description}</p>
                    {p.tech.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                        {p.tech.slice(0, 5).map((t) => (
                          <li key={t} className="rounded-full border border-ink/12 bg-background px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-600">{t}</li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-auto flex items-center justify-between pt-7">
                      <Link to={`/portfolio/${p.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-ink transition hover:text-lime-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
                        Case study <ArrowRight className="h-4 w-4" />
                      </Link>
                      {p.url && p.url !== '#' ? (
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
                          Live site <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <Reveal className="mt-20">
          <CtaBand
            note="your project could be next →"
            title="Have an idea?"
            accent="Let's build it."
            text="Tell us about your project and we will reply with next steps and a rough outline."
            primaryLabel="Start a project"
          />
        </Reveal>
      </section>

      <Footer projects={(projects ?? []).map((p) => ({ slug: p.slug, title: p.title }))} />
    </div>
  );
}
