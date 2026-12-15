import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';

export default function Terms() {
  return (
    <div className="min-h-screen bg-slate-50">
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
      <nav className="bg-navy px-6 py-4">
        <ol className="max-w-7xl mx-auto flex gap-2 text-xs text-slate-400">
          <li><span className="text-white">Terms and Conditions</span></li>
        </ol>
      </nav>
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-display font-bold text-navy mb-6">Terms and Conditions</h1>
          <p className="text-slate-600 leading-relaxed mb-6">These terms govern your use of the Kallazhagar Technologies website and services.</p>
          <p className="text-slate-600 leading-relaxed mb-6">All content on this site is provided for informational purposes only. We do not guarantee specific business outcomes, delivery timelines or pricing unless confirmed in writing for a specific project.</p>
          <p className="text-slate-600 leading-relaxed">Contact details submitted through the form are used solely to respond to your enquiry, consistent with our Privacy Policy.</p>
        </div>
      </section>
    </div>
  );
}
