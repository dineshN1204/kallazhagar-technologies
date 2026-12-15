import { useState } from 'react';
import { Link } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';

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
    // Best-effort: read the Supabase session token from client auth
    const sb = createClient(
      import.meta.env.VITE_SUPABASE_URL!,
      import.meta.env.VITE_SUPABASE_KEY!
    );
    const { data: { session } } = await sb.auth.getSession();
    return session?.access_token ?? '';
  }

  const roles: { value: 'owner' | 'administrator' | 'editor' | 'sales'; label: string }[] = [
    { value: 'owner', label: 'Owner' },
    { value: 'administrator', label: 'Administrator' },
    { value: 'editor', label: 'Editor' },
    { value: 'sales', label: 'Sales' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="py-12 px-6">
        <div className="max-w-lg mx-auto">
          <div className="mb-8">
            <Link to="/admin" className="text-indigo-600 hover:underline text-sm">&larr; Back to admin</Link>
            <h1 className="text-3xl font-display font-bold text-navy mb-2">Invite Administrator</h1>
            <p className="text-slate-600">Invite-only administrator access. The new user receives an account and can sign in at /auth/login.</p>
          </div>

          {success && (
            <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-900 text-sm font-medium">
              {success}
            </div>
          )}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                {roles.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white px-8 py-3 rounded-xl font-semibold transition w-full"
            >
              {loading ? 'Inviting…' : 'Send Invite'}
            </button>
          </form>

          <p className="mt-8 text-xs text-slate-500 text-center">
            Server verifies the caller is owner/administrator before creating the account.{' '}
            <Link to="/auth/login" className="text-indigo-600 hover:underline">Sign in</Link>
            to use this page.
          </p>
        </div>
      </section>
    </div>
  );
}
