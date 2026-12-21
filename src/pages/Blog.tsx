import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { getPublishedPosts } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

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
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Blog | Kallazhagar Technologies" description="Insights for a smarter digital future." path="/blog" type="website" />
        <Nav />
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground tracking-tight mb-3">Loading articles…</h1>
            <p className="text-slate-600 text-lg">We're preparing the latest insights.</p>
          </div>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Blog | Kallazhagar Technologies" description="Insights for a smarter digital future." path="/blog" type="website" />
        <Nav />
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground tracking-tight mb-3">Could not load articles.</h1>
            <button onClick={() => window.location.reload()} className="btn-secondary px-8 py-3">Try again</button>
          </div>
        </section>
      </div>
    );
  }

  const [featured, ...rest] = filtered;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent/20">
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
          <div className="w-24 h-0.5 bg-accent mx-auto mb-8"/>
          <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-foreground tracking-tight leading-tight mb-6">
            Insights for a Smarter Digital Future.
          </h1>
          <p className="text-slate-600 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            Articles on web development, artificial intelligence, business automation and technology trends.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="relative max-w-md w-full sm:w-auto">
              <input
                type="text"
                placeholder="Search articles…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-5 py-3.5 rounded-xl border border-border bg-card placeholder-slate-500/60 text-sm focus:border-ring focus:ring-1 focus:ring-ring outline-none transition"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {allCategories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategoryFilter(c)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition border ${
                    categoryFilter === c
                      ? 'bg-accent text-on-accent border-accent/50 shadow-glow-indigo'
                      : 'bg-card border-border text-slate-400 hover:border-accent/40 hover:text-accent'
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
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6 text-accent">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground tracking-tight mb-4">No articles match your search.</h2>
            <p className="text-slate-600 text-lg">Try a different keyword or clear the category filter.</p>
          </div>
        </section>
      ) : (
        <section className="py-20 px-6 lg:py-28">
          <div className="max-w-7xl mx-auto">
            {featured && (
              <article className="mb-16 lg:mb-24 relative group">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(98,91,255,0.08),transparent_40%)]"/>
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-7 order-2 lg:order-1">
                    <span className="text-[11px] font-mono font-semibold text-accent uppercase tracking-widest mb-3 block">{featured.category}</span>
                    <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-6 leading-tight">{featured.title}</h2>
                    <p className="text-slate-600 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">{featured.excerpt}</p>
                    <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400">
                      <span>{featured.date} · {featured.readTime}</span>
                    </div>
                    <Link to={`/blog/${featured.slug}`} className="mt-6 inline-flex items-center gap-2 font-semibold text-accent hover:text-indigo-600 transition">
                      Read article<ArrowRight className="w-3 h-3 ml-0.5"/>
                    </Link>
                  </div>
                  <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
                    {featured.image ? (
                      <div className="relative rounded-2xl overflow-hidden border border-border bg-card shadow-elevation-1">
                        <img src={featured.image} alt={featured.title} className="w-full h-[420px] object-cover block group-hover:scale-105 transition-transform duration-500"/>
                      </div>
                    ) : (
                      <div className="h-[420px] rounded-2xl border border-border bg-background flex items-center justify-center">
                        <span className="text-slate-500 text-[11px] font-mono uppercase tracking-wider">Featured article</span>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {rest.map((a) => (
                <article key={a.slug} className="card p-7 group">
                  {a.image && (
                    <div className="relative mb-6 rounded-xl overflow-hidden border border-border bg-card">
                      <img src={a.image} alt={a.title} className="w-full h-48 object-cover block group-hover:scale-105 transition-transform duration-500"/>
                    </div>
                  )}
                  <span className="text-[11px] font-mono font-semibold text-accent tracking-widest uppercase mb-3 block">{a.category}</span>
                  <h3 className="font-semibold text-xl text-foreground mb-3 tracking-tight">{a.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">{a.excerpt}</p>
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>{a.date} · {a.readTime}</span>
                    <Link to={`/blog/${a.slug}`} className="text-sm font-semibold text-accent inline-flex items-center gap-1 hover:text-indigo-600 transition">
                      Read article<ArrowRight className="w-3 h-3 ml-0.5"/>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
