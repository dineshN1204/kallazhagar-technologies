import { useParams, Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl, serviceSchema } from '@/lib/seo';

const detail: Record<string, { title: string; summary: string; challenges: string[]; solution: string; features: string[]; stack: string[] }> = {
  'website-design-development': {
    title: 'Website Design & Development',
    summary: 'Corporate websites, business websites, landing pages and custom digital experiences built responsively.',
    challenges: ['Outdated digital presence', 'Non-responsive layouts', 'Poor conversion rates'],
    solution: 'A responsive, performance-optimized website built on a modern design system with clear calls to action.',
    features: ['Responsive design', 'SEO-friendly structure', 'Fast loading', 'CMS content management'],
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  'custom-web-applications': {
    title: 'Custom Web Applications',
    summary: 'Business management systems, custom dashboards, internal applications and workflow platforms.',
    challenges: ['Manual processes', 'Disconnected tools', 'No real-time visibility'],
    solution: 'A custom web application centralizing your operations with role-based access and real-time dashboards.',
    features: ['Custom dashboards', 'Role-based access', 'Workflow automation', 'Reports and analytics'],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  'ai-automation': {
    title: 'AI & Business Automation',
    summary: 'AI-powered assistants, intelligent chatbots, workflow automation and business process automation.',
    challenges: ['Repetitive manual work', 'Slow response times', 'High operational cost'],
    solution: 'AI assistants and chatbots that handle routine interactions, plus workflow automation for your processes.',
    features: ['AI assistant', 'Intelligent chatbot', 'Workflow automation', 'AI integrations'],
    stack: ['AI integrations', 'Automation', 'TypeScript'],
  },
  'ui-ux-design': {
    title: 'UI/UX & Product Design',
    summary: 'Product interface design, user experience optimization, design systems and interactive product development.',
    challenges: ['Confusing interfaces', 'Inconsistent design', 'Poor user onboarding'],
    solution: 'User-centered interface design with a design system, optimized for usability and conversion.',
    features: ['Product interface design', 'UX optimization', 'Design systems', 'Interactive prototyping'],
    stack: ['Design systems', 'UI/UX', 'Prototyping'],
  },
  'e-commerce': {
    title: 'E-commerce & Digital Platforms',
    summary: 'E-commerce websites, online ordering platforms, product management systems and digital commerce experiences.',
    challenges: ['No online sales channel', 'Manual order handling', 'Poor product discovery'],
    solution: 'An e-commerce platform with product management, ordering and digital commerce experiences.',
    features: ['Product management', 'Online ordering', 'Digital commerce', 'Order tracking'],
    stack: ['E-commerce platforms', 'React', 'Payments'],
  },
  'seo-digital-growth': {
    title: 'SEO & Digital Growth',
    summary: 'Technical SEO, website performance optimization, search engine visibility and conversion optimization.',
    challenges: ['Low search visibility', 'Slow site speed', 'Poor conversion'],
    solution: 'Technical SEO, performance optimization and conversion rate optimization to grow visibility.',
    features: ['Technical SEO', 'Performance optimization', 'Search visibility', 'Conversion optimization'],
    stack: ['Technical SEO', 'Web performance', 'Analytics'],
  },
};

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const s = detail[slug ?? ''];
  if (!s) return <div className="min-h-screen bg-slate-50 p-6"><p className="text-slate-600">Service not found.</p></div>;

  const serviceUrl = canonicalUrl(`/services/${slug}`);

  return (
    <div className="min-h-screen bg-slate-50">
      <PageSEO
        title={s.title}
        description={s.summary}
        path={`/services/${slug}`}
        type="service"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Services', url: canonicalUrl('/services') },
          { name: s.title, url: serviceUrl },
        ]}
        ld={serviceSchema({
          name: s.title,
          description: s.summary,
          url: serviceUrl,
          provider: 'Kallazhagar Technologies',
        })}
      />
      <nav className="bg-navy px-6 py-4">
        <ol className="max-w-7xl mx-auto flex gap-2 text-xs text-slate-400">
          <li><Link to="/" className="text-indigo-400 hover:text-white transition">Home</Link></li>
          <li><span>/</span></li>
          <li><Link to="/services" className="text-indigo-400 hover:text-white transition">Services</Link></li>
          <li><span>/</span></li>
          <li><span className="text-white">{s.title}</span></li>
        </ol>
      </nav>
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-display font-bold text-navy mb-4">{s.title}</h1>
          <p className="text-slate-600 text-lg mb-8 leading-relaxed">{s.summary}</p>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-lg font-bold text-navy mb-3">Business challenges we address</h3>
              <ul className="text-slate-600 space-y-3 list-disc pl-5">
                {s.challenges.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold text-navy mb-3">Our solution</h3>
              <p className="text-slate-600 leading-relaxed">{s.solution}</p>
            </div>
          </div>
          <div className="mb-12">
            <h3 className="text-lg font-bold text-navy mb-4">Main features</h3>
            <ul className="text-slate-600 space-y-2 list-disc pl-5">
              {s.features.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </div>
          <div className="mb-12">
            <h3 className="text-lg font-bold text-navy mb-4">Technology approach</h3>
            <p className="text-slate-600">{s.stack.join(', ')}.</p>
          </div>
          <div className="text-center">
            <Link to="/contact" className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-semibold transition">
              Start a Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
