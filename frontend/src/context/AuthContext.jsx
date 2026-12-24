import { createContext, useContext, useState } from 'react';
import { authApi } from '../services/api/authApi';

const AuthContext = createContext(null);
const STORAGE_KEY = 'zha_auth_session_v1';

export function AuthProvider({ children }) {
  // Per-tab sessionStorage lets different users stay signed in on different tabs
  // of the same browser without overwriting each other.
  const [user, setUser] = useState(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const persistUser = (nextUser) => {
    setUser(nextUser);
    try {
      if (nextUser) {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
      } else {
        window.sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  };

  const updateSessionUser = (partial) => {
    if (!user) return;
    persistUser({ ...user, ...partial });
  };

  const registerContributor = async ({ name, email, password }) => {
    return await authApi.register({ name, email, password });
  };

  const loginContributor = async ({ email, password }) => {
    const data = await authApi.login({ email, password });
    const session = { ...data, signedInAt: new Date().toISOString() };
    persistUser(session);
    return session;
  };

  const loginAdmin = async ({ email, password }) => {
    const data = await authApi.adminLogin({ email, password });
    const session = { ...data, signedInAt: new Date().toISOString() };
    persistUser(session);
    return session;
  };

  const logout = () => persistUser(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'ADMIN' || user?.role === 'SUPERUSER',
        isContributor:
          user?.role === 'CONTRIBUTOR' || user?.role === 'ADMIN' || user?.role === 'SUPERUSER',
        registerContributor,
        loginContributor,
        loginAdmin,
        updateSessionUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
