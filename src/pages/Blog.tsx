import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Nav } from '@/components/layout/nav';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { getPublishedPosts } from '@/lib/data';

const categoryNames: Record<string, string> = {
  '11111111-1111-1111-1111-111111111101': 'Web Development',
  '11111111-1111-1111-1111-111111111102': 'Artificial Intelligence',
  '11111111-1111-1111-1111-111111111103': 'Business Automation',
  '11111111-1111-1111-1111-111111111104': 'Digital Transformation',
};

export default function Blog() {
  const [posts, setPosts] = useState<{
    slug: string;
    title: string;
    category: string;
    excerpt: string;
    date: string;
    readTime: string;
    image: string | null;
  }[] | null>(null);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const rows = await getPublishedPosts();
        if (cancelled) return;
        setPosts(rows.map((p) => ({
          slug: p.slug,
          title: p.title,
          category: categoryNames[p.category_id ?? ''] || 'Insights',
          excerpt: p.excerpt ?? '',
          date: new Date(p.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }),
          readTime: '5 min',
          image: p.featured_image ?? null,
        })));
      } catch {
        if (cancelled) return;
        setError(true);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const allCategories = ['All Categories', ...Object.values(categoryNames)];

  const filtered = posts == null
    ? []
    : posts.filter((p) =>
        (categoryFilter === 'All Categories' || p.category === categoryFilter) &&
        p.title.toLowerCase().includes(search.toLowerCase())
      );

  if (posts === null) {
    return (
      <div className="min-h-screen bg-navy text-white">
        <PageSEO title="Blog | Kallazhagar Technologies" description="Insights for a smarter digital future." path="/blog" type="website" />
        <Nav />
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-3">Loading articles…</h1>
            <p className="text-slate-400 text-lg">We’re preparing the latest insights.</p>
          </div>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-navy text-white">
        <PageSEO title="Blog | Kallazhagar Technologies" description="Insights for a smarter digital future." path="/blog" type="website" />
        <Nav />
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-3">Could not load articles.</h1>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-semibold bg-indigo-600 text-white hover:bg-indigo-500 transition shadow-[0_0_20px_rgba(98,91,255,0.35)]"
            >
              Try again
            </button>
          </div>
        </section>
      </div>
    );
  }

  const [featured, ...rest] = filtered;

  return (
    <div className="min-h-screen bg-navy text-white selection:bg-indigo-500/30">
      <PageSEO
        title="Blog — Insights for a Smarter Digital Future."
        description="Articles on web development, artificial intelligence, business automation and technology trends."
        path="/blog"
        type="website"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Blog', url: canonicalUrl('/blog') },
        ]}
      />
      <Nav />

      {/* Hero */}
      <section className="px-6 pt-20 pb-24 lg:pt-28 lg:pb-32">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-24 h-0.5 bg-indigo-500/40 mx-auto mb-8"/>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight leading-tight mb-6 text-white">
            Insights for a Smarter Digital Future.
          </h1>
          <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            Articles on web development, artificial intelligence, business automation and technology trends.
          </p>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="relative max-w-md w-full sm:w-auto">
              <input
                type="text"
                placeholder="Search articles…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-5 py-3.5 rounded-xl border border-white/10 bg-white/5 placeholder-slate-500/60 text-sm focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500 outline-none transition"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {allCategories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategoryFilter(c)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition border ${
                    categoryFilter === c
                      ? 'bg-indigo-600 text-white border-indigo-600/50'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:border-indigo-500/40 hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {filtered.length === 0 ? (
        <section className="py-28 px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6 text-indigo-400">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-4 text-white">No articles match your search.</h2>
            <p className="text-slate-400 text-lg">Try a different keyword or clear the category filter.</p>
          </div>
        </section>
      ) : (
        <section className="py-20 px-6 lg:py-28">
          <div className="max-w-7xl mx-auto">
            {featured && (
              <article className="mb-16 lg:mb-24 relative group">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(98,91,255,0.12),transparent_40%)]"/>
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-7 order-2 lg:order-1">
                    <span className="text-[10px] font-mono font-semibold text-indigo-400 uppercase tracking-wider mb-3 block">{featured.category}</span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-white leading-tight">{featured.title}</h2>
                    <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">{featured.excerpt}</p>
                    <div className="flex items-center gap-4 text-[10px] font-mono text-slate-500">
                      <span>{featured.date} · {featured.readTime}</span>
                    </div>
                    <Link to={`/blog/${featured.slug}`} className="mt-6 inline-flex items-center gap-2 font-semibold text-indigo-400 hover:text-cyan-400 transition">
                      Read article
                    </Link>
                  </div>
                  <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
                    {featured.image ? (
                      <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 shadow-[0_0_60px_rgba(98,91,255,0.20)]">
                        <img src={featured.image} alt={featured.title} className="w-full h-[420px] object-cover block group-hover:scale-105 transition-transform duration-700"/>
                      </div>
                    ) : (
                      <div className="h-[420px] rounded-3xl border border-white/10 bg-white/5 flex items-center justify-center">
                        <span className="text-slate-500 text-[10px] font-mono uppercase tracking-wider">Featured article</span>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {rest.map((a) => (
                <article key={a.slug} className="relative p-8 rounded-2xl border bg-white/5 hover:border-indigo-500/40 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(98,91,255,0.12)] transition-all duration-500">
                  {a.image && (
                    <div className="relative mb-6 rounded-xl overflow-hidden border border-white/10 bg-white/5">
                      <img src={a.image} alt={a.title} className="w-full h-48 object-cover block" />
                    </div>
                  )}
                  <span className="text-[10px] font-mono font-semibold text-indigo-400 tracking-widest uppercase mb-3 block">{a.category}</span>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{a.title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">{a.excerpt}</p>
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                    <span>{a.date} · {a.readTime}</span>
                    <Link to={`/blog/${a.slug}`} className="text-indigo-400 font-semibold hover:text-cyan-400 transition inline-flex items-center gap-1">
                      Read article
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
