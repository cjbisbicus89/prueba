import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { setAuthToken } from '../lib/api-client';

interface User {
  readonly id: string;
  readonly username: string;
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly updatedAt: string;
}

interface AuthState {
  readonly token: string | null;
  readonly user: User | null;
}

interface AuthContextValue extends AuthState {
  login: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ token: null, user: null });

  const login = useCallback((token: string, user: User) => {
    setAuthToken(token);
    setState({ token, user });
  }, []);

  const logout = useCallback(() => {
    setAuthToken(null);
    setState({ token: null, user: null });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return ctx;
}
