import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';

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
      <section className="py-20 px-6 lg:py-28">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display font-bold text-3xl md:text-4xl text-foreground tracking-tight mb-8">Terms and Conditions</h1>
          <p className="text-slate-600 leading-relaxed mb-6">These terms govern your use of the Kallazhagar Technologies website and services.</p>
          <p className="text-slate-600 leading-relaxed mb-6">All content on this site is provided for informational purposes only. We do not guarantee specific business outcomes, delivery timelines or pricing unless confirmed in writing for a specific project.</p>
          <p className="text-slate-600 leading-relaxed">Contact details submitted through the form are used solely to respond to your enquiry, consistent with our Privacy Policy.</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
