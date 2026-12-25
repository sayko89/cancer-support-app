import { createContext, useContext } from 'react';
import { usePersistentState } from '../hooks/usePersistentState';
import { signIn, signOut, signUp } from '../lib/session';

const SessionContext = createContext(null);
const EMPTY = { accounts: {}, current: null };

const isSession = (v) => Boolean(v && typeof v === 'object' && v.accounts && 'current' in v);

export function SessionProvider({ children }) {
  const [state, update, ready] = usePersistentState('session', EMPTY, isSession);

  const value = {
    user: state.current ? (state.accounts[state.current] ?? null) : null,
    login: (email) => update((s) => signIn(s, email)),
    register: (details) => update((s) => signUp(s, details)),
    logout: () => update(signOut),
  };

  // Kayıtlı oturum okunmadan yönlendirme yapılırsa giriş ekranı bir an görünüp kaybolur.
  if (!ready) return null;
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession, SessionProvider içinde kullanılmalı');
  return ctx;
}
