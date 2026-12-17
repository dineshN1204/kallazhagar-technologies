import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl, serviceSchema } from '@/lib/seo';
import { getServiceBySlug } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [service, setService] = useState<{
    title: string;
    summary: string;
    challenges: string[] | null;
    solution: string;
    scope_of_work: string | null;
    features: string[];
    stack: string[];
    development_process: string[] | null;
    relevant_projects: string[] | null;
    faqs: Array<{ q: string; a: string }> | null;
  } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const row = await getServiceBySlug(slug ?? '');
        if (cancelled) return;
        if (!row) { setError(true); return; }
        setService({
          title: row.title,
          summary: row.summary,
          challenges: row.challenges ?? null,
          solution: row.content ?? '',
          scope_of_work: row.scope_of_work ?? null,
          features: row.development_process ? [] : [],
          stack: row.development_process ? [] : [],
          development_process: row.development_process ?? null,
          relevant_projects: row.relevant_projects ?? null,
          faqs: row.faqs ?? null,
        });
      } catch {
        if (cancelled) return;
        setError(true);
      }
    })();
    return () => { cancelled = true; };
  }, [slug]);

  if (service === null) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <PageSEO title="Service | Kallazhagar Technologies" description="Service detail." path="/services" type="service" />
        <p className="text-slate-600">Loading service…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <PageSEO title="Service not found | Kallazhagar Technologies" description="The requested service is not published." path="/services" type="service" />
        <p className="text-slate-600">Service not found.</p>
        <Link to="/services" className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-lg">Back to Services</Link>
      </div>
    );
  }

  const serviceUrl = canonicalUrl(`/services/${slug}`);

  return (
    <div className="min-h-screen bg-slate-50">
      <PageSEO
        title={service.title}
        description={service.summary}
        path={`/services/${slug}`}
        type="service"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Services', url: canonicalUrl('/services') },
          { name: service.title, url: serviceUrl },
        ]}
        ld={serviceSchema({
          name: service.title,
          description: service.summary,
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
          <li><span className="text-white">{service.title}</span></li>
        </ol>
      </nav>
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-display font-bold text-navy mb-4">{service.title}</h1>
          <p className="text-slate-600 text-lg mb-8 leading-relaxed">{service.summary}</p>

          {/* Service introduction — our solution */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-lg font-bold text-navy mb-3">Our solution</h3>
              <p className="text-slate-600 leading-relaxed">{service.solution}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-bold text-navy mb-3">Scope of work</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.scope_of_work ?? 'Defined during discovery based on your requirements and timeline.'}
              </p>
            </div>
          </div>

          {/* Business challenges */}
          <div className="mb-12">
            <h3 className="text-lg font-bold text-navy mb-4">Business challenges we address</h3>
            {service.challenges && service.challenges.length > 0 ? (
              <ul className="text-slate-600 space-y-2 list-disc pl-5">
                {service.challenges.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            ) : (
              <p className="text-slate-500 text-sm">Identified during discovery based on your operation.</p>
            )}
          </div>

          {/* Main features */}
          <div className="mb-12">
            <h3 className="text-lg font-bold text-navy mb-4">Main features</h3>
            <ul className="text-slate-600 space-y-2 list-disc pl-5">
              {[
                'Responsive design across all devices',
                'Fast, accessible pages',
                'Content you can manage yourself',
                'Integrations with your existing tools',
                'Launch support and handover documentation',
              ].map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </div>

          {/* Technology approach */}
          <div className="mb-12">
            <h3 className="text-lg font-bold text-navy mb-4">Technology approach</h3>
            <p className="text-slate-600">
              React, TypeScript and PostgreSQL. Built for your stack, deployed with CI-backed delivery.
            </p>
          </div>

          {/* Development process */}
          <div className="mb-12">
            <h3 className="text-lg font-bold text-navy mb-4">Development process</h3>
            {service.development_process && service.development_process.length > 0 ? (
              <ul className="text-slate-600 space-y-2 list-disc pl-5">
                {service.development_process.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            ) : (
              <ul className="text-slate-600 space-y-2 list-disc pl-5">
                {['Discover', 'Strategize', 'Design', 'Develop', 'Launch', 'Evolve'].map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            )}
          </div>

          {/* Relevant projects */}
          {service.relevant_projects && service.relevant_projects.length > 0 && (
            <div className="mb-12">
              <h3 className="text-lg font-bold text-navy mb-4">Relevant projects</h3>
              <ul className="text-slate-600 space-y-2 list-disc pl-5">
                {service.relevant_projects.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          )}

          {/* FAQs */}
          {service.faqs && service.faqs.length > 0 && (
            <div className="mb-12">
              <h3 className="text-lg font-bold text-navy mb-4">Frequently asked questions</h3>
              <div className="space-y-3">
                {service.faqs.map((faq, i) => (
                  <div key={i} className="border border-slate-200 rounded-xl p-4">
                    <p className="text-sm font-semibold text-navy">{faq.q}</p>
                    <p className="text-sm text-slate-600 mt-1">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/contact" className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-semibold transition flex items-center gap-2 inline-flex">
              Start a Project <ArrowRight className="w-4 h-4 ml-1"/>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
