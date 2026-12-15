import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { createClient } from '@/lib/supabase/client';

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

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-display font-bold text-navy">Services</h1>
            <Link to="/admin/services/new" className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg text-sm font-medium transition">Add Service</Link>
          </div>
          {loading ? (
            <p className="text-slate-500">Loading…</p>
          ) : items.length === 0 ? (
            <p className="text-slate-500">No services yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {items.map((s) => (
                <div key={s.id} className="p-4 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-slate-900">{s.title}</div>
                    <div className="text-xs text-slate-500">{s.slug}</div>
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/admin/services/${s.id}`} className="text-xs border border-slate-300 text-slate-700 px-3 py-1 rounded hover:bg-slate-50 transition">Edit</Link>
                    <button
                      onClick={() => toggle(s.id, !s.published)}
                      className={`text-xs px-3 py-1 rounded transition ${s.published ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      {s.published ? 'Published' : 'Draft'}
                    </button>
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
