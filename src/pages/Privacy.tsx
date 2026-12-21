import { Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/page';

const paragraphs = [
  'We collect only the information you voluntarily provide — name, company, email, phone and project description — to respond to your enquiry. We do not sell or share your personal data with third parties.',
  'Enquiries are stored for follow-up. You may request access, correction or deletion of your data by contacting us.',
  'The site uses contact-form submissions, optional analytics and an AI assistant. Personal data is not sent to the AI provider unless required for the requested service and covered by the privacy notice.',
];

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

      <PageHero
        eyebrow="Legal"
        title="Privacy"
        accent="Policy."
        sub="This privacy policy explains how Kallazhagar Technologies collects, uses and protects personal information submitted through the contact form and website."
      />

      <section className="mx-auto max-w-3xl px-6 py-16 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex flex-wrap gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            <li><Link to="/" className="transition hover:text-ink">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">Privacy Policy</li>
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
          <Link to="/terms-and-conditions" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
            Terms and Conditions
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
