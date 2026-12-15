import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';

type Enquiry = {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  service: string | null;
  status: string;
  internal_notes: string | null;
  created_at: string;
  lead_attribution: any;
};

const STATUSES = [
  'new',
  'reviewing',
  'contacted',
  'qualified',
  'proposal_sent',
  'won',
  'lost',
  'spam',
  'archived',
];

async function getToken(): Promise<string> {
  const sb = createClient(
    import.meta.env.VITE_SUPABASE_URL!,
    import.meta.env.VITE_SUPABASE_KEY!
  );
  const { data: { session } } = await sb.auth.getSession();
  return session?.access_token ?? '';
}

async function apiRequest(path: string, opts: RequestInit = {}) {
  const token = await getToken();
  const res = await fetch(path, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...opts.headers,
    },
  });
  return res;
}

export default function Enquiries() {
  const [items, setItems] = useState<Enquiry[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterSearch, setFilterSearch] = useState('');

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      params.set('page', String(page));
      params.set('page_size', String(pageSize));
      if (filterStatus !== 'all') params.set('status', filterStatus);
      if (filterSearch) params.set('search', filterSearch);

      const res = await apiRequest(`/api/enquiries?${params}`);
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Failed to load enquiries');
      setItems(json.items as Enquiry[]);
      setTotal(json.total ?? 0);
    } catch (err: any) {
      setError(err.message || 'Failed to load enquiries');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, filterStatus, filterSearch]);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const handleStatusChange = async (id: string, status: string) => {
    try {
      const res = await apiRequest(`/api/enquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Update failed');
      await fetchEnquiries();
    } catch (err: any) {
      setError(err.message || 'Update failed');
    }
  };

  const handleNotesSave = async (id: string, notes: string) => {
    try {
      const res = await apiRequest(`/api/enquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ internal_notes: notes }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Notes save failed');
      await fetchEnquiries();
    } catch (err: any) {
      setError(err.message || 'Notes save failed');
    }
  };

  const totalPages = Math.ceil(total / pageSize);

  if (loading) return <p className="text-slate-500">Loading…</p>;

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-display font-bold text-navy mb-2">Enquiries</h1>
              <p className="text-slate-600">
                {total} total enquiry{total === 1 ? '' : 's'}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <select
                value={filterStatus}
                onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }}
                className="px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none text-sm bg-white"
              >
                <option value="all">All statuses</option>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Search name, email, company…"
                value={filterSearch}
                onChange={(e) => { setFilterSearch(e.target.value); setPage(1); }}
                className="px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none text-sm w-full sm:w-64 bg-white"
              />
            </div>
          </div>

          {error && (
            <div className="mb-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-slate-200 bg-white rounded-xl">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Name</th>
                  <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Email</th>
                  <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Company</th>
                  <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Service</th>
                  <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Internal Notes</th>
                  <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Received</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                      No enquiries found.
                    </td>
                  </tr>
                ) : (
                  items.map((e) => (
                    <tr key={e.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                      <td className="px-4 py-3 text-sm font-medium text-slate-900">{e.name}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{e.email}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{e.company ?? '—'}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{e.service ?? '—'}</td>
                      <td className="px-4 py-3 text-sm">
                        <select
                          value={e.status}
                          onChange={(ev) => handleStatusChange(e.id, ev.target.value)}
                          className="px-2 py-1 rounded text-xs font-medium border border-slate-200 bg-white focus:outline-none"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <textarea
                          value={e.internal_notes ?? ''}
                          onBlur={(ev) => handleNotesSave(e.id, ev.target.value)}
                          className="px-2 py-1 rounded text-xs border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 w-40"
                          placeholder="Internal notes…"
                        />
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-500">
                        {new Date(e.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  )
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-sm text-slate-500">
                Page {page} of {totalPages}
              </p>
              <div className="flex gap-1">
                <button
                  disabled={page === 1 || loading}
                  onClick={() => setPage(page - 1)}
                  className="px-3 py-1.5 rounded border border-slate-300 bg-white text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Prev
                </button>
                <button
                  disabled={page >= totalPages || loading}
                  onClick={() => setPage(page + 1)}
                  className="px-3 py-1.5 rounded border border-slate-300 bg-white text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
