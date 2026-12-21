import type { ReactNode } from 'react';

export function AdminHeader({
  eyebrow, title, accent, sub, children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  sub?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <p className="eyebrow text-ink/50">
          <span className="h-px w-8 bg-ink" aria-hidden="true" /> {eyebrow}
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink">
          {title}
          {accent ? <> <span className="font-serifit font-normal italic text-lime-700">{accent}</span></> : null}
        </h1>
        {sub ? <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">{sub}</p> : null}
      </div>
      {children ? <div className="flex shrink-0 flex-wrap items-center gap-3">{children}</div> : null}
    </div>
  );
}

export function AdminLoading() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24" aria-label="Loading">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-ink/10 border-t-lime-600" />
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">Loading…</p>
    </div>
  );
}

export function AdminEmpty({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-3xl border border-dashed border-ink/20 bg-white/60 p-12 text-center" role="status">
      <p aria-hidden="true" className="mb-2 font-hand text-2xl text-ink/45">nothing here yet…</p>
      <p className="text-sm text-slate-500">{children}</p>
    </div>
  );
}
