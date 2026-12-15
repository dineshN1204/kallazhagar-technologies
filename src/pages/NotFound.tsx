import { Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { useEffect } from 'react';

export default function NotFound() {
  useEffect(() => {
    document.title = '404 — Page Not Found | Kallazhagar Technologies';
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-center p-6">
      <PageSEO
        title="404 — Page Not Found"
        description="The page you are looking for does not exist. Return to the homepage or contact us."
        path="/404"
        type="website"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: '404', url: canonicalUrl('/404') },
        ]}
      />
      <h1 className="text-6xl font-display font-bold text-navy">404</h1>
      <p className="text-slate-600 text-lg mt-4">Page not found.</p>
      <Link to="/" className="mt-8 inline-block bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-semibold transition">Go Home</Link>
    </div>
  );
}
