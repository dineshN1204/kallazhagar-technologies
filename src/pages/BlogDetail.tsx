import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl, articleSchema } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { getPostBySlug, getPublishedPosts } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

const categoryNames: Record<string, string> = {
  '11111111-1111-1111-1111-111111111101': 'Web Development',
  '11111111-1111-1111-1111-111111111102': 'Artificial Intelligence',
  '11111111-1111-1111-1111-111111111103': 'Business Automation',
  '11111111-1111-1111-1111-111111111104': 'Digital Transformation',
};

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<{
    title: string;
    excerpt: string;
    body: string;
    date: string;
    readTime: string;
    category: string;
    image: string | null;
    authorId: string | null;
    categoryId: string | null;
  } | null>(null);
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

  if (post === null) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Article | Kallazhagar Technologies" description="Blog article." path="/blog" type="article" />
        <Nav />
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-slate-600">Loading article…</p>
          </div>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Article not found | Kallazhagar Technologies" description="The requested article is not published." path="/blog" type="article" />
        <Nav />
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-slate-600">Article not found.</p>
            <Link to="/blog" className="btn-secondary px-8 py-3">Back to Blog</Link>
          </div>
        </section>
      </div>
    );
  }

  const articleUrl = canonicalUrl(`/blog/${slug}`);
  const shareUrl = encodeURIComponent(articleUrl);
  const shareText = encodeURIComponent(post.title);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent/20">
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

      <section className="py-20 px-6">
        <article className="max-w-3xl mx-auto">
          {post.image && (
            <div className="mb-8">
              <img src={post.image} alt={post.title} className="w-full h-64 object-cover rounded-2xl" />
            </div>
          )}
          <span className="text-[11px] font-mono font-semibold text-accent uppercase tracking-widest mb-3 block">{post.category}</span>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground tracking-tight mb-6 leading-tight">{post.title}</h1>
          <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400 mb-8">
            <span>{post.date} · {post.readTime}</span>
          </div>
          <div className="text-slate-600 leading-relaxed mb-8 max-w-xl">{post.excerpt}</div>
          <div className="text-slate-600 leading-relaxed max-w-xl prose prose-invert prose-slate">{post.body}</div>

          <div className="mt-12 pt-8 border-t border-border mb-12">
            <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">Share this article</h3>
            <div className="flex gap-3">
              <a href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-white hover:border-accent transition" aria-label="Share on Twitter">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4a10.5 10.5 0 00-5.35 20.88c8.1 0 12.53-6.7 12.87-12.57A4.93 4.93 0 009 16.43a4.58 4.58 0 01-1.43.19c-1.1 0-2.1-.34-2.91-.91"/></svg>
              </a>
              <a href={`https://www.linkedin.com/sharing/share-offsite?url=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-white hover:border-accent transition" aria-label="Share on LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-white hover:border-accent transition" aria-label="Share on Facebook">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href={`mailto:?subject=${shareText}&body=${shareUrl}`} className="w-10 h-10 rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-white hover:border-accent transition" aria-label="Share via email">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 8l-2.31 3.09A2 2 0 0118.48 11H17v-3h2zM4 8H2v11c0 1.1.9 2 2 2h12v-6H4z"/></svg>
              </a>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-12 pt-8 border-t border-border mb-12">
              <h3 className="font-semibold text-lg text-foreground mb-6">Related articles</h3>
              <div className="grid sm:grid-cols-3 gap-6">
                {related.map((a) => (
                  <div key={a.slug} className="p-6 rounded-xl border border-border bg-card hover:border-accent/50 transition-colors">
                    <h4 className="font-semibold text-base text-foreground mb-2">{a.title}</h4>
                    <Link to={`/blog/${a.slug}`} className="text-sm font-semibold text-accent inline-flex items-center gap-1 hover:text-indigo-600 transition">
                      Read article<ArrowRight className="w-3 h-3"/>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 pt-8 border-t border-border">
            <Link to="/blog" className="text-sm font-semibold text-accent inline-flex items-center gap-1 hover:text-indigo-600 transition">Back to Blog</Link>
          </div>
        </article>
      </section>

      <Footer />
    </div>
  );
}
