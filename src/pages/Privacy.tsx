import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-slate-50">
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
      <nav className="bg-navy px-6 py-4">
        <ol className="max-w-7xl mx-auto flex gap-2 text-xs text-slate-400">
          <li><span className="text-white">Privacy Policy</span></li>
        </ol>
      </nav>
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-display font-bold text-navy mb-6">Privacy Policy</h1>
          <p className="text-slate-600 leading-relaxed mb-6">This privacy policy explains how Kallazhagar Technologies collects, uses and protects personal information submitted through the contact form and website.</p>
          <p className="text-slate-600 leading-relaxed mb-6">We collect only the information you voluntarily provide — name, company, email, phone and project description — to respond to your enquiry. We do not sell or share your personal data with third parties.</p>
          <p className="text-slate-600 leading-relaxed">Enquiries are stored in our development database for follow-up. You may request access, correction or deletion of your data by contacting us.</p>
        </div>
      </section>
    </div>
  );
}
