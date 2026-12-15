import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  isAdmin: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const sb = createClient();
    sb.auth.getUser()
      .then(({ data }) => {
        setUser(data.user ?? null);
        if (data.user) loadRole(data.user.id);
        setLoading(false);
      })
      .catch(() => {
        setUser(null);
        setLoading(false);
      });
    const { data: sub } = sb.auth.onAuthStateChange((_event, session) => {
      const u = session?.user ?? null;
      setUser(u);
      if (u) loadRole(u.id);
      setLoading(false);
    });
    return () => sub?.subscription.unsubscribe();
  }, []);

  async function loadRole(_uid: string) {
    try {
      const sb = createClient();
      const { data: { session } } = await sb.auth.getSession();
      const token = session?.access_token;
      const response = await fetch('/api/auth/role', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        credentials: 'include',
      });
      if (!response.ok) {
        setRole(null);
        return;
      }
      const { role } = await response.json();
      setRole(role);
    } catch {
      setRole(null);
    }
  }

  const signIn = async (email: string, password: string) => {
    const sb = createClient();
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    if (data.user) {
      setUser(data.user);
      await loadRole(data.user.id);
    }
  };

  const signOut = async () => {
    const sb = createClient();
    await sb.auth.signOut();
    setRole(null);
  };

  const isAdmin = () => role === 'owner' || role === 'administrator';

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
