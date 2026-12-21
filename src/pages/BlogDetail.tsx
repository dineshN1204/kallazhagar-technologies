import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl, articleSchema } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { getPostBySlug, getPublishedPosts } from '@/lib/data';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CtaBand, PageHero, PageState, Reveal } from '@/components/ui/page';

const categoryNames: Record<string, string> = {
  '11111111-1111-1111-1111-111111111101': 'Web Development',
  '11111111-1111-1111-1111-111111111102': 'Artificial Intelligence',
  '11111111-1111-1111-1111-111111111103': 'Business Automation',
  '11111111-1111-1111-1111-111111111104': 'Digital Transformation',
};

type Post = {
  title: string;
  excerpt: string;
  body: string;
  date: string;
  readTime: string;
  category: string;
  image: string | null;
  authorId: string | null;
  categoryId: string | null;
};

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [error, setError] = useState(false);
  const [related, setRelated] = useState<{ slug: string; title: string }[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const row = await getPostBySlug(slug ?? '');
        if (cancelled) return;
        if (!row) { setError(true); return; }
        setPost({
          title: row.title,
          excerpt: row.excerpt ?? '',
          body: row.body ?? '',
          date: new Date(row.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }),
          readTime: '5 min',
          category: categoryNames[row.category_id ?? ''] || 'Insights',
          image: row.featured_image ?? null,
          authorId: row.author_id ?? null,
          categoryId: row.category_id ?? null,
        });

        const rows = await getPublishedPosts();
        if (cancelled) return;
        const relatedPosts = rows
          .filter((p) => p.category_id === row.category_id && p.slug !== row.slug)
          .slice(0, 3)
          .map((p) => ({ slug: p.slug, title: p.title }));
        setRelated(relatedPosts);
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
        <PageSEO title="Article not found | Kallazhagar Technologies" description="The requested article is not published." path="/blog" type="article" />
        <Nav />
        <PageState title="Article not found." text="This article is not published yet.">
          <Link to="/blog" className="btn-primary"><ArrowLeft className="h-4 w-4" /> Back to Blog</Link>
        </PageState>
      </div>
    );
  }

  if (post === null) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Article | Kallazhagar Technologies" description="Blog article." path="/blog" type="article" />
        <Nav />
        <PageState title="Loading article…" text="Preparing the article." />
      </div>
    );
  }

  const articleUrl = canonicalUrl(`/blog/${slug}`);
  const shareUrl = encodeURIComponent(articleUrl);
  const shareText = encodeURIComponent(post.title);
  const paragraphs = post.body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

  const shareLinks = [
    {
      label: 'Share on Twitter',
      href: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`,
      icon: <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4a10.5 10.5 0 00-5.35 20.88c8.1 0 12.53-6.7 12.87-12.57A4.93 4.93 0 009 16.43a4.58 4.58 0 01-1.43.19c-1.1 0-2.1-.34-2.91-.91" />,
      filled: false,
    },
    {
      label: 'Share on LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite?url=${shareUrl}`,
      icon: <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />,
      filled: true,
    },
    {
      label: 'Share on Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      icon: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />,
      filled: false,
    },
    {
      label: 'Share via email',
      href: `mailto:?subject=${shareText}&body=${shareUrl}`,
      icon: <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2v-12c0-1.1.9-2 2-2zM22 8l-2.31 3.09A2 2 0 0118.48 11H17v-3h2zM4 8H2v11c0 1.1.9 2 2 2h12v-6H4z" />,
      filled: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageSEO
        title={post.title}
        description={post.excerpt}
        path={`/blog/${slug}`}
        type="article"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Blog', url: canonicalUrl('/blog') },
          { name: post.title, url: articleUrl },
        ]}
        ld={articleSchema({
          headline: post.title,
          description: post.excerpt,
          url: articleUrl,
          datePublished: post.date,
          author: 'Kallazhagar Technologies',
        })}
      />
      <Nav />

      <PageHero eyebrow={post.category} title={post.title} sub={`${post.date} · ${post.readTime} read`}>
        <div className="rounded-3xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-md">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">Share this article</p>
          <div className="mt-4 flex gap-3">
            {shareLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={s.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-volt hover:bg-volt hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
              >
                <svg className="h-[18px] w-[18px]" fill={s.filled ? 'currentColor' : 'none'} stroke={s.filled ? 'none' : 'currentColor'} strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">{s.icon}</svg>
              </a>
            ))}
          </div>
          <p className="mt-5 border-t border-white/10 pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
            {post.date} · {post.readTime} read
          </p>
        </div>
      </PageHero>

      <main className="mx-auto max-w-3xl px-6 pb-24 pt-12 lg:pb-28">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            <li><Link to="/" className="transition hover:text-ink">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/blog" className="transition hover:text-ink">Blog</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="max-w-[240px] truncate text-ink sm:max-w-none">{post.title}</li>
          </ol>
        </nav>

        <Reveal>
          <article className="mt-10">
            {post.image && (
              <img
                src={post.image}
                alt={post.title}
                loading="eager"
                className="mb-10 h-72 w-full rounded-3xl border border-ink/10 object-cover sm:h-96"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            )}
            <p className="font-serifit text-2xl italic leading-snug text-ink md:text-[1.7rem]">{post.excerpt}</p>
            <div className="mt-8 space-y-6 text-[1.05rem] leading-relaxed text-slate-700">
              {paragraphs.length > 0 ? paragraphs.map((para, i) => <p key={i}>{para}</p>) : <p>{post.body}</p>}
            </div>
          </article>
        </Reveal>

        {related.length > 0 && (
          <Reveal className="mt-16 border-t border-ink/10 pt-12">
            <section aria-labelledby="related-heading">
              <p className="eyebrow text-ink/50"><span className="h-px w-8 bg-ink" aria-hidden="true" /> Keep reading</p>
              <h2 id="related-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-ink">Related articles</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {related.map((a) => (
                  <article key={a.slug} className="flex h-full flex-col rounded-3xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_20px_44px_rgba(5,11,20,0.10)]">
                    <h3 className="font-display text-base font-bold leading-snug tracking-tight text-ink">
                      <Link to={`/blog/${a.slug}`} className="transition hover:text-ink/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">{a.title}</Link>
                    </h3>
                    <Link to={`/blog/${a.slug}`} className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-ink transition hover:text-lime-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
                      Read article <ArrowRight className="h-4 w-4" />
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        <div className="mt-14 border-t border-ink/10 pt-8">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-lime-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
        </div>
      </main>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <CtaBand
          title="Have an idea?"
          accent="Let's build it."
          text="Tell us about your project and we will reply with next steps and a rough outline."
          primaryLabel="Start a project"
        />
      </section>

      <Footer />
    </div>
  );
}
