import { Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/page';

const paragraphs = [
  'All content on this site is provided for informational purposes only. We do not guarantee specific business outcomes, delivery timelines or pricing unless confirmed in writing for a specific project.',
  'Contact details submitted through the form are used solely to respond to your enquiry, consistent with our Privacy Policy.',
];

export default function Terms() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageSEO
        title="Terms and Conditions — Kallazhagar Technologies"
        description="These terms govern your use of the Kallazhagar Technologies website and services."
        path="/terms-and-conditions"
        type="website"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Terms and Conditions', url: canonicalUrl('/terms-and-conditions') },
        ]}
      />
      <Nav />

      <PageHero
        eyebrow="Legal"
        title="Terms and"
        accent="Conditions."
        sub="These terms govern your use of the Kallazhagar Technologies website and services."
      />

      <section className="mx-auto max-w-3xl px-6 py-16 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex flex-wrap gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            <li><Link to="/" className="transition hover:text-ink">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">Terms and Conditions</li>
          </ol>
        </nav>
        <div className="space-y-6">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-[1.05rem] leading-relaxed text-slate-700">{p}</p>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap gap-4 border-t border-ink/10 pt-8">
          <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
            Back to Home <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/privacy-policy" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
            Privacy Policy
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
