import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl, articleSchema } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { getPostBySlug, getPublishedPosts } from '@/lib/data';
import { ArrowRight, Mail, Linkedin, Facebook, Twitter } from 'lucide-react';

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
      <div className="min-h-screen bg-navy text-white p-6">
        <PageSEO title="Article | Kallazhagar Technologies" description="Blog article." path="/blog" type="article" />
        <Nav />
        <p className="text-slate-400">Loading article…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-navy text-white p-6">
        <PageSEO title="Article not found | Kallazhagar Technologies" description="The requested article is not published." path="/blog" type="article" />
        <Nav />
        <p className="text-slate-400">Article not found.</p>
        <Link to="/blog" className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-semibold bg-indigo-600 text-white hover:bg-indigo-500 transition shadow-[0_0_20px_rgba(98,91,255,0.35)]">
          Back to Blog
        </Link>
      </div>
    );
  }

  const articleUrl = canonicalUrl(`/blog/${slug}`);
  const shareUrl = encodeURIComponent(articleUrl);
  const shareText = encodeURIComponent(post.title);

  return (
    <div className="min-h-screen bg-navy text-white selection:bg-indigo-500/30">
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
          <span className="text-[10px] font-mono font-semibold text-indigo-400 uppercase tracking-wider mb-3 block">{post.category}</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6 text-white leading-tight">{post.title}</h1>
          <div className="flex items-center gap-4 text-[10px] font-mono text-slate-500 mb-8">
            <span>{post.date} · {post.readTime}</span>
          </div>
          <div className="text-slate-300 leading-relaxed mb-8 max-w-xl">{post.excerpt}</div>
          <div className="text-slate-300 leading-relaxed max-w-xl">{post.body}</div>

          {/* Social sharing */}
          <div className="mt-12 pt-8 border-t border-white/10 mb-12">
            <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">Share this article</h3>
            <div className="flex gap-3">
              <a
                href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-indigo-400 hover:bg-indigo-500/20 hover:text-cyan-400 transition"
                aria-label="Share on Twitter"
              >
                <Twitter className="w-5 h-5"/>
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite?url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-indigo-400 hover:bg-indigo-500/20 hover:text-cyan-400 transition"
                aria-label="Share on LinkedIn"
              >
                <Linkedin className="w-5 h-5"/>
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-indigo-400 hover:bg-indigo-500/20 hover:text-cyan-400 transition"
                aria-label="Share on Facebook"
              >
                <Facebook className="w-5 h-5"/>
              </a>
              <a
                href={`mailto:?subject=${shareText}&body=${shareUrl}`}
                className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-indigo-400 hover:bg-indigo-500/20 hover:text-cyan-400 transition"
                aria-label="Share via email"
              >
                <Mail className="w-5 h-5"/>
              </a>
            </div>
          </div>

          {/* Related articles */}
          {related.length > 0 && (
            <div className="mt-12 pt-8 border-t border-white/10 mb-12">
              <h3 className="text-lg font-bold text-white mb-6">Related articles</h3>
              <div className="grid sm:grid-cols-3 gap-6">
                {related.map((a) => (
                  <div key={a.slug} className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-indigo-500/40 transition">
                    <h4 className="text-base font-bold text-white mb-2">{a.title}</h4>
                    <Link to={`/blog/${a.slug}`} className="text-sm font-semibold text-indigo-400 hover:text-cyan-400 transition inline-flex items-center gap-1">
                      Read article<ArrowRight className="w-3 h-3"/>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 pt-8 border-t border-white/10">
            <Link to="/blog" className="text-indigo-400 font-semibold hover:text-cyan-400 transition inline-flex items-center gap-1">
              Back to Blog
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
