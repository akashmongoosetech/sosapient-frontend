import React, { Suspense, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';

// Lightweight in-place fallback for lazy-loaded admin sections.
// Rendered INSIDE a Suspense boundary around <Outlet /> so the sidebar and
// header stay mounted while a section's chunk loads — replacing the old
// app-wide full-screen "Loading…" that looked like a page reload.
const SectionSkeleton: React.FC = () => (
  <div className="animate-pulse space-y-6" aria-hidden="true">
    <div className="h-8 w-56 rounded-lg bg-gray-200 dark:bg-gray-800" />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-28 rounded-xl bg-gray-200 dark:bg-gray-800" />
      ))}
    </div>
    <div className="h-64 rounded-xl bg-gray-200 dark:bg-gray-800" />
  </div>
);

const titles: Record<string, string> = {
  '/admin': 'Dashboard',
  '/admin/dashboard': 'Dashboard',
  '/admin/contact-table': 'Contacts',
  '/admin/career-table': 'Careers',
  '/admin/subscriber-table': 'Subscribers',
  '/admin/blog-admin': 'Blog Management',
  '/admin/job-admin': 'Job Management',
  '/admin/case-studies': 'Case Studies',
  '/admin/case-studies/new': 'New Case Study',
  '/admin/certificates': 'Certificate Generation',
  '/admin/certificates/new': 'Generate Certificate',
  '/admin/leads': 'Leads',
  '/admin/deals': 'Deals',
  '/admin/leads/new': 'Add Lead',
  '/admin/leads/import': 'Import Leads',
  '/admin/candidates': 'Candidates Management',
  '/admin/users': 'User Management',
  '/admin/profile': 'Profile'
};

const AdminLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem('sosapient_sidebar_collapsed') === '1';
    } catch {
      return false;
    }
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const toggleCollapse = () => {
    setCollapsed((c) => {
      try {
        localStorage.setItem('sosapient_sidebar_collapsed', c ? '0' : '1');
      } catch {
        // ignore
      }
      return !c;
    });
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <AdminSidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onToggleCollapse={toggleCollapse}
        onCloseMobile={() => setMobileOpen(false)}
        onLogout={handleLogout}
      />
      <div className={`transition-all duration-200 ${collapsed ? 'lg:pl-[72px]' : 'lg:pl-64'}`}>
        <AdminHeader onOpenMobile={() => setMobileOpen(true)} title={titles[pathname] || (pathname.startsWith('/admin/case-studies') ? 'Case Studies' : pathname.startsWith('/admin/certificates') ? 'Certificate Generation' : pathname.startsWith('/admin/leads') ? 'Leads' : 'Admin')} />
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
          {/* Local Suspense: lazy section chunks suspend HERE, so the shell
              (sidebar/header) stays mounted and only the content area shows
              a skeleton instead of the app-wide full-screen loader. */}
          <Suspense fallback={<SectionSkeleton />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
