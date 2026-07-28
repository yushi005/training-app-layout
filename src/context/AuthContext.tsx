import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as Storage from './storage';

export type CadetSession = {
  name: string;
  email: string;
  rank: string;
};

type AuthState = {
  session: CadetSession | null;
  loading: boolean;
  signIn: (email: string, _password: string) => Promise<void>;
  signUp: (name: string, email: string, _password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const KEY = 'cadetcore.session.v1';

const AuthContext = createContext<AuthState | null>(null);

function deriveNameFromEmail(email: string): string {
  const local = email.split('@')[0] ?? 'Cadet';
  return local
    .replace(/[._-]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((s) => s[0]!.toUpperCase() + s.slice(1))
    .join(' ');
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<CadetSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await Storage.getItem(KEY);
        if (raw) setSession(JSON.parse(raw));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const persist = useCallback(async (s: CadetSession) => {
    await Storage.setItem(KEY, JSON.stringify(s));
    setSession(s);
  }, []);

  const signIn = useCallback(
    async (email: string, _password: string) => {
      const s: CadetSession = {
        name: deriveNameFromEmail(email),
        email,
        rank: 'Cadet',
      };
      await persist(s);
    },
    [persist],
  );

  const signUp = useCallback(
    async (name: string, email: string, _password: string) => {
      const s: CadetSession = { name: name.trim() || deriveNameFromEmail(email), email, rank: 'Cadet' };
      await persist(s);
    },
    [persist],
  );

  const signOut = useCallback(async () => {
    await Storage.deleteItem(KEY);
    setSession(null);
  }, []);

  const value = useMemo<AuthState>(
    () => ({ session, loading, signIn, signUp, signOut }),
    [session, loading, signIn, signUp, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
