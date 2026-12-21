import { useState } from 'react';
import { Link } from 'react-router-dom';
import { createClient } from '@/lib/supabase/client';
import { ArrowLeft, ChevronDown, UserPlus } from 'lucide-react';

export default function Invite() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'owner' | 'administrator' | 'editor' | 'sales'>('editor');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      // Get current session token to forward to the server
      const res = await fetch('/api/auth/invite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${await getSessionToken()}`,
        },
        body: JSON.stringify({ email, role }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Invite failed');
      setSuccess(`Invited ${email} as ${role}.`);
      setEmail('');
    } catch (err: any) {
      setError(err.message || 'Invite failed');
    } finally {
      setLoading(false);
    }
  };

  async function getSessionToken(): Promise<string> {
    const sb = createClient();
    const { data } = await sb.auth.getSession();
    return data.session?.access_token ?? '';
  }

  const roles: { value: 'owner' | 'administrator' | 'editor' | 'sales'; label: string }[] = [
    { value: 'owner', label: 'Owner' },
    { value: 'administrator', label: 'Administrator' },
    { value: 'editor', label: 'Editor' },
    { value: 'sales', label: 'Sales' },
  ];

  const inputClass =
    'w-full px-5 py-3.5 text-sm text-ink bg-background border border-ink/15 rounded-2xl outline-none transition placeholder:text-slate-400 focus:border-ink focus:ring-2 focus:ring-volt disabled:cursor-not-allowed';
  const labelClass = 'block text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-ink/70 mb-2.5';

  return (
    <section className="px-6 py-10 lg:py-12">
      <div className="mx-auto max-w-lg">
        <div className="mb-8">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-lime-700 transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to admin
          </Link>
          <p className="eyebrow mt-6 flex w-full text-ink/50">
            <span className="h-px w-8 bg-ink" aria-hidden="true" /> Admin — Team
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">
            Invite <span className="font-serifit font-normal italic text-lime-700">Administrator</span>
          </h1>
          <p className="mt-3 leading-relaxed text-slate-600">Invite-only administrator access. The new user receives an account and can sign in at /auth/login.</p>
        </div>

        {success && (
          <div className="mb-6 rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-medium text-green-900" role="alert">
            {success}
          </div>
        )}
        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 rounded-3xl border border-ink/10 bg-white p-6 shadow-[0_24px_60px_rgba(5,11,20,0.06)] sm:p-8">
          <div>
            <label htmlFor="invite-email" className={labelClass}>Email address</label>
            <input
              id="invite-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="invite-role" className={labelClass}>Role</label>
            <div className="relative">
              <select
                id="invite-role"
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className={inputClass + ' cursor-pointer appearance-none pr-12'}
              >
                {roles.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:bg-volt disabled:opacity-80"
          >
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            {loading ? 'Inviting…' : 'Send Invite'}
          </button>
        </form>

        <p className="mt-8 text-center text-xs leading-relaxed text-slate-500">
          Server verifies the caller is owner/administrator before creating the account.{' '}
          <Link to="/auth/login" className="font-semibold text-lime-700 underline-offset-2 transition hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">Sign in</Link>
          {' '}to use this page.
        </p>
      </div>
    </section>
  );
}
