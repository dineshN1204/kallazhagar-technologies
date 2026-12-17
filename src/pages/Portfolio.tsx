import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { getPublishedProjects } from '@/lib/data';

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 120,
      damping: 22,
    },
  },
};

const chipVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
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

  if (projects === null) {
    return (
      <div className="min-h-screen bg-[#020406] text-white selection:bg-indigo-500/30">
        <PageSEO title="Portfolio | Kallazhagar Technologies" description="Real projects. Practical solutions." path="/portfolio" type="website" />
        <section className="py-24 flex items-center justify-center">
          <div className="text-center">
            <div className="w-10 h-10 border-2 border-indigo-500/50 rounded-full flex items-center justify-center mx-auto mb-4 animate-[spin_4s_linear_infinite]">
              <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
            <h1 className="text-4xl font-display font-bold tracking-tight mb-2">Loading projects…</h1>
            <p className="text-slate-400 text-sm">Preparing the experience.</p>
          </div>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#020406] text-white selection:bg-indigo-500/30">
        <PageSEO title="Portfolio | Kallazhagar Technologies" description="Real projects. Practical solutions." path="/portfolio" type="website" />
        <section className="py-24 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-display font-bold tracking-tight mb-4">Could not load projects.</h1>
            <button onClick={() => window.location.reload()} className="inline-flex items-center justify-center gap-2 px-8 py-3 text-sm font-sans font-semibold text-white bg-indigo-600 border border-transparent rounded-lg hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020406] transition-colors">
              Retry
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020406] text-white selection:bg-indigo-500/30">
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

      <section className="px-6 pt-10 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-px h-3.5 bg-indigo-500"/>
                <span className="text-cyan-400 text-[10px] font-mono font-semibold tracking-widest uppercase">Digital Engineering</span>
                <span className="w-px h-3.5 bg-indigo-500/40"/>
                <span className="text-indigo-400 text-[10px] font-mono font-semibold tracking-widest uppercase">Project Gallery</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-4 text-white">
                Real Projects. Practical Solutions.
              </h1>
              <p className="text-slate-400 text-lg max-w-xl">
                Published projects across manufacturing, business management and automotive digital platforms.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
              <span className="text-[10px] font-mono font-semibold text-indigo-400 uppercase tracking-wider">Total</span>
              <span className="text-2xl font-display font-bold text-white">{filtered.length}</span>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">projects</span>
            </div>
          </div>

          <nav className="mx-auto px-6 py-4 mb-10">
            <ol className="max-w-2xl flex flex-wrap gap-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
              <li>
                <Link to="/" className="hover:text-indigo-400 transition">
                  Home
                </Link>
              </li>
              <li><span className="mx-1">/</span></li>
              <li><span className="text-white">Portfolio</span></li>
            </ol>
          </nav>

          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-medium uppercase tracking-widest transition-all duration-300 ${
                  filter === c
                    ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(98,91,255,0.35)]'
                    : 'bg-white/5 border border-slate-800/50 text-slate-400 hover:border-indigo-500/40 hover:text-indigo-400 hover:bg-white/10'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="text-slate-500 text-center py-24 font-mono text-xs uppercase tracking-widest">
              No published projects in this category.
            </p>
          ) : (
            <div className="space-y-9">
              <AnimatePresence mode="popLayout">
                {filtered.map((p, index) => (
                  <motion.div
                    key={p.slug}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, y: -40, scale: 0.98, transition: { duration: 0.2 } }}
                    className="relative"
                    style={{ zIndex: filtered.length - index }}
                  >
                    <Link to={`/portfolio/${p.slug}`} className="block">
                      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/3 transition-all duration-500 group hover:border-indigo-500/50 hover:bg-white/5 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(98,91,255,0.10)]">
                        <div className="aspect-video relative">
                          <img
                            src={p.media?.[0] ?? `/projects/${p.slug}/screenshot.png`}
                            alt={p.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            onError={(e) => { (e.target as HTMLImageElement).src = `/projects/${p.slug}/screenshot.png`; }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#020406]/90 via-transparent to-transparent" />
                          <div className="absolute bottom-0 left-0 right-0 p-6">
                            <span className="text-[10px] font-mono font-medium text-indigo-400 uppercase tracking-widest">
                              {p.category}
                            </span>
                          </div>
                        </div>
                        <div className="p-7">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-display font-bold text-2xl md:text-3xl text-white mb-0 tracking-tight">
                              {p.title}
                            </h3>
                            <div className="flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 transition-colors">
                              <span className="text-xs font-mono font-semibold uppercase tracking-widest">Case study</span>
                              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                              </svg>
                            </div>
                          </div>
                          <p className="font-sans text-slate-400 mb-6 line-clamp-3 leading-relaxed">
                            {p.description}
                          </p>
                          {p.tech.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-7">
                              {p.tech.slice(0, 5).map((t) => (
                                <span key={t} className="text-[9px] font-mono font-medium text-slate-500 px-2 py-1 rounded border border-slate-800/50 bg-white/5 uppercase tracking-wider">
                                  {t}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )
        }
          </div>
      </section>
    </div>
  );
}
