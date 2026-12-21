import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { createClient } from '@/lib/supabase/client';
import { ArrowUpRight, Pencil, Plus } from 'lucide-react';
import { AdminEmpty, AdminHeader, AdminLoading } from '@/components/ui/admin';

export default function Blog() {
  const [items, setItems] = useState<{ id: string; title: string; slug: string; published: boolean }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sb = createClient();
    (async () => {
      try {
        const { data, error } = await sb
          .from('blog_posts')
          .select('id,title,slug,published')
          .order('created_at', { ascending: false });
        if (!error) setItems(data as any[]);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const publishedCount = items.filter((a) => a.published).length;

  return (
    <section className="px-6 py-10 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <AdminHeader
          eyebrow="Admin — Content"
          title="Blog"
          sub={`${items.length} articles · ${publishedCount} published`}
        >
          <Link to="/admin/blog/new" className="btn-primary">
            <Plus className="h-4 w-4" aria-hidden="true" /> Add Article
          </Link>
        </AdminHeader>

        {loading ? (
          <AdminLoading />
        ) : items.length === 0 ? (
          <AdminEmpty>No articles yet.</AdminEmpty>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {items.map((a) => (
              <div key={a.id} className="flex items-center justify-between gap-4 rounded-3xl border border-ink/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[0_20px_44px_rgba(5,11,20,0.08)]">
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-bold tracking-tight text-ink">{a.title}</p>
                  <p className="mt-1 truncate font-mono text-[11px] text-slate-500">{a.slug}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Link
                    to={`/admin/blog/${a.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold text-ink transition hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit
                  </Link>
                  <Link
                    to={`/blog/${a.slug}`}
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
