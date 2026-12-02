import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { setAuthFailureHandler } from '../utils/api';
import { useQueryClient } from '@tanstack/react-query';

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  mobile: string;
  profilePic: string;
  role: 'USER' | 'ADMIN' | 'MANAGER';
}

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  loading: boolean;
  login: (identifier: string, password: string) => Promise<AuthUser>;
  signup: (payload: SignupPayload) => Promise<AuthUser>;
  logout: () => Promise<void>;
  updateProfile: (payload: ProfileUpdatePayload) => Promise<AuthUser>;
  changePassword: (payload: PasswordChangePayload) => Promise<void>;
}

export interface SignupPayload {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  mobile: string;
  profilePic?: string;
  password: string;
  confirmPassword: string;
}

export interface ProfileUpdatePayload {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  mobile: string;
  profilePic: string;
}

export interface PasswordChangePayload {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'sosapient_token';
const USER_KEY = 'sosapient_user';

function baseUrl(): string {
  const base = import.meta.env.VITE_BASE_URL || '';
  if (!base && import.meta.env.PROD) {
    console.error('FATAL: VITE_BASE_URL is not set. Set it in the hosting env.');
  }
  return base;
}

function readToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

function parseJwtExp(token: string): number | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payload = JSON.parse(atob(parts[1]));
    return typeof payload.exp === 'number' ? payload.exp : null;
  } catch {
    return null;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState<string | null>(() => readToken());
  const [loading, setLoading] = useState(true);

  // Guard so an invalidated session clears state and redirects exactly once
  // even when multiple API requests return 401 concurrently.
  const logoutOnceRef = useRef(false);

  const persist = useCallback((nextToken: string | null, nextUser: AuthUser | null) => {
    setToken(nextToken);
    setUser(nextUser);
    try {
      if (nextToken) localStorage.setItem(TOKEN_KEY, nextToken);
      else localStorage.removeItem(TOKEN_KEY);
      if (nextUser) localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
      else localStorage.removeItem(USER_KEY);
    } catch {
      // storage unavailable; keep in-memory state only
    }
  }, []);

  const runLogout = useCallback(() => {
    if (logoutOnceRef.current) return;
    logoutOnceRef.current = true;
    persist(null, null);
    try {
      window.location.replace('/login');
    } catch {
      /* ignore */
    }
  }, [persist]);

  // Background revalidation of a cached session. Only called once on mount.
  const validateCachedSession = useCallback(async (t: string) => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(`${baseUrl()}/api/auth/me`, {
        headers: { Authorization: `Bearer ${t}` },
        signal: controller.signal,
      });
      if (res.status === 401) {
        // Confirmed expiration -> single logout.
        runLogout();
        return;
      }
      if (!res.ok) {
        // Ordinary API/network failure: keep cached session, do not wipe.
        return;
      }
      const data = await res.json().catch(() => null);
      if (data?.user) {
        persist(t, data.user as AuthUser);
      } else {
        runLogout();
      }
    } catch {
      // Keep cached session on network timeout; next navigation revalidates.
    } finally {
      clearTimeout(timeout);
    }
  }, [persist, runLogout]);

  useEffect(() => {
    // Wire the centralized 401 handler so any API request that genuinely
    // expires the session triggers a single logout + redirect.
    setAuthFailureHandler(runLogout);
    const t = readToken();
    if (t) {
      const exp = parseJwtExp(t);
      if (exp && exp * 1000 <= Date.now()) {
        // Token expired client-side. Clear once and redirect.
        logoutOnceRef.current = true;
        persist(null, null);
        setLoading(false);
        try {
          window.location.replace('/login');
        } catch {
          /* ignore */
        }
        return;
      }
      // Token present and not expired: trust cached session immediately so
      // there is no login flash on refresh. Revalidate in background.
      setLoading(false);
      void validateCachedSession(t);
      return;
    }
    // No token -> unauthenticated, no flash.
    setLoading(false);
  }, [validateCachedSession, persist, runLogout]);

  const login = useCallback(async (identifier: string, password: string) => {
    logoutOnceRef.current = false;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(`${baseUrl()}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.token || !data?.user) {
        throw new Error(data?.message || 'Invalid credentials');
      }
      persist(data.token as string, data.user as AuthUser);
      return data.user as AuthUser;
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new Error('Request timed out. Please check your connection and try again.');
      }
      throw err;
    } finally {
      clearTimeout(timeout);
    }
  }, [persist]);

  const signup = useCallback(async (payload: SignupPayload) => {
    logoutOnceRef.current = false;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(`${baseUrl()}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.token || !data?.user) {
        throw new Error(data?.message || 'Signup failed');
      }
      persist(data.token as string, data.user as AuthUser);
      return data.user as AuthUser;
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new Error('Request timed out. Please check your connection and try again.');
      }
      throw err;
    } finally {
      clearTimeout(timeout);
    }
  }, [persist]);

  const updateProfile = useCallback(async (payload: ProfileUpdatePayload) => {
    const t = readToken();
    if (!t) throw new Error('You are not logged in.');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(`${baseUrl()}/api/auth/me`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${t}` },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.user) {
        throw new Error(data?.message || 'Profile update failed');
      }
      persist(t, data.user as AuthUser);
      return data.user as AuthUser;
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new Error('Request timed out. Please check your connection and try again.');
      }
      throw err;
    } finally {
      clearTimeout(timeout);
    }
  }, [persist]);

  const changePassword = useCallback(async (payload: PasswordChangePayload) => {
    const t = readToken();
    if (!t) throw new Error('You are not logged in.');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(`${baseUrl()}/api/auth/password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${t}` },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || 'Password change failed');
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new Error('Request timed out. Please check your connection and try again.');
      }
      throw err;
    } finally {
      clearTimeout(timeout);
    }
  }, []);

  const logout = useCallback(async () => {
    logoutOnceRef.current = true;
    const t = readToken();
    persist(null, null);
    // Clear React Query cache so no stale data from the old account persists.
    queryClient.clear();
    try {
      if (t) {
        await fetch(`${baseUrl()}/api/auth/logout`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${t}` },
        });
      }
    } catch {
      // best-effort only
    }
  }, [persist]);

  const value = useMemo<AuthContextType>(() => ({
    user,
    token,
    isAuthenticated: Boolean(token && user),
    isAdmin: user?.role === 'ADMIN',
    loading,
    login,
    signup,
    logout,
    updateProfile,
    changePassword,
  }), [user, token, loading, login, signup, logout, updateProfile, changePassword]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export function getStoredToken(): string | null {
  return readToken();
}
