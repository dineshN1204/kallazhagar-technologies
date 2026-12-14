import { useState } from 'react';
import { Link } from 'react-router-dom';
import { createClient } from '@/lib/supabase/client';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const form = new FormData(e.currentTarget as HTMLFormElement);
      const supabase = createClient();
      const { data: enquiry, error: enquiryError } = await supabase
        .from('enquiries')
        .insert({
          name: form.get('name') as string,
          email: form.get('email') as string,
          company: form.get('company') as string | null,
          service: form.get('service') as string,
          description: form.get('description') as string,
          preferred_contact_method: form.get('contact_method') as string | null,
        })
        .select('id')
        .single();

      if (enquiryError) throw enquiryError;

      const referrer = document.referrer || undefined;
      const url = new URL(window.location.href);
      await supabase.from('lead_attribution').insert({
        enquiry_id: enquiry.id,
        landing_page: url.pathname,
        referrer_url: referrer,
        utm_source: url.searchParams.get('utm_source') || undefined,
        utm_medium: url.searchParams.get('utm_medium') || undefined,
        utm_campaign: url.searchParams.get('utm_campaign') || undefined,
        utm_content: url.searchParams.get('utm_content') || undefined,
        utm_term: url.searchParams.get('utm_term') || undefined,
      });

      // Best-effort email notification — never blocks enquiry persistence.
      try {
        await fetch('/api/email/enquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: form.get('email'),
            name: form.get('name'),
            service: form.get('service'),
            description: form.get('description'),
          }),
        });
      } catch {
        // Email failure does not change enquiry status.
      }
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-navy px-6 py-4">
        <ol className="max-w-7xl mx-auto flex gap-2 text-xs text-slate-400">
          <li><Link to="/" className="text-indigo-400 hover:text-white transition">Home</Link></li>
          <li><span>/</span></li>
          <li><span className="text-white">Contact</span></li>
        </ol>
      </nav>
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="mb-10">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-navy mb-4">Let's Build Something That Moves Your Business Forward.</h1>
            <p className="text-slate-600">Whether you're building your first website, modernizing your business operations or developing your next digital product, we're ready to help.</p>
            <p className="text-sm text-slate-500 mt-3">Your enquiry is stored securely and used only to follow up on your project.</p>
          </div>
          {status === 'success' ? (
            <div className="p-6 rounded-2xl bg-green-50 border border-green-200 text-green-900 mb-8">
              <p className="font-semibold">Thank you. Your project enquiry has been submitted.</p>
              <p className="text-sm mt-2">We'll review your details and follow up through your preferred contact method.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 bg-white p-8 rounded-2xl border border-slate-200">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input name="name" type="text" required className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <input name="email" type="email" required className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                <input name="company" type="text" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Service Required</label>
                  <select name="service" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none">
                    <option>Website Design & Development</option>
                    <option>Custom Web Applications</option>
                    <option>AI & Business Automation</option>
                    <option>UI/UX & Product Design</option>
                    <option>E-commerce & Digital Platforms</option>
                    <option>SEO & Digital Growth</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Contact Method</label>
                  <select name="contact_method" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none">
                    <option>Email</option>
                    <option>Phone</option>
                    <option>WhatsApp</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Estimated Budget (optional)</label>
                <input name="budget" type="text" placeholder="e.g. $5,000 - $10,000" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Project Description</label>
                <textarea name="description" rows={4} required className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"></textarea>
              </div>
              <button type="submit" disabled={status === 'submitting'} className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white px-8 py-3 rounded-xl font-semibold transition w-full">
                {status === 'submitting' ? 'Submitting...' : 'Submit Project Enquiry'}
              </button>
              {status === 'error' && (
                <p className="text-sm text-red-600">Something went wrong. Please try again or contact us directly.</p>
              )}
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
