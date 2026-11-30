import React from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import AccessDenied from '../admin/AccessDenied';

const SECTION_NAMES: Record<string, string> = {
  dashboard: 'Dashboard',
  'contact-table': 'Contacts',
  'career-table': 'Careers',
  'subscriber-table': 'Subscribers',
  'blog-admin': 'Blog',
  'job-admin': 'Jobs',
  'case-studies': 'Case Studies',
  certificates: 'Certificates',
  leads: 'Leads',
  deals: 'Deals',
  trainings: 'Training',
  candidates: 'Candidates',
  users: 'User Management',
  profile: 'Profile'
};

const MANAGER_ALLOWED_SECTIONS = new Set([
  'dashboard',
  'subscriber-table',
  'blog-admin',
  'case-studies',
  'certificates',
  'trainings',
  'candidates',
  'profile'
]);

export const RequireAuth: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="flex min-h-screen items-center justify-center text-gray-500">Checking session…</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

export const RequireAdmin: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { isAuthenticated, loading, user } = useAuth();
  const navigate = useNavigate();
  if (loading) return <div className="flex min-h-screen items-center justify-center text-gray-500">Checking admin access…</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!user || (user.role !== 'ADMIN' && user.role !== 'MANAGER')) return <Navigate to="/" replace />;
  return children;
};

export const SectionAccess: React.FC<{ section: string; Component: React.ComponentType }> = ({ section, Component: C }) => {
  const { loading, user } = useAuth();
  const navigate = useNavigate();
  if (loading) return <div className="flex min-h-screen items-center justify-center text-gray-500">Checking access…</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'ADMIN') return <C />;
  if (user.role === 'MANAGER' && MANAGER_ALLOWED_SECTIONS.has(section)) return <C />;
  const sectionName = SECTION_NAMES[section] || section;
  return <AccessDenied sectionName={sectionName} onBack={() => navigate('/admin', { replace: true })} />;
};

// Legacy default export kept for existing imports: now enforces ADMIN role via JWT.
const ProtectedRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => (
  <RequireAdmin>{children}</RequireAdmin>
);

export default ProtectedRoute;
