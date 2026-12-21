import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { ChevronDown, Search } from 'lucide-react';
import { AdminHeader, AdminLoading } from '@/components/ui/admin';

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
  const sb = createClient();
  const { data } = await sb.auth.getSession();
  return data.session?.access_token ?? '';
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

  if (loading) return <AdminLoading />;

  return (
    <section className="px-6 py-10 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <AdminHeader
          eyebrow="Admin — Inbox"
          title="Enquiries"
          accent="live."
          sub={`${total} total enquiry${total === 1 ? '' : 's'}`}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <label htmlFor="enquiry-status" className="sr-only">Filter by status</label>
              <select
                id="enquiry-status"
                value={filterStatus}
                onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }}
                className="w-full appearance-none rounded-full border border-ink/15 bg-white py-2.5 pl-5 pr-11 text-sm font-medium text-ink outline-none transition focus:border-ink focus:ring-2 focus:ring-volt sm:w-auto"
              >
                <option value="all">All statuses</option>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            </div>
            <div className="relative">
              <label htmlFor="enquiry-search" className="sr-only">Search enquiries</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                id="enquiry-search"
                type="search"
                placeholder="Search name, email, company…"
                value={filterSearch}
                onChange={(e) => { setFilterSearch(e.target.value); setPage(1); }}
                className="w-full rounded-full border border-ink/15 bg-white py-2.5 pl-11 pr-5 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-ink focus:ring-2 focus:ring-volt sm:w-64"
              />
            </div>
          </div>
        </AdminHeader>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700" role="alert">
            {error}
          </div>
        )}

        <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-ink text-white">
                  <th scope="col" className="px-5 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">Name</th>
                  <th scope="col" className="px-4 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">Email</th>
                  <th scope="col" className="px-4 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">Company</th>
                  <th scope="col" className="px-4 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">Service</th>
                  <th scope="col" className="px-4 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">Status</th>
                  <th scope="col" className="px-4 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">Internal Notes</th>
                  <th scope="col" className="px-5 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">Received</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center text-sm text-slate-500">
                      No enquiries found.
                    </td>
                  </tr>
                ) : (
                  items.map((e) => (
                    <tr key={e.id} className="border-b border-ink/[0.06] transition last:border-b-0 hover:bg-volt/[0.06]">
                      <td className="px-5 py-3.5 text-sm font-semibold text-ink">{e.name}</td>
                      <td className="px-4 py-3.5 text-sm text-slate-600">{e.email}</td>
                      <td className="px-4 py-3.5 text-sm text-slate-600">{e.company ?? '—'}</td>
                      <td className="px-4 py-3.5 text-sm text-slate-600">{e.service ?? '—'}</td>
                      <td className="px-4 py-3.5 text-sm">
                        <label htmlFor={`status-${e.id}`} className="sr-only">Status for {e.name}</label>
                        <select
                          id={`status-${e.id}`}
                          value={e.status}
                          onChange={(ev) => handleStatusChange(e.id, ev.target.value)}
                          className="cursor-pointer rounded-full border border-ink/15 bg-white px-3 py-1.5 text-xs font-semibold text-ink outline-none transition focus:border-ink focus:ring-2 focus:ring-volt"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3.5 text-sm">
                        <label htmlFor={`notes-${e.id}`} className="sr-only">Internal notes for {e.name}</label>
                        <textarea
                          id={`notes-${e.id}`}
                          value={e.internal_notes ?? ''}
                          onBlur={(ev) => handleNotesSave(e.id, ev.target.value)}
                          className="w-40 rounded-xl border border-ink/15 bg-white px-3 py-2 text-xs text-ink outline-none transition placeholder:text-slate-400 focus:border-ink focus:ring-2 focus:ring-volt"
                          placeholder="Internal notes…"
                          rows={2}
                        />
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-sm text-slate-500">
                        {new Date(e.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Page {page} of {totalPages}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page === 1 || loading}
                onClick={() => setPage(page - 1)}
                className="rounded-full border border-ink/15 bg-white px-5 py-2 text-sm font-semibold text-ink transition hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
              >
                Prev
              </button>
              <button
                type="button"
                disabled={page >= totalPages || loading}
                onClick={() => setPage(page + 1)}
                className="rounded-full border border-ink/15 bg-white px-5 py-2 text-sm font-semibold text-ink transition hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
