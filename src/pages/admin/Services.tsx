import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { createClient } from '@/lib/supabase/client';
import { ArrowUpRight, Pencil, Plus } from 'lucide-react';
import { AdminEmpty, AdminHeader, AdminLoading } from '@/components/ui/admin';

export default function Services() {
  const [items, setItems] = useState<{ id: string; title: string; slug: string; published: boolean }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sb = createClient();
    (async () => {
      try {
        const { data, error } = await sb
          .from('services')
          .select('id,title,slug,published')
          .order('display_order', { ascending: true });
        if (!error) setItems(data as any[]);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const toggle = async (id: string, published: boolean) => {
    const sb = createClient();
    await (sb.from('services') as any).update({ published }).eq('id', id);
  };

  const publishedCount = items.filter((s) => s.published).length;

  return (
    <section className="px-6 py-10 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <AdminHeader
          eyebrow="Admin — Content"
          title="Services"
          sub={`${items.length} services · ${publishedCount} published`}
        >
          <Link to="/admin/services/new" className="btn-primary">
            <Plus className="h-4 w-4" aria-hidden="true" /> Add Service
          </Link>
        </AdminHeader>

        {loading ? (
          <AdminLoading />
        ) : items.length === 0 ? (
          <AdminEmpty>No services yet.</AdminEmpty>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {items.map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-4 rounded-3xl border border-ink/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[0_20px_44px_rgba(5,11,20,0.08)]">
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-bold tracking-tight text-ink">{s.title}</p>
                  <p className="mt-1 truncate font-mono text-[11px] text-slate-500">{s.slug}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Link
                    to={`/admin/services/${s.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold text-ink transition hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggle(s.id, !s.published)}
                    aria-pressed={s.published}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt ${
                      s.published ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {s.published ? 'Published' : 'Draft'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && items.length > 0 && (
          <p className="mt-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /> Tip: toggle a service between Published and Draft without leaving this page.
          </p>
        )}
      </div>
    </section>
  );
}
