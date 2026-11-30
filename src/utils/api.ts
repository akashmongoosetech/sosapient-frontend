import { getStoredToken } from '../contexts/AuthContext';

export function getBaseUrl(): string {
  const base = import.meta.env.VITE_BASE_URL || '';
  if (!base && import.meta.env.PROD) {
    console.error('FATAL: VITE_BASE_URL is not set. API calls will fail. Set it in the hosting env.');
  }
  return base;
}

export function requireBaseUrl(): string {
  const base = getBaseUrl();
  if (!base && import.meta.env.PROD) {
    throw new Error('VITE_BASE_URL is not configured');
  }
  return base;
}

export function getToken(): string {
  try {
    return localStorage.getItem('sosapient_token') || '';
  } catch {
    return '';
  }
}

export function getAuthHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const token = getStoredToken() || getToken();
  return token ? { Authorization: `Bearer ${token}`, ...extra } : { ...extra };
}

export function authFetch(input: RequestInfo | URL, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers || {});
  const token = getStoredToken() || getToken();
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  return fetch(input, { ...init, headers }).then((res) => {
    // Central 401 handling: clear invalid session once, redirect to login (except auth pages)
    if (res.status === 401) {
      try {
        const url = typeof input === 'string' ? input : input instanceof URL ? input.pathname : '';
        const onAuthPage =
          window.location.pathname === '/login' || window.location.pathname === '/signup';
        if (!onAuthPage && url.includes('/api/auth/me')) {
          localStorage.removeItem('sosapient_token');
          localStorage.removeItem('sosapient_user');
        }
      } catch {
        /* ignore storage errors */
      }
    }
    return res;
  });
}

/* ---------- User Management API ---------- */

const USERS_BASE = `${getBaseUrl()}/api/admin/users`;

export interface UserItem {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  mobile: string;
  profilePic: string;
  role: 'USER' | 'ADMIN' | 'MANAGER';
  createdAt: string;
  updatedAt: string;
}

export interface UsersPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

export interface UsersResponse {
  success: boolean;
  data: UserItem[];
  pagination: UsersPagination;
}

export interface UserDetailResponse {
  success: boolean;
  data: UserItem;
}

export interface UserActionResponse {
  success: boolean;
  message: string;
  data?: UserItem;
}

export interface CreateUserPayload {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  mobile: string;
  profilePic?: string;
  password: string;
  confirmPassword: string;
  role: 'USER' | 'ADMIN' | 'MANAGER';
}

export interface UpdateUserPayload {
  firstName?: string;
  lastName?: string;
  username?: string;
  email?: string;
  mobile?: string;
  profilePic?: string;
  role?: 'USER' | 'ADMIN' | 'MANAGER';
  password?: string;
}

export async function listUsers(params?: {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
  status?: string;
}): Promise<UsersResponse> {
  const searchParams = new URLSearchParams();
  if (params?.page) searchParams.set('page', String(params.page));
  if (params?.limit) searchParams.set('limit', String(params.limit));
  if (params?.search) searchParams.set('search', params.search);
  if (params?.role) searchParams.set('role', params.role);
  if (params?.status) searchParams.set('status', params.status);
  const res = await authFetch(`${USERS_BASE}?${searchParams.toString()}`);
  return res.json();
}

export async function getUser(id: string): Promise<UserDetailResponse> {
  const res = await authFetch(`${USERS_BASE}/${id}`);
  return res.json();
}

export async function createUser(payload: CreateUserPayload): Promise<UserActionResponse> {
  const res = await authFetch(USERS_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function updateUser(id: string, payload: UpdateUserPayload): Promise<UserActionResponse> {
  const res = await authFetch(`${USERS_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function deleteUser(id: string): Promise<{ success: boolean; message: string }> {
  const res = await authFetch(`${USERS_BASE}/${id}`, {
    method: 'DELETE'
  });
  return res.json();
}

