import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { ArrowRight } from 'lucide-react';
import { getPublishedServices } from '@/lib/data';

export default function Services() {
  const [services, setServices] = useState<{ title: string; slug: string; summary: string }[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const rows = await getPublishedServices();
        if (cancelled) return;
        setServices(rows.map((s) => ({ title: s.title, slug: s.slug, summary: s.summary ?? '' })));
      } catch {
        if (cancelled) return;
        setError(true);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  if (services === null) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Services | Kallazhagar Technologies" description="Technology solutions designed around your business." path="/services" type="website" />
        <Nav />
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground tracking-tight mb-3">Loading services…</h1>
            <p className="text-slate-600 text-lg">We're preparing the latest solutions.</p>
          </div>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Services | Kallazhagar Technologies" description="Technology solutions designed around your business." path="/services" type="website" />
        <Nav />
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground tracking-tight mb-3">Could not load services.</h1>
            <button onClick={() => window.location.reload()} className="btn-secondary px-8 py-3">Try again</button>
          </div>
        </section>
      </div>
    );
  }

  if (services.length === 0) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Services | Kallazhagar Technologies" description="No published services yet." path="/services" type="website" />
        <Nav />
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground tracking-tight mb-3">Technology Solutions Designed Around Your Business.</h1>
            <p className="text-slate-600 mb-8">No published services available yet.</p>
            <Link to="/contact" className="btn-primary px-8 py-3">Start a Project</Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent/20">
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
      <Nav />

      {/* Hero */}
      <section className="px-6 pt-20 pb-24 lg:pt-28 lg:pb-32">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-24 h-0.5 bg-accent mx-auto mb-8"/>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-foreground tracking-tight leading-tight mb-6">
            Technology Solutions Designed Around Your Business.
          </h1>
          <p className="text-slate-600 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            Choose the solution that matches your challenge. Each service below links to a detailed page with scope,
            features and next steps.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6 lg:py-28">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <article key={s.slug} className="card p-8 group">
                <h3 className="font-semibold text-xl text-foreground mb-3 tracking-tight">{s.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{s.summary}</p>
                <Link to={`/services/${s.slug}`} className="text-[11px] font-mono font-semibold text-accent hover:text-indigo-600 transition uppercase tracking-wider inline-flex items-center gap-1">
                  Learn more<ArrowRight className="w-3 h-3 ml-0.5"/>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 lg:py-32">
        <div className="max-w-2xl mx-auto text-center">
          <div className="relative rounded-[3rem] bg-[linear-gradient(135deg,#625BFF_0%,#071426_100%)] p-12 md:p-20 text-center overflow-hidden">
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-px h-3 bg-cyan-400"/>
              <span className="text-[11px] font-mono font-semibold text-cyan-400 uppercase tracking-wider">Ready to build?</span>
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight mb-6">Share your vision.</h2>
            <p className="text-indigo-100 mb-10 max-w-lg mx-auto leading-relaxed">Tell us your goals and we will craft a digital experience tailored to them.</p>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-semibold bg-accent text-on-accent hover:bg-indigo-600 transition shadow-glow-indigo">
              Start a Project
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
