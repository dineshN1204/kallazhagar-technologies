import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageSEO
        title="Privacy Policy — Kallazhagar Technologies"
        description="This privacy policy explains how Kallazhagar Technologies collects, uses and protects personal information submitted through the contact form and website."
        path="/privacy-policy"
        type="website"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Privacy Policy', url: canonicalUrl('/privacy-policy') },
        ]}
      />
      <Nav />
      <section className="py-20 px-6 lg:py-28">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display font-bold text-3xl md:text-4xl text-foreground tracking-tight mb-8">Privacy Policy</h1>
          <p className="text-slate-600 leading-relaxed mb-6">This privacy policy explains how Kallazhagar Technologies collects, uses and protects personal information submitted through the contact form and website.</p>
          <p className="text-slate-600 leading-relaxed mb-6">We collect only the information you voluntarily provide — name, company, email, phone and project description — to respond to your enquiry. We do not sell or share your personal data with third parties.</p>
          <p className="text-slate-600 leading-relaxed mb-6">Enquiries are stored for follow-up. You may request access, correction or deletion of your data by contacting us.</p>
          <p className="text-slate-600 leading-relaxed">The site uses contact-form submissions, optional analytics and an AI assistant. Personal data is not sent to the AI provider unless required for the requested service and covered by the privacy notice.</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
