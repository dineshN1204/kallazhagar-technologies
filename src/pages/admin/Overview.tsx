import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { createClient } from '@/lib/supabase/client';
import { ArrowRight, Briefcase, FileText, Inbox, Layers } from 'lucide-react';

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

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-28" aria-label="Loading overview">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-ink/10 border-t-lime-600" />
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">Loading…</p>
      </div>
    );
  }
  if (error) {
    return (
      <section className="px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow text-ink/50"><span className="h-px w-8 bg-ink" aria-hidden="true" /> Admin</p>
          <h1 className="mb-6 mt-4 font-display text-4xl font-bold tracking-tight text-ink">Admin Overview</h1>
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700" role="alert">
            {error}
          </div>
        </div>
      </section>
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
  const maxSourceCount = sourceRows.reduce((max, r) => Math.max(max, r.count), 0);

  const statCards = [
    { label: 'New Enquiries', value: enquiries_total, sub: null as string | null, href: '/admin/enquiries' as string | null, icon: Inbox },
    { label: 'Services', value: content_counts.services?.total ?? 0, sub: `${content_counts.services?.published ?? 0} published · ${content_counts.services?.draft ?? 0} draft`, href: null, icon: Layers },
    { label: 'Portfolio Projects', value: content_counts.projects?.total ?? 0, sub: `${content_counts.projects?.published ?? 0} published · ${content_counts.projects?.draft ?? 0} draft`, href: null, icon: Briefcase },
    { label: 'Blog Posts', value: content_counts.posts?.total ?? 0, sub: `${content_counts.posts?.published ?? 0} published · ${content_counts.posts?.draft ?? 0} draft`, href: null, icon: FileText },
  ];

  return (
    <section className="px-6 py-10 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-ink/50"><span className="h-px w-8 bg-ink" aria-hidden="true" /> Admin — Overview</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
              Admin overview, <span className="font-serifit font-normal italic text-lime-700">at a glance.</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500">
              Metrics cover {timeRange}. Counts reflect live database rows; activity lists the most recent administrator actions.
            </p>
          </div>
          <Link to="/admin/enquiries" className="btn-primary shrink-0">
            Manage Enquiries <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700" role="alert">{error}</div>
        )}

        {/* Stat cards */}
        <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card) => (
            <div key={card.label} className="rounded-3xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(5,11,20,0.10)]">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">{card.label}</p>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-volt text-ink">
                  <card.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
              </div>
              {card.href ? (
                <Link to={card.href} className="mt-4 block font-display text-4xl font-extrabold tracking-tight text-ink transition hover:text-lime-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
                  {card.value}
                </Link>
              ) : (
                <p className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink">{card.value}</p>
              )}
              {card.sub ? <p className="mt-2 text-xs text-slate-500">{card.sub}</p> : <p className="mt-2 font-hand text-lg leading-none text-lime-700">tap to view ↓</p>}
            </div>
          ))}
        </div>

        {/* Enquiry status distribution */}
        <section aria-labelledby="status-heading" className="mb-10 rounded-3xl border border-ink/10 bg-white p-6 lg:p-7">
          <h2 id="status-heading" className="font-display text-xl font-bold tracking-tight text-ink">Enquiry Status Distribution</h2>
          {statusRows.length === 0 || statusRows.every((r) => r.count === 0) ? (
            <p className="mt-4 text-sm text-slate-500" role="status">No enquiries recorded.</p>
          ) : (
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {statusRows.map((r) => (
                <div key={r.label} className={`flex items-center justify-between rounded-full border py-2.5 pl-4 pr-5 ${r.color}`}>
                  <span className="flex items-center gap-2 text-xs font-semibold">
                    {r.label}
                    <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
                  </span>
                  <span className="font-display text-lg font-extrabold text-ink">{r.count}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recent submissions */}
        <section aria-labelledby="recent-heading" className="mb-10 overflow-hidden rounded-3xl border border-ink/10 bg-white">
          <div className="flex items-center justify-between gap-4 px-6 pb-4 pt-6 lg:px-7">
            <h2 id="recent-heading" className="font-display text-xl font-bold tracking-tight text-ink">Recent Submissions</h2>
            <Link to="/admin/enquiries" className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-ink text-white">
                  <th scope="col" className="px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">Name</th>
                  <th scope="col" className="px-4 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">Email</th>
                  <th scope="col" className="px-4 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">Service</th>
                  <th scope="col" className="px-4 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">Status</th>
                  <th scope="col" className="px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">Received</th>
                </tr>
              </thead>
              <tbody>
                {recent_submissions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-sm text-slate-500">
                      No enquiries yet.
                    </td>
                  </tr>
                ) : (
                  recent_submissions.map((e: any) => (
                    <tr key={e.id} className="border-b border-ink/[0.06] transition last:border-b-0 hover:bg-volt/[0.07]">
                      <td className="px-6 py-3.5 text-sm font-semibold text-ink">{e.name}</td>
                      <td className="px-4 py-3.5 text-sm text-slate-600">{e.email}</td>
                      <td className="px-4 py-3.5 text-sm text-slate-600">{e.service ?? '—'}</td>
                      <td className="px-4 py-3.5 text-sm">
                        <span className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_COLOR[e.status] ?? 'border-slate-200 text-slate-600'}`}>
                          {e.status.charAt(0).toUpperCase() + e.status.slice(1)}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-3.5 text-sm text-slate-500">
                        {new Date(e.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Lead sources */}
        <section aria-labelledby="sources-heading" className="mb-10 rounded-3xl border border-ink/10 bg-white p-6 lg:p-7">
          <h2 id="sources-heading" className="font-display text-xl font-bold tracking-tight text-ink">Lead Sources</h2>
          {sourceRows.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500" role="status">No lead sources recorded.</p>
          ) : (
            <ul className="mt-5 space-y-3.5">
              {sourceRows.map(({ source, count }) => (
                <li key={source} className="flex items-center gap-4">
                  <span className="w-32 shrink-0 truncate text-sm font-medium text-slate-700">{source.charAt(0).toUpperCase() + source.slice(1)}</span>
                  <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-ink/[0.06]" aria-hidden="true">
                    <span className="block h-full rounded-full bg-volt" style={{ width: `${maxSourceCount > 0 ? Math.max(6, Math.round((count / maxSourceCount) * 100)) : 0}%` }} />
                  </span>
                  <span className="w-10 shrink-0 text-right font-display text-base font-extrabold text-ink">{count}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Published / draft content */}
        <section aria-labelledby="content-heading" className="mb-10">
          <h2 id="content-heading" className="mb-5 font-display text-xl font-bold tracking-tight text-ink">Content by Publication State</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {contentRows.map(({ label, data, href }) => (
              <div key={label} className="rounded-3xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(5,11,20,0.08)]">
                <div className="flex items-start justify-between gap-3">
                  <Link to={href} className="font-display text-base font-bold tracking-tight text-ink transition hover:text-lime-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
                    {label}
                  </Link>
                  <span className="font-display text-2xl font-extrabold text-ink">{data.total}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 font-medium text-green-700">
                    ✓ {data.published} published
                  </span>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-medium text-slate-600">
                    {data.draft} draft
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent administrator activity */}
        <section aria-labelledby="activity-heading" className="rounded-3xl border border-ink/10 bg-white p-6 lg:p-7">
          <h2 id="activity-heading" className="font-display text-xl font-bold tracking-tight text-ink">Recent Administrator Activity</h2>
          {recent_activity.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500" role="status">No administrator activity recorded.</p>
          ) : (
            <ul className="mt-5 divide-y divide-ink/[0.06]">
              {recent_activity.map((a: any, i: number) => (
                <li key={i} className="flex items-center justify-between gap-4 py-3.5">
                  <div className="flex min-w-0 items-start gap-3">
                    <span aria-hidden="true" className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-volt ring-4 ring-volt/20" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">{a.action}</p>
                      <p className="truncate text-xs text-slate-500">{a.target_type} {a.target_id ?? ''}{a.summary ? ` — ${a.summary}` : ''}</p>
                    </div>
                  </div>
                  <span className="shrink-0 whitespace-nowrap font-mono text-[11px] text-slate-500">{new Date(a.created_at).toLocaleDateString()}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </section>
  );
}
