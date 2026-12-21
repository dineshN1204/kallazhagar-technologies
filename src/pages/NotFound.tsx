import { Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center text-center p-6">
      <PageSEO
        title="404 — Page Not Found | Kallazhagar Technologies"
        description="The page you are looking for does not exist. Return to the homepage or contact us."
        path="/404"
        type="website"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: '404', url: canonicalUrl('/404') },
        ]}
      />
      <Nav />
      <main className="flex-1">
        <div className="max-w-2xl mx-auto">
          <h1 className="font-display font-bold text-6xl md:text-8xl text-foreground tracking-tight mb-4">404</h1>
          <p className="text-slate-600 text-lg mb-10">Page not found.</p>
          <Link to="/" className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-semibold bg-accent text-on-accent hover:bg-indigo-600 transition shadow-glow-indigo">
            Go Home <ArrowRight className="w-4 h-4"/>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
