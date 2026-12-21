import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  /** True once the admin role check has resolved for the current user (or there is no user). */
  roleLoaded: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  isAdmin: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<string | null>(null);
  const [roleLoaded, setRoleLoaded] = useState(false);

  /** Tokens with an in-flight role fetch, so the same token never triggers two requests */
  const roleFetches = new Set<string>();

  /** Fetch the admin role for the given access token; non-blocking by design. */
  function loadRole(token: string | null | undefined) {
    if (!token) {
      setRole(null);
      setRoleLoaded(true);
      return;
    }
    if (roleFetches.has(token)) return;
    roleFetches.add(token);
    fetch('/api/auth/role', {
      headers: { Authorization: `Bearer ${token}` },
      credentials: 'include',
    })
      .then(async (response) => {
        if (!response.ok) {
          setRole(null);
          return;
        }
        const { role } = await response.json();
        setRole(role);
      })
      .catch(() => setRole(null))
      .finally(() => {
        roleFetches.delete(token);
        setRoleLoaded(true);
      });
  }

  useEffect(() => {
    const sb = createClient();
    let cancelled = false;

    // Local session read first — instant paint from localStorage.
    sb.auth.getSession().then(({ data }) => {
      if (cancelled) return;
      setUser(data.session?.user ?? null);
      if (data.session) loadRole(data.session.access_token);
      else setRoleLoaded(true);
      setLoading(false);
    });

    // Network revalidation in the background — revokes stale sessions.
    sb.auth.getUser().then(({ data }) => {
      if (cancelled) return;
      setUser(data.user ?? null);
      if (!data.user) {
        setRole(null);
        setRoleLoaded(true);
      }
    });

    const { data: sub } = sb.auth.onAuthStateChange((_event, session) => {
      const u = session?.user ?? null;
      setUser(u);
      loadRole(session?.access_token);
      setLoading(false);
    });

    return () => {
      cancelled = true;
      sub?.subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const sb = createClient();
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    if (data.user) {
      setUser(data.user);
      // Non-blocking: the admin layout waits for the role without another await here.
      loadRole(data.session?.access_token);
    }
  };

  const signOut = async () => {
    const sb = createClient();
    await sb.auth.signOut();
    setRole(null);
    setRoleLoaded(true);
  };

  const isAdmin = () => role === 'owner' || role === 'administrator';

  return (
    <AuthContext.Provider value={{ user, loading, roleLoaded, signIn, signOut, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
