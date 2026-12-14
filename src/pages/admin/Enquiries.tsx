import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type Enquiry = {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  service: string | null;
  status: string;
  created_at: string;
};

export default function Enquiries() {
  const [items, setItems] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sb = createClient();
    (async () => {
      try {
        const { data, error } = await sb
          .from('enquiries')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error) setItems(data as Enquiry[]);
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
          <h1 className="text-3xl font-display font-bold text-navy mb-6">Enquiries</h1>
          {loading ? (
            <p className="text-slate-500">Loading…</p>
          ) : items.length === 0 ? (
            <p className="text-slate-500">No enquiries yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse border border-slate-200 bg-white rounded-xl">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    {['Name', 'Company', 'Email', 'Service', 'Status', 'Received'].map((h) => (
                      <th key={h} className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {items.map((e) => (
                    <tr key={e.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                      <td className="px-4 py-3 text-sm font-medium text-slate-900">{e.name}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{e.company ?? '—'}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{e.email}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{e.service ?? '—'}</td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          e.status === 'new' ? 'bg-indigo-100 text-indigo-700' :
                          e.status === 'contacted' ? 'bg-blue-100 text-blue-700' :
                          e.status === 'qualified' ? 'bg-purple-100 text-purple-700' :
                          e.status === 'won' ? 'bg-green-100 text-green-700' :
                          e.status === 'lost' ? 'bg-red-100 text-red-700' :
                          e.status === 'spam' ? 'bg-gray-100 text-gray-600' :
                          'bg-gray-100 text-gray-600'
                        }`}>{e.status}</span>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-500">{new Date(e.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
