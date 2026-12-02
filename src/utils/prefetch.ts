// Route-chunk prefetching for the admin sidebar.
//
// Admin sections are React.lazy() in App.tsx. In dev (and on a cold cache in
// prod) the first visit to a section must fetch its module over the network,
// which used to trigger the app-wide Suspense fallback. Warming the module on
// hover/pointer-enter means the chunk is already downloading (or loaded) by
// the time the user clicks, so navigation renders instantly.
//
// The dynamic imports below resolve to the SAME module records as the
// lazy(() => import(...)) calls in App.tsx — Vite/rollup dedupe them — so this
// is a pure warm-up with no double execution. Failures are swallowed: a failed
// prefetch must never break navigation (the lazy boundary still handles it).

type Loader = () => Promise<unknown>;

const loaders: Record<string, Loader> = {
  '/admin': () => import('../pages/admin/AdminDashboard'),
  '/admin/dashboard': () => import('../pages/admin/AdminDashboard'),
  '/admin/contact-table': () => import('../components/ContactTable'),
  '/admin/career-table': () => import('../components/CareerTable'),
  '/admin/subscriber-table': () => import('../components/SubscriberTable'),
  '/admin/blog-admin': () => import('../pages/BlogAdmin'),
  '/admin/job-admin': () => import('../pages/JobAdmin'),
  '/admin/case-studies': () => import('../pages/admin/CaseStudiesPage'),
  '/admin/certificates': () => import('../pages/admin/CertificatesPage'),
  '/admin/leads': () => import('../pages/admin/LeadsPage'),
  '/admin/deals': () => import('../pages/admin/DealsPage'),
  '/admin/trainings': () => import('../pages/admin/TrainingPage'),
  '/admin/candidates': () => import('../pages/admin/CandidatePage'),
  '/admin/users': () => import('../pages/admin/UserManagementPage'),
  '/admin/profile': () => import('../pages/admin/AdminProfile'),
};

const prefetched = new Set<string>();

/** Warm the chunk for a section path. Safe to call repeatedly. */
export function prefetchSection(pathname: string): void {
  const loader = loaders[pathname];
  if (!loader || prefetched.has(pathname)) return;
  prefetched.add(pathname);
  try {
    void Promise.resolve(loader()).catch(() => {
      // Allow a retry on a later hover if the first attempt failed.
      prefetched.delete(pathname);
    });
  } catch {
    prefetched.delete(pathname);
  }
}
