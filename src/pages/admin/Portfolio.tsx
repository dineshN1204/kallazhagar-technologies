import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { createClient } from '@/lib/supabase/client';
import { ArrowUpRight, Pencil, Plus } from 'lucide-react';
import { AdminEmpty, AdminHeader, AdminLoading } from '@/components/ui/admin';

export default function Portfolio() {
  const [items, setItems] = useState<{ id: string; title: string; slug: string; category: string; published: boolean }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sb = createClient();
    (async () => {
      try {
        const { data, error } = await sb
          .from('portfolio_projects')
          .select('id,title,slug,category,published')
          .order('display_order', { ascending: true });
        if (!error) setItems(data as any[]);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const publishedCount = items.filter((p) => p.published).length;

  return (
    <section className="px-6 py-10 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <AdminHeader
          eyebrow="Admin — Content"
          title="Portfolio"
          sub={`${items.length} projects · ${publishedCount} published`}
        >
          <Link to="/admin/portfolio/new" className="btn-primary">
            <Plus className="h-4 w-4" aria-hidden="true" /> Add Project
          </Link>
        </AdminHeader>

        {loading ? (
          <AdminLoading />
        ) : items.length === 0 ? (
          <AdminEmpty>No projects yet.</AdminEmpty>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {items.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-4 rounded-3xl border border-ink/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[0_20px_44px_rgba(5,11,20,0.08)]">
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-bold tracking-tight text-ink">{p.title}</p>
                  <p className="mt-1.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-volt">{p.category}</span>
                    <span className="truncate font-mono text-[11px] text-slate-500">{p.slug}</span>
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Link
                    to={`/admin/portfolio/${p.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold text-ink transition hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit
                  </Link>
                  <Link
                    to={`/portfolio/${p.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold text-ink transition hover:border-ink hover:text-lime-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
                  >
                    View <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
