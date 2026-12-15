import { Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';

const services = [
  {
    slug: 'website-design-development',
    title: 'Website Design & Development',
    summary: 'Corporate websites, business websites, landing pages and custom digital experiences built responsively.',
  },
  {
    slug: 'custom-web-applications',
    title: 'Custom Web Applications',
    summary: 'Business management systems, custom dashboards, internal applications and workflow platforms.',
  },
  {
    slug: 'ai-automation',
    title: 'AI & Business Automation',
    summary: 'AI-powered assistants, intelligent chatbots, workflow automation and business process automation.',
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX & Product Design',
    summary: 'Product interface design, user experience optimization, design systems and interactive product development.',
  },
  {
    slug: 'e-commerce',
    title: 'E-commerce & Digital Platforms',
    summary: 'E-commerce websites, online ordering platforms, product management systems and digital commerce experiences.',
  },
  {
    slug: 'seo-digital-growth',
    title: 'SEO & Digital Growth',
    summary: 'Technical SEO, website performance optimization, search engine visibility and conversion optimization.',
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-slate-50">
      <PageSEO
        title="Technology Solutions Designed Around Your Business."
        description="Choose the solution that matches your challenge. Website design, custom web applications, AI automation, UI/UX design, e-commerce and SEO."
        path="/services"
        type="website"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Services', url: canonicalUrl('/services') },
        ]}
      />
      <nav className="bg-navy px-6 py-4">
        <ol className="max-w-7xl mx-auto flex gap-2 text-xs text-slate-400">
          <li><Link to="/" className="text-indigo-400 hover:text-white transition">Home</Link></li>
          <li><span>/</span></li>
          <li><span className="text-white">Services</span></li>
        </ol>
      </nav>
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-navy mb-4">Technology Solutions Designed Around Your Business.</h1>
          <p className="text-slate-600 text-lg mb-12 max-w-2xl">Choose the solution that matches your challenge. Each service below links to a detailed page with scope, features and next steps.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.slug} className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 transition animate-in fade-in zoom-in duration-700">
                <h3 className="text-xl font-bold text-navy mb-3">{s.title}</h3>
                <p className="text-slate-600 mb-6">{s.summary}</p>
                <Link to={`/services/${s.slug}`} className="text-sm font-semibold text-indigo-600 hover:underline">
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
