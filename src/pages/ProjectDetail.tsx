import { useParams, Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';

const projects: Record<string, { title: string; category: string; url: string; overview: string; features: string[]; stack: string[] }> = {
  'kallazhagar-industries': {
    title: 'Kallazhagar Industries',
    category: 'Corporate Website / Manufacturing',
    url: 'https://www.kallazhagarindustries.com/',
    overview: 'A professional digital presence for a CNC, VMC and Lathe machining company serving precision automotive, valve, gear, shafts and bushes.',
    features: ['Business presentation', 'Manufacturing capabilities', 'Service presentation', 'Enquiry-oriented experience'],
    stack: ['Website development', 'Responsive design'],
  },
  'billing-management': {
    title: 'Kallazhagar Billing Management',
    category: 'Business Management Application',
    url: 'https://billing.kallazhagarindustries.com/',
    overview: 'A business application designed to support billing and delivery challan management.',
    features: ['Billing management', 'Delivery challan management', 'Business workflow'],
    stack: ['Web application', 'Business management'],
  },
  'kalla-motors': {
    title: 'Kalla Motors',
    category: 'Automotive Digital Platform',
    url: 'https://kallamotors.com/',
    overview: 'A digital platform for the pre-owned automotive business with vehicle listings, services and test drive booking.',
    features: ['Vehicle listings', 'Test drives', 'Part exchange', 'Servicing'],
    stack: ['Digital platform', 'Automotive'],
  },
};

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const p = projects[slug ?? ''];
  if (!p) return <div className="min-h-screen bg-slate-50 p-6"><p className="text-slate-600">Project not found.</p></div>;

  const projectUrl = canonicalUrl(`/portfolio/${slug}`);

  return (
    <div className="min-h-screen bg-slate-50">
      <PageSEO
        title={p.title}
        description={p.overview}
        path={`/portfolio/${slug}`}
        type="product"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Portfolio', url: canonicalUrl('/portfolio') },
          { name: p.title, url: projectUrl },
        ]}
      />
      <nav className="bg-navy px-6 py-4">
        <ol className="max-w-7xl mx-auto flex gap-2 text-xs text-slate-400">
          <li><Link to="/" className="text-indigo-400 hover:text-white transition">Home</Link></li>
          <li><span>/</span></li>
          <li><Link to="/portfolio" className="text-indigo-400 hover:text-white transition">Portfolio</Link></li>
          <li><span>/</span></li>
          <li><span className="text-white">{p.title}</span></li>
        </ol>
      </nav>
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-3 block">{p.category}</span>
          <h1 className="text-4xl font-display font-bold text-navy mb-4">{p.title}</h1>
          <p className="text-slate-600 text-lg mb-8 leading-relaxed">{p.overview}</p>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-lg font-bold text-navy mb-4">Features & Functionalities</h3>
              <ul className="text-slate-600 space-y-2 list-disc pl-5">
                {p.features.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold text-navy mb-4">Technology Stack</h3>
              <p className="text-slate-600">{p.stack.join(', ')}.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white text-sm px-4 py-2 rounded-lg text-center hover:bg-slate-900 transition">Visit Live Site</a>
            <Link to="/contact" className="flex-1 border border-navy text-navy text-sm px-4 py-2 rounded-lg hover:bg-navy hover:text-white transition text-center">Start a Project</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
