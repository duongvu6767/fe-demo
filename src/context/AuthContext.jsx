import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api, TOKEN_KEY, USER_KEY } from '../services/api';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(USER_KEY) || 'null'); } catch { return null; }
  });

  useEffect(() => {
    if (!token) { setUser(null); localStorage.removeItem(USER_KEY); return; }
    api.get('/auth/me').then(({ data }) => {
      setUser(data); localStorage.setItem(USER_KEY, JSON.stringify(data));
    }).catch(() => {
      // Keep the token until an authenticated request confirms it is invalid.
    });
  }, [token]);

  const login = async (credentials) => {
    const { data } = await api.post('/auth/login', credentials);
    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return data;
  };
  const logout = () => {
    localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(USER_KEY);
    setToken(null); setUser(null);
  };
  const value = useMemo(() => ({ token, user, login, logout, isAdmin: user?.role === 'ADMIN', isCustomer: user?.role === 'CUSTOMER' }), [token, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
