import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';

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

const STATUS_COLOR: Record<string, string> = {
  new: 'text-indigo-600 border-indigo-200 bg-indigo-50',
  reviewing: 'text-blue-600 border-blue-200 bg-blue-50',
  contacted: 'text-cyan-600 border-cyan-200 bg-cyan-50',
  qualified: 'text-emerald-600 border-emerald-200 bg-emerald-50',
  proposal_sent: 'text-amber-600 border-amber-200 bg-amber-50',
  won: 'text-green-600 border-green-200 bg-green-50',
  lost: 'text-slate-600 border-slate-200 bg-slate-50',
  spam: 'text-red-600 border-red-200 bg-red-50',
  archived: 'text-slate-500 border-slate-200 bg-slate-100',
};

async function getToken(): Promise<string> {
  const sb = createClient(import.meta.env.VITE_SUPABASE_URL!, import.meta.env.VITE_SUPABASE_KEY!);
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

export default function Overview() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await apiRequest('/api/admin/stats');
        const json = await res.json();
        if (!res.ok || !json.ok) throw new Error(json.error || 'Failed to load stats');
        if (!cancelled) setStats(json);
      } catch (err: any) {
        if (!cancelled) setError(err.message || 'Failed to load stats');
      } finally {
        if (!cancelled) setLoading(false);
      }
      return () => { cancelled = true; };
    })();
  }, []);

  if (loading) return <p className="text-slate-500">Loading…</p>;
  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-display font-bold text-navy mb-6">Admin Overview</h1>
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        </div>
      </div>
    );
  }

  const {
    enquiries_total = 0,
    enquiries_by_status = {},
    recent_submissions = [],
    lead_sources = {},
    content_counts = {},
    recent_activity = [],
    timeRange = 'Last 30 days',
  } = stats ?? {};

  const statusRows = STATUSES.map((s) => ({
    label: s.charAt(0).toUpperCase() + s.slice(1),
    count: enquiries_by_status[s] ?? 0,
    color: STATUS_COLOR[s] ?? 'text-slate-600 border-slate-200 bg-slate-50',
  }));

  const contentRows = [
    { label: 'Services', data: content_counts.services ?? { total: 0, published: 0, draft: 0 }, href: '/admin/services' },
    { label: 'Portfolio Projects', data: content_counts.projects ?? { total: 0, published: 0, draft: 0 }, href: '/admin/portfolio' },
    { label: 'Blog Posts', data: content_counts.posts ?? { total: 0, published: 0, draft: 0 }, href: '/admin/blog' },
  ];

  const sourceRows = Object.entries(lead_sources)
    .map(([source, count]) => ({ source, count: Number(count) }))
    .sort((a, b) => b.count - a.count);

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-navy mb-1">Admin Overview</h1>
              <p className="text-xs text-slate-500">
                Metrics cover {timeRange}. Counts reflect live database rows; activity lists the most recent administrator actions.
              </p>
            </div>
            <Link to="/admin/enquiries" className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg text-sm font-medium transition">
              Manage Enquiries
            </Link>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">{error}</div>
          )}

          {/* Stat cards */}
          <div className="grid md:grid-cols-4 gap-6 mb-10">
            <div className="p-6 rounded-2xl bg-white border border-slate-200">
              <p className="text-sm text-slate-500 mb-2">New Enquiries</p>
              <Link to="/admin/enquiries" className="text-3xl font-display font-bold text-navy hover:text-indigo-600 transition block">
                {enquiries_total}
              </Link>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-slate-200">
              <p className="text-sm text-slate-500 mb-2">Services</p>
              <div className="text-3xl font-display font-bold text-navy">
                {content_counts.services?.total ?? 0}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {content_counts.services?.published ?? 0} published · {content_counts.services?.draft ?? 0} draft
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-slate-200">
              <p className="text-sm text-slate-500 mb-2">Portfolio Projects</p>
              <div className="text-3xl font-display font-bold text-navy">
                {content_counts.projects?.total ?? 0}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {content_counts.projects?.published ?? 0} published · {content_counts.projects?.draft ?? 0} draft
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-slate-200">
              <p className="text-sm text-slate-500 mb-2">Blog Posts</p>
              <div className="text-3xl font-display font-bold text-navy">
                {content_counts.posts?.total ?? 0}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {content_counts.posts?.published ?? 0} published · {content_counts.posts?.draft ?? 0} draft
              </p>
            </div>
          </div>

          {/* Enquiry status distribution */}
          <div className="mb-10">
            <h2 className="text-lg font-bold text-navy mb-4">Enquiry Status Distribution</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-3 gap-3">
              {statusRows.length === 0 || statusRows.every((r) => r.count === 0) ? (
                <p className="col-span-full text-slate-500 text-sm">No enquiries recorded.</p>
              ) : (
                statusRows.map((r) => (
                  <div key={r.label} className="p-3 rounded-xl border flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-medium ${r.color}`}>{r.label}</span>
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'currentColor' }} />
                    </div>
                    <span className="text-lg font-bold text-navy">{r.count}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent submissions */}
          <div className="mb-10">
            <h2 className="text-lg font-bold text-navy mb-3 flex items-center gap-2">
              Recent Submissions
              <Link to="/admin/enquiries" className="text-xs border border-slate-300 text-slate-700 px-3 py-1 rounded hover:bg-slate-50 transition ml-auto">
                View all
              </Link>
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse border border-slate-200 bg-white rounded-xl">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Name</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Email</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Service</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase">Received</th>
                  </tr>
                </thead>
                <tbody>
                  {recent_submissions.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                        No enquiries yet.
                      </td>
                    </tr>
                  ) : (
                    recent_submissions.map((e: any) => (
                      <tr key={e.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                        <td className="px-4 py-3 text-sm font-medium text-slate-900">{e.name}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">{e.email}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">{e.service ?? '—'}</td>
                        <td className="px-4 py-3 text-sm">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium border ${STATUS_COLOR[e.status] ?? 'border-slate-200 text-slate-600'}`}>
                            {e.status.charAt(0).toUpperCase() + e.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-500">
                          {new Date(e.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Lead sources */}
          <div className="mb-10">
            <h2 className="text-lg font-bold text-navy mb-4">Lead Sources</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {sourceRows.length === 0 ? (
                <p className="col-span-full text-slate-500 text-sm">No lead sources recorded.</p>
              ) : (
                sourceRows.map(({ source, count }) => (
                  <div key={source} className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between">
                    <span className="text-sm text-slate-600">{source.charAt(0).toUpperCase() + source.slice(1)}</span>
                    <span className="text-sm font-bold text-navy">{count}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Published / draft content */}
          <div className="mb-10">
            <h2 className="text-lg font-bold text-navy mb-4">Content by Publication State</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {contentRows.map(({ label, data, href }) => (
                <div key={label} className="p-3 rounded-xl border border-slate-200 bg-white">
                  <div className="flex items-center justify-between mb-2">
                    <Link to={href} className="text-sm font-medium text-slate-700 hover:text-indigo-600 transition">
                      {label}
                    </Link>
                    <span className="text-xs font-bold text-navy">{data.total}</span>
                  </div>
                  <div className="flex gap-1 text-xs">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium text-green-600 border-green-200 bg-green-50`}>
                      ✓ {data.published} published
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium text-slate-600 border-slate-200 bg-slate-50`}>
                      {data.draft} draft
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent administrator activity */}
          <div className="mb-10">
            <h2 className="text-lg font-bold text-navy mb-4">Recent Administrator Activity</h2>
            <div className="space-y-2">
              {recent_activity.length === 0 ? (
                <p className="text-slate-500 text-sm">No administrator activity recorded.</p>
              ) : (
                recent_activity.map((a: any, i: number) => (
                  <div key={i} className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{a.action}</p>
                      <p className="text-xs text-slate-500">{a.target_type} {a.target_id ?? ''}{a.summary ? ` — ${a.summary}` : ''}</p>
                    </div>
                    <span className="text-xs text-slate-500">{new Date(a.created_at).toLocaleDateString()}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
