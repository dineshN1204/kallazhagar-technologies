import { Link } from 'react-router-dom';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-ink text-white">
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
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-24">
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/15 blur-[130px]" />
        <div className="relative mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center text-volt">
            <span className="h-px w-8 bg-volt" aria-hidden="true" /> Error — 404 <span className="h-px w-8 bg-volt" aria-hidden="true" />
          </p>
          <h1 aria-label="404 — page not found" className="mt-6 font-display text-[7rem] font-extrabold leading-none tracking-tight sm:text-[10rem]">
            <span aria-hidden="true">4<span className="text-volt">0</span>4</span>
          </h1>
          <p className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">
            Page not <span className="font-serifit font-normal italic text-volt">found.</span>
          </p>
          <p className="mx-auto mt-5 max-w-md leading-relaxed text-white/60">
            The page you are looking for does not exist — it may have moved, or the address may be mistyped.
          </p>
          <p aria-hidden="true" className="mt-6 rotate-[-2deg] font-hand text-2xl text-volt">dead end — head back ↓</p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/" className="btn-primary">
              <ArrowLeft className="h-4 w-4" /> Go Home
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
            >
              Contact us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
