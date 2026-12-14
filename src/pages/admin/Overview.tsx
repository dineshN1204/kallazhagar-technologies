import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { createClient } from '@/lib/supabase/client';

export default function Overview() {
  const [stats, setStats] = useState<{ enquiries: number; services: number; projects: number; posts: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sb = createClient();
    (async () => {
      try {
        const [e, s, p, b] = await Promise.all([
          sb.from('enquiries').select('*', { count: 'exact', head: true }),
          sb.from('services').select('*', { count: 'exact', head: true }),
          sb.from('portfolio_projects').select('*', { count: 'exact', head: true }),
          sb.from('blog_posts').select('*', { count: 'exact', head: true }),
        ]);
        setStats({
          enquiries: e.count ?? 0,
          services: s.count ?? 0,
          projects: p.count ?? 0,
          posts: b.count ?? 0,
        });
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const cards = [
    ['New Enquiries', stats?.enquiries ?? 0, '/admin/enquiries'],
    ['Services', stats?.services ?? 0, '/admin/services'],
    ['Portfolio Projects', stats?.projects ?? 0, '/admin/portfolio'],
    ['Blog Posts', stats?.posts ?? 0, '/admin/blog'],
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-4xl font-display font-bold text-navy mb-2">Admin Overview</h1>
              <p className="text-slate-600">Manage enquiries, services, portfolio and blog content.</p>
            </div>
          </div>
          {loading ? (
            <p className="text-slate-500">Loading…</p>
          ) : (
            <div className="grid md:grid-cols-4 gap-6">
              {cards.map(([label, value, href]) => (
                <div key={label} className="p-6 rounded-2xl bg-white border border-slate-200">
                  <p className="text-sm text-slate-500 mb-2">{label}</p>
                  <Link to={String(href)} className="text-3xl font-display font-bold text-navy hover:text-indigo-600 transition">
                    {value}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
