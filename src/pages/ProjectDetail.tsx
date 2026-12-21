import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { getProjectBySlug } from '@/lib/data';
import { ArrowRight } from 'lucide-react';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<{
    title: string;
    category: string;
    overview: string;
    business_context: string | null;
    scope_role: string | null;
    features: string[];
    stack: string[];
    media: string[];
    url: string;
  } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const row = await getProjectBySlug(slug ?? '');
        if (cancelled) return;
        if (!row) { setError(true); return; }
        setProject({
          title: row.title,
          category: row.category,
          overview: row.overview ?? '',
          business_context: row.business_context ?? null,
          scope_role: row.scope_role ?? null,
          features: row.verified_features ?? [],
          stack: row.verified_tech_stack ?? [],
          media: row.media ?? [],
          url: row.project_url ?? '#',
        });
      } catch {
        if (cancelled) return;
        setError(true);
      }
    })();
    return () => { cancelled = true; };
  }, [slug]);

  if (project === null) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Project | Kallazhagar Technologies" description="Project case study." path="/portfolio" type="product" />
        <Nav />
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-slate-600">Loading project…</p>
          </div>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <PageSEO title="Project not found | Kallazhagar Technologies" description="The requested project is not published." path="/portfolio" type="product" />
        <Nav />
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-slate-600">Project not found.</p>
            <Link to="/portfolio" className="btn-secondary px-8 py-3">Back to Portfolio</Link>
          </div>
        </section>
      </div>
    );
  }

  const projectUrl = canonicalUrl(`/portfolio/${slug}`);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageSEO
        title={project.title}
        description={project.overview}
        path={`/portfolio/${slug}`}
        type="product"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Portfolio', url: canonicalUrl('/portfolio') },
          { name: project.title, url: projectUrl },
        ]}
      />
      <Nav />

      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <nav className="mb-10">
            <ol className="flex gap-2 text-xs font-mono text-slate-500 uppercase tracking-widest">
              <li><Link to="/" className="hover:text-accent transition">Home</Link></li>
              <li><span>/</span></li>
              <li><Link to="/portfolio" className="hover:text-accent transition">Portfolio</Link></li>
              <li><span>/</span></li>
              <li><span className="text-foreground">{project.title}</span></li>
            </ol>
          </nav>
          <span className="text-[11px] font-mono font-semibold text-accent uppercase tracking-widest mb-3 block">{project.category}</span>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground tracking-tight mb-6">{project.title}</h1>
          <p className="text-slate-600 text-lg mb-10 leading-relaxed">{project.overview}</p>

          <div className="mb-12">
            <h3 className="font-semibold text-lg text-foreground mb-4">Project Overview</h3>
            <p className="text-slate-600 leading-relaxed">{project.business_context ?? 'Project details to be confirmed from the live website.'}</p>
          </div>

          <div className="mb-12">
            <h3 className="font-semibold text-lg text-foreground mb-4">Project Screenshots</h3>
            {project.media.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.media.map((m, i) => (
                  <img key={i} src={m} alt={`${project.title} screenshot ${i + 1}`} className="rounded-xl w-full h-48 object-cover" />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border-dashed border-slate-300 bg-white shadow-sm p-12 text-center">
                <p className="text-slate-500 text-sm">No project screenshots available yet.</p>
              </div>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-10 mb-12">
            <div>
              <h3 className="font-semibold text-lg text-foreground mb-4">Features & Functionalities</h3>
              <ul className="text-slate-600 space-y-2 list-disc pl-5">
                {project.features.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-foreground mb-4">Technology Stack</h3>
              <p className="text-slate-600 leading-relaxed">{project.stack.length > 0 ? project.stack.join(', ') : 'To be verified from the live project.'}</p>
            </div>
          </div>

          <div className="mb-12">
            <h3 className="font-semibold text-lg text-foreground mb-4">Business Background</h3>
            <p className="text-slate-600 leading-relaxed">{project.business_context ?? 'Business background to be confirmed from the live website.'}</p>
          </div>

          <div className="mb-12">
            <h3 className="font-semibold text-lg text-foreground mb-4">Problem or Opportunity</h3>
            <p className="text-slate-600 leading-relaxed">Identified during engagement with the client; details to be confirmed from the live project.</p>
          </div>

          <div className="mb-12">
            <h3 className="font-semibold text-lg text-foreground mb-4">Our Approach</h3>
            <p className="text-slate-600 leading-relaxed">{project.scope_role ?? 'Approach tailored to the client\'s operational context.'}</p>
          </div>

          <div className="mb-12">
            <h3 className="font-semibold text-lg text-foreground mb-4">Design & Development Process</h3>
            <ul className="text-slate-600 space-y-2 list-disc pl-5">
              {['Discover', 'Strategize', 'Design', 'Develop', 'Launch', 'Evolve'].map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>

          <div className="mb-12">
            <h3 className="font-semibold text-lg text-foreground mb-4">Final Solution</h3>
            <p className="text-slate-600 leading-relaxed">A digital solution built around the client\'s workflow, with live site link below.</p>
          </div>

          <div className="mb-12">
            <h3 className="font-semibold text-lg text-foreground mb-4">Related Projects</h3>
            <p className="text-slate-500 text-sm mb-4">Explore other projects in the portfolio.</p>
            <Link to="/portfolio" className="text-sm font-semibold text-accent inline-flex items-center gap-1 hover:text-indigo-600 transition">
              View all projects <ArrowRight className="w-3 h-3"/>
            </Link>
          </div>

          <div className="flex gap-4">
            {project.url && project.url !== '#' ? (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 bg-accent text-on-accent text-sm px-6 py-3 rounded-xl hover:bg-indigo-600 transition shadow-glow-indigo text-center">
                Visit Live Site
              </a>
            ) : (
              <button disabled className="flex-1 border border-border text-slate-400 text-sm px-6 py-3 rounded-xl text-center">Visit Live Site</button>
            )}
            <Link to="/contact" className="flex-1 inline-flex items-center justify-center gap-2 border border-border text-foreground text-sm px-6 py-3 rounded-xl hover:bg-accent hover:text-on-accent transition text-center">Start a Project</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
