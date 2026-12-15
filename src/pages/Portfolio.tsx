import { Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';

const projects = [
  { slug: 'kallazhagar-industries', title: 'Kallazhagar Industries', category: 'Corporate Website / Manufacturing', description: 'A professional digital presence for a CNC, VMC and Lathe machining company.', url: 'https://www.kallazhagarindustries.com/' },
  { slug: 'billing-management', title: 'Kallazhagar Billing Management', category: 'Business Management Application', description: 'A business application supporting billing and delivery challan management.', url: 'https://billing.kallazhagarindustries.com/' },
  { slug: 'kalla-motors', title: 'Kalla Motors', category: 'Automotive Digital Platform', description: 'A digital platform for the pre-owned automotive business.', url: 'https://kallamotors.com/' },
];

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-slate-50">
      <PageSEO
        title="Portfolio — Real Projects. Practical Solutions."
        description="Three verified projects representing our work across manufacturing, business management and automotive digital platforms."
        path="/portfolio"
        type="website"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Portfolio', url: canonicalUrl('/portfolio') },
        ]}
      />
      <nav className="bg-navy px-6 py-4">
        <ol className="max-w-7xl mx-auto flex gap-2 text-xs text-slate-400">
          <li><Link to="/" className="text-indigo-400 hover:text-white transition">Home</Link></li>
          <li><span>/</span></li>
          <li><span className="text-white">Portfolio</span></li>
        </ol>
      </nav>
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-navy mb-4">Real Projects. Practical Solutions. Digital Impact.</h1>
          <p className="text-slate-600 text-lg mb-12 max-w-2xl">Three verified projects representing our work across manufacturing, business management and automotive digital platforms.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <div key={p.slug} className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 transition animate-in fade-in zoom-in duration-700">
                <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-3 block">{p.category}</span>
                <h3 className="text-xl font-bold text-navy mb-3">{p.title}</h3>
                <p className="text-slate-600 mb-6">{p.description}</p>
                <div className="flex gap-2">
                  <Link to={`/portfolio/${p.slug}`} className="flex-1 bg-navy text-white text-sm px-4 py-2 rounded-lg text-center hover:bg-slate-900 transition">Case Study</Link>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-sm border border-slate-300 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-100 transition text-center">Live Site</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
