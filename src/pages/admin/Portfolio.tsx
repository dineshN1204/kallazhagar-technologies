import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { createClient } from '@/lib/supabase/client';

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

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-display font-bold text-navy">Portfolio</h1>
            <Link to="/admin/portfolio/new" className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg text-sm font-medium transition">Add Project</Link>
          </div>
          {loading ? (
            <p className="text-slate-500">Loading…</p>
          ) : items.length === 0 ? (
            <p className="text-slate-500">No projects yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {items.map((p) => (
                <div key={p.id} className="p-4 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-slate-900">{p.title}</div>
                    <div className="text-xs text-slate-500">{p.category} · {p.slug}</div>
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/admin/portfolio/${p.id}`} className="text-xs border border-slate-300 text-slate-700 px-3 py-1 rounded hover:bg-slate-50 transition">Edit</Link>
                    <Link to={`/portfolio/${p.slug}`} className="text-xs border border-slate-300 text-slate-700 px-3 py-1 rounded hover:bg-slate-50 transition">View</Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
