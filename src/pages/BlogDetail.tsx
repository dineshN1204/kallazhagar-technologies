import { useParams, Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl, articleSchema } from '@/lib/seo';

const articles: Record<string, { title: string; category: string; excerpt: string; body: string; date: string; readTime: string }> = {
  'digital-transformation': {
    title: 'Digital Transformation for Manufacturing',
    category: 'Digital Transformation',
    excerpt: 'How manufacturing businesses can modernize operations with digital tools.',
    body: 'Manufacturing businesses face pressure to modernize. Digital tools can improve quality control, reduce downtime and connect the shop floor to the office.',
    date: 'January 15, 2026', readTime: '5 min',
  },
  'ai-business-assistants': {
    title: 'AI Assistants for Small Business',
    category: 'Artificial Intelligence',
    excerpt: 'Practical ways small businesses can adopt AI-powered assistants.',
    body: 'AI assistants handle routine inquiries, qualify leads and free up your team to focus on higher-value work.',
    date: 'February 10, 2026', readTime: '6 min',
  },
  'workflow-automation': {
    title: 'Automating Repetitive Business Processes',
    category: 'Business Automation',
    excerpt: 'Identifying and automating the repetitive tasks that slow your team down.',
    body: 'Start by mapping your most repeated manual tasks, then automate them with workflow tools that integrate with your existing systems.',
    date: 'March 5, 2026', readTime: '7 min',
  },
};

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const a = articles[slug ?? ''];
  if (!a) return <div className="min-h-screen bg-slate-50 p-6"><p className="text-slate-600">Article not found.</p></div>;

  const articleUrl = canonicalUrl(`/blog/${slug}`);

  return (
    <div className="min-h-screen bg-slate-50">
      <PageSEO
        title={a.title}
        description={a.excerpt}
        path={`/blog/${slug}`}
        type="article"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Blog', url: canonicalUrl('/blog') },
          { name: a.title, url: articleUrl },
        ]}
        ld={articleSchema({
          headline: a.title,
          description: a.excerpt,
          url: articleUrl,
          datePublished: a.date,
          author: 'Kallazhagar Technologies',
        })}
      />
      <nav className="bg-navy px-6 py-4">
        <ol className="max-w-7xl mx-auto flex gap-2 text-xs text-slate-400">
          <li><Link to="/" className="text-indigo-400 hover:text-white transition">Home</Link></li>
          <li><span>/</span></li>
          <li><Link to="/blog" className="text-indigo-400 hover:text-white transition">Blog</Link></li>
          <li><span>/</span></li>
          <li><span className="text-white">{a.title}</span></li>
        </ol>
      </nav>
      <section className="py-20 px-6">
        <article className="max-w-3xl mx-auto">
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-3 block">{a.category}</span>
          <h1 className="text-4xl font-display font-bold text-navy mb-4">{a.title}</h1>
          <div className="text-xs text-slate-500 mb-8">{a.date} · {a.readTime}</div>
          <div className="text-slate-600 leading-relaxed mb-8">{a.excerpt}</div>
          <div className="prose prose-slate max-w-none">{a.body}</div>
          <div className="mt-12 pt-8 border-t border-slate-200">
            <Link to="/blog" className="text-indigo-600 font-semibold hover:underline">← Back to Blog</Link>
          </div>
        </article>
      </section>
    </div>
  );
}
