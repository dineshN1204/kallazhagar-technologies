import { Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';

const articles = [
  { slug: 'digital-transformation', title: 'Digital Transformation for Manufacturing', category: 'Digital Transformation', excerpt: 'How manufacturing businesses can modernize operations with digital tools.', date: '2026-01-15', readTime: '5 min' },
  { slug: 'ai-business-assistants', title: 'AI Assistants for Small Business', category: 'Artificial Intelligence', excerpt: 'Practical ways small businesses can adopt AI-powered assistants.', date: '2026-02-10', readTime: '6 min' },
  { slug: 'workflow-automation', title: 'Automating Repetitive Business Processes', category: 'Business Automation', excerpt: 'Identifying and automating the repetitive tasks that slow your team down.', date: '2026-03-05', readTime: '7 min' },
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-slate-50">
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
      <nav className="bg-navy px-6 py-4">
        <ol className="max-w-7xl mx-auto flex gap-2 text-xs text-slate-400">
          <li><Link to="/" className="text-indigo-400 hover:text-white transition">Home</Link></li>
          <li><span>/</span></li>
          <li><span className="text-white">Blog</span></li>
        </ol>
      </nav>
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-navy mb-4">Insights for a Smarter Digital Future.</h1>
          <p className="text-slate-600 text-lg mb-12 max-w-2xl">Articles on web development, artificial intelligence, business automation and technology trends.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {articles.map((a) => (
              <div key={a.slug} className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 transition animate-in fade-in zoom-in duration-700">
                <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-3 block">{a.category}</span>
                <h3 className="text-xl font-bold text-navy mb-3">{a.title}</h3>
                <p className="text-slate-600 mb-6">{a.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{a.date} · {a.readTime}</span>
                  <Link to={`/blog/${a.slug}`} className="text-indigo-600 font-semibold hover:underline">Read Article</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
