import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { getPublishedPosts } from '@/lib/data';
import { ArrowRight, Search } from 'lucide-react';
import { PageHero, PageState, Reveal } from '@/components/ui/page';

const categoryNames: Record<string, string> = {
  '11111111-1111-1111-1111-111111111101': 'Web Development',
  '11111111-1111-1111-1111-111111111102': 'Artificial Intelligence',
  '11111111-1111-1111-1111-111111111103': 'Business Automation',
  '11111111-1111-1111-1111-111111111104': 'Digital Transformation',
};

type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string | null;
};

export default function Blog() {
  const [posts, setPosts] = useState<Post[] | null>(null);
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

  if (error) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Blog | Kallazhagar Technologies" description="Insights for a smarter digital future." path="/blog" type="website" />
        <Nav />
        <PageState title="Could not load articles." text="Please try again in a moment.">
          <button onClick={() => window.location.reload()} className="btn-primary">Try again</button>
        </PageState>
      </div>
    );
  }

  if (posts === null) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Blog | Kallazhagar Technologies" description="Insights for a smarter digital future." path="/blog" type="website" />
        <Nav />
        <PageState title="Loading articles…" text="We're preparing the latest insights." />
      </div>
    );
  }

  const [featured, ...rest] = filtered;

  return (
    <div className="min-h-screen bg-background text-foreground">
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

      <PageHero
        eyebrow="Blog"
        title="Insights for a smarter digital"
        accent="future."
        sub="Articles on web development, artificial intelligence, business automation and technology trends."
      >
        <div className="overflow-hidden rounded-3xl border border-white/12 bg-white/[0.06] backdrop-blur-md">
          <div className="grid grid-cols-2 divide-x divide-white/10">
            <div className="px-6 py-6">
              <p className="font-display text-4xl font-extrabold text-white">{posts.length}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Published articles</p>
            </div>
            <div className="px-6 py-6">
              <p className="font-display text-4xl font-extrabold text-volt">{allCategories.length - 1}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Categories</p>
            </div>
          </div>
          <p className="border-t border-white/10 px-6 py-4 font-hand text-xl text-volt">fresh thinking, regularly ↓</p>
        </div>
      </PageHero>

      {/* SEARCH + FILTERS */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            <li><Link to="/" className="transition hover:text-ink">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">Blog</li>
          </ol>
        </nav>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <label htmlFor="blog-search" className="sr-only">Search articles</label>
            <Search className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              id="blog-search"
              type="search"
              placeholder="Search articles…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border border-ink/15 bg-white py-3.5 pl-12 pr-5 text-sm text-ink shadow-sm outline-none transition placeholder:text-slate-400 focus:border-ink focus:ring-2 focus:ring-volt"
            />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
            {allCategories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={categoryFilter === c}
                onClick={() => setCategoryFilter(c)}
                className={`rounded-full px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt ${
                  categoryFilter === c
                    ? 'bg-ink text-volt shadow-[0_10px_28px_rgba(5,11,20,0.3)]'
                    : 'border border-ink/15 bg-white text-ink/60 hover:border-ink hover:text-ink'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500" aria-live="polite">
          Showing {filtered.length} article{filtered.length === 1 ? '' : 's'}
        </p>
      </section>

      {filtered.length === 0 ? (
        <section className="mx-auto max-w-7xl px-6 pb-28">
          <div className="rounded-3xl border border-dashed border-ink/20 p-12 text-center" role="status">
            <p aria-hidden="true" className="font-hand text-2xl text-ink/50">nothing matched that search…</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink">No articles match your search.</h2>
            <p className="mt-3 text-slate-600">Try a different keyword or clear the category filter.</p>
            <button
              type="button"
              onClick={() => { setSearch(''); setCategoryFilter('All Categories'); }}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
            >
              Clear search &amp; filters <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-7xl px-6 pb-28">
          {featured && (
            <Reveal>
              <article className="group grid items-center gap-10 lg:grid-cols-12">
                <div className="order-2 lg:order-1 lg:col-span-7">
                  <span className="inline-block rounded-full bg-volt px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">{featured.category}</span>
                  <span className="ml-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-lime-700">Featured</span>
                  <h2 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
                    <Link to={`/blog/${featured.slug}`} className="transition hover:text-ink/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">{featured.title}</Link>
                  </h2>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">{featured.excerpt}</p>
                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <Link to={`/blog/${featured.slug}`} className="btn-primary">
                      Read article <ArrowRight className="h-4 w-4" />
                    </Link>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">{featured.date} · {featured.readTime} read</span>
                  </div>
                </div>
                <div className="relative order-1 lg:order-2 lg:col-span-5">
                  {featured.image ? (
                    <div className="overflow-hidden rounded-3xl border border-ink/10">
                      <img
                        src={featured.image}
                        alt={featured.title}
                        loading="eager"
                        className="h-[320px] w-full object-cover transition-transform duration-500 group-hover:scale-105 lg:h-[380px]"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                    </div>
                  ) : (
                    <div className="flex h-[320px] items-center justify-center rounded-3xl bg-ink lg:h-[380px]" role="img" aria-label="Featured article">
                      <p className="px-8 text-center font-hand text-2xl text-volt">featured article</p>
                    </div>
                  )}
                  <div aria-hidden="true" className="absolute -bottom-4 -left-4 -z-10 h-24 w-24 rotate-6 rounded-3xl bg-volt" />
                </div>
              </article>
            </Reveal>
          )}

          {rest.length > 0 && (
            <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((a, i) => (
                <Reveal key={a.slug} delay={(i % 3) * 0.08}>
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/30 hover:shadow-[0_24px_50px_rgba(5,11,20,0.12)]">
                    {a.image ? (
                      <Link to={`/blog/${a.slug}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-volt" aria-label={`${a.title} article`}>
                        <img
                          src={a.image}
                          alt={a.title}
                          loading="lazy"
                          className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105"
                          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                        />
                      </Link>
                    ) : null}
                    <div className="flex flex-1 flex-col p-7">
                      <span className="w-fit rounded-full bg-ink px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-volt">{a.category}</span>
                      <h3 className="mt-5 font-display text-xl font-bold leading-snug tracking-tight text-ink">
                        <Link to={`/blog/${a.slug}`} className="transition hover:text-ink/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">{a.title}</Link>
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">{a.excerpt}</p>
                      <div className="mt-auto flex items-center justify-between pt-7">
                        <span className="font-mono text-[11px] text-slate-500">{a.date} · {a.readTime}</span>
                        <Link to={`/blog/${a.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-ink transition hover:text-lime-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
                          Read <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </section>
      )}

      <Footer />
    </div>
  );
}
