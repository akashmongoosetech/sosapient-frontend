import React from 'react';
import { Link } from 'react-router-dom';
import { Contact, Briefcase, Users, FileText, ClipboardList, Plus, ArrowRight, Eye, BookOpen } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../contexts/AuthContext';
import { authFetch } from '../../utils/api';
import { ContentCard, EmptyState } from '../../components/admin/ui';

interface RecentItem {
  _id: string;
  name?: string;
  email?: string;
  title?: string;
  subject?: string;
  status?: string;
  position?: string;
  subscribedAt?: string;
  createdAt?: string;
}

interface DashboardSummary {
  stats: {
    contacts: number;
    careers: number;
    subscribers: number;
    trainings: number;
    blogs: number;
    openJobs: number;
    closedJobs: number;
  };
  recentContacts: RecentItem[];
  recentCareers: RecentItem[];
  recentSubscribers: RecentItem[];
  recentTrainings: RecentItem[];
  recentBlogs: RecentItem[];
}

// Older sessions may have persisted the user with `_id` instead of `id`.
// Resolve either shape so the dashboard query is never silently disabled
// (a disabled query renders zeros with no loading state and no error).
type PossiblyLegacyUser = { id?: string; _id?: string };

const StatCardWithLoading: React.FC<{
  label: string;
  value: string | number | null;
  sub: string | null;
  icon: React.ReactNode;
  isLoading: boolean;
  error: boolean;
}> = ({ label, value, sub, icon, isLoading, error }) => {
  return (
    <ContentCard className="p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
          {isLoading ? (
            <div className="mt-2 h-8 w-20 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          ) : error ? (
            <p className="mt-1 text-3xl font-bold text-red-500 dark:text-red-400">—</p>
          ) : (
            <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
          )}
          {sub && !isLoading && !error && <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{sub}</p>}
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-50 text-primary-600 dark:bg-primary-800/30 dark:text-primary-400">
          {icon}
        </div>
      </div>
    </ContentCard>
  );
};

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const isManager = user?.role === 'MANAGER';
  const storedUser = user as unknown as PossiblyLegacyUser | null;
  const userId = storedUser?.id || storedUser?._id || 'anonymous';

  // Single dashboard summary endpoint replaces 7 separate API calls.
  // Query key includes userId and role (S2: no data leakage between users/roles).
  const DASHBOARD_KEY = ['dashboard', 'summary', userId, user?.role];

  const { data: summary, isLoading: dashboardLoading, error: dashboardError, refetch: refetchDashboard } = useQuery<DashboardSummary>({
    queryKey: DASHBOARD_KEY,
    queryFn: async () => {
      const response = await authFetch(`${import.meta.env.VITE_BASE_URL}/api/admin/dashboard/summary`);
      let payload: { success?: boolean; message?: string; data?: DashboardSummary; value?: unknown } | null = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }
      // Defensive unwrap: an older server bug cached payloads as { value, ex }.
      // Unwrap up to two levels so a stale cache entry cannot blank the page.
      for (let i = 0; i < 2 && payload && !payload.success && typeof payload.value === 'string'; i++) {
        try {
          payload = JSON.parse(payload.value);
        } catch {
          break;
        }
      }
      if (!response.ok || !payload?.success) {
        throw new Error(payload?.message || `Failed to load dashboard summary (${response.status})`);
      }
      return payload.data as DashboardSummary;
    },
    staleTime: 45 * 1000,
    gcTime: 90 * 1000,
    enabled: Boolean(userId !== 'anonymous' && user?.role),
  });

  const stats = summary?.stats || {
    contacts: 0, careers: 0, subscribers: 0, trainings: 0, blogs: 0, openJobs: 0, closedJobs: 0
  };
  const recentContacts = summary?.recentContacts || [];
  const recentCareers = summary?.recentCareers || [];
  const recentSubs = summary?.recentSubscribers || [];
  const recentTrainings = summary?.recentTrainings || [];
  const recentBlogs = summary?.recentBlogs || [];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {!isManager && (
          <>
            <StatCardWithLoading
              label="Contacts"
              value={stats.contacts}
              sub={stats.contacts === 1 ? '1 record total' : `${stats.contacts} records total`}
              icon={<Contact className="h-5 w-5" />}
              isLoading={dashboardLoading}
              error={!!dashboardError}
            />
            <StatCardWithLoading
              label="Career Applications"
              value={stats.careers}
              sub={stats.careers === 1 ? '1 record total' : `${stats.careers} records total`}
              icon={<Briefcase className="h-5 w-5" />}
              isLoading={dashboardLoading}
              error={!!dashboardError}
            />
          </>
        )}
        <StatCardWithLoading
          label="Subscribers"
          value={stats.subscribers}
          sub={stats.subscribers === 1 ? '1 record total' : `${stats.subscribers} records total`}
          icon={<Users className="h-5 w-5" />}
          isLoading={dashboardLoading}
          error={!!dashboardError}
        />
        <StatCardWithLoading
          label="Published Blogs"
          value={stats.blogs}
          sub={stats.blogs === 1 ? '1 post total' : `${stats.blogs} posts total`}
          icon={<FileText className="h-5 w-5" />}
          isLoading={dashboardLoading}
          error={!!dashboardError}
        />
        <StatCardWithLoading
          label="Trainings"
          value={stats.trainings}
          sub={stats.trainings === 1 ? '1 record total' : `${stats.trainings} records total`}
          icon={<BookOpen className="h-5 w-5" />}
          isLoading={dashboardLoading}
          error={!!dashboardError}
        />
        {!isManager && (
          <StatCardWithLoading
            label="Open Jobs"
            value={stats.openJobs}
            sub={`${stats.closedJobs} closed`}
            icon={<ClipboardList className="h-5 w-5" />}
            isLoading={dashboardLoading}
            error={!!dashboardError}
          />
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <ContentCard className="p-5">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">Quick actions</h2>
          <div className="mt-4 grid grid-cols-1 gap-2">
            <Link to="/admin/blog-admin?new=1" className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700">
              <Plus className="h-4 w-4" /> New blog post
            </Link>
            {!isManager && (
              <>
                <Link to="/admin/job-admin" className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800">
                  <Plus className="h-4 w-4" /> New job
                </Link>
                <Link to="/admin/contact-table" className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800">
                  View contacts <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/admin/career-table" className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800">
                  View applications <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            )}
            <Link to="/admin/subscriber-table" className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800">
              View subscribers <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/admin/trainings" className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800">
              View trainings <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </ContentCard>

        {!isManager && (
          <ContentCard className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recent contacts</h2>
              <Link to="/admin/contact-table" className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:underline">
                <Eye className="h-4 w-4" /> All
              </Link>
            </div>
            {dashboardLoading ? (
              <div className="mt-4 space-y-2">{[0, 1, 2].map((i) => <div key={i} className="h-12 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />)}</div>
            ) : recentContacts.length === 0 ? (
              <div className="py-6 text-center text-sm text-gray-500">No contact submissions yet.</div>
            ) : (
              <ul className="mt-3 divide-y divide-gray-100 dark:divide-gray-800">
                {recentContacts.map((c) => (
                  <li key={c._id} className="py-2.5">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{c.name}</p>
                    <p className="truncate text-xs text-gray-500 dark:text-gray-400">{c.subject} · {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : ''}</p>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recent subscribers</h2>
                <Link to="/admin/subscriber-table" className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:underline">
                  <Eye className="h-4 w-4" /> All
                </Link>
              </div>
              {dashboardLoading ? (
                <div className="mt-4 space-y-2">{[0, 1].map((i) => <div key={i} className="h-10 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />)}</div>
              ) : recentSubs.length === 0 ? (
                <p className="py-4 text-center text-sm text-gray-500">No subscribers yet.</p>
              ) : (
                <ul className="mt-2 divide-y divide-gray-100 dark:divide-gray-800">
                  {recentSubs.map((s) => (
                    <li key={s._id} className="py-2 text-sm text-gray-700 dark:text-gray-300">
                      {s.email}
                      <span className="block text-xs text-gray-400">{s.subscribedAt ? new Date(s.subscribedAt).toLocaleDateString() : ''}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </ContentCard>
        )}

        <ContentCard className="p-5">
          {!isManager && (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recent applications</h2>
                <Link to="/admin/career-table" className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:underline">
                  <Eye className="h-4 w-4" /> All
                </Link>
              </div>
              {dashboardLoading ? (
              <div className="mt-4 space-y-2">{[0, 1, 2].map((i) => <div key={i} className="h-12 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />)}</div>
              ) : recentCareers.length === 0 ? (
                <div className="py-6 text-center text-sm text-gray-500">No applications yet.</div>
              ) : (
                <ul className="mt-3 divide-y divide-gray-100 dark:divide-gray-800">
                  {recentCareers.map((a) => (
                    <li key={a._id} className="py-2.5">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{a.name}</p>
                      <p className="truncate text-xs text-gray-500 dark:text-gray-400">{a.position} · {a.createdAt ? new Date(a.createdAt).toLocaleDateString() : ''}</p>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recent posts</h2>
                  <Link to="/admin/blog-admin" className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:underline">
                    <Eye className="h-4 w-4" /> All
                  </Link>
                </div>
                {recentBlogs.length === 0 ? (
                  <p className="py-4 text-center text-sm text-gray-500">No posts yet.</p>
                ) : (
                  <ul className="mt-2 divide-y divide-gray-100 dark:divide-gray-800">
                    {recentBlogs.map((b, i) => (
                      <li key={b._id || i} className="py-2 text-sm text-gray-700 dark:text-gray-300">
                        <span className="font-medium">{b.title}</span>
                        <span className="ml-2 text-xs text-gray-400">· {b.status}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </>
          )}
          {isManager && (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recent subscribers</h2>
                <Link to="/admin/subscriber-table" className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:underline">
                  <Eye className="h-4 w-4" /> All
                </Link>
              </div>
              {dashboardLoading ? (
                <div className="mt-4 space-y-2">{[0, 1].map((i) => <div key={i} className="h-10 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />)}</div>
              ) : recentSubs.length === 0 ? (
                <p className="py-4 text-center text-sm text-gray-500">No subscribers yet.</p>
              ) : (
                <ul className="mt-2 divide-y divide-gray-100 dark:divide-gray-800">
                  {recentSubs.map((s) => (
                    <li key={s._id} className="py-2 text-sm text-gray-700 dark:text-gray-300">
                      {s.email}
                      <span className="block text-xs text-gray-400">{s.subscribedAt ? new Date(s.subscribedAt).toLocaleDateString() : ''}</span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recent posts</h2>
                  <Link to="/admin/blog-admin" className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:underline">
                    <Eye className="h-4 w-4" /> All
                  </Link>
                </div>
                {recentBlogs.length === 0 ? (
                  <p className="py-4 text-center text-sm text-gray-500">No posts yet.</p>
                ) : (
                  <ul className="mt-2 divide-y divide-gray-100 dark:divide-gray-800">
                    {recentBlogs.map((b, i) => (
                      <li key={b._id || i} className="py-2 text-sm text-gray-700 dark:text-gray-300">
                        <span className="font-medium">{b.title}</span>
                        <span className="ml-2 text-xs text-gray-400">· {b.status}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </>
          )}
          <div className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recent trainings</h2>
              <Link to="/admin/trainings" className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:underline">
                <Eye className="h-4 w-4" /> All
              </Link>
            </div>
            {dashboardLoading ? (
              <div className="mt-4 space-y-2">{[0, 1, 2].map((i) => <div key={i} className="h-12 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />)}</div>
            ) : recentTrainings.length === 0 ? (
              <p className="py-4 text-center text-sm text-gray-500">No trainings yet.</p>
            ) : (
              <ul className="mt-2 divide-y divide-gray-100 dark:divide-gray-800">
                {recentTrainings.map((t) => (
                  <li key={t._id} className="py-2 text-sm text-gray-700 dark:text-gray-300">
                    <span className="font-medium">{t.title}</span>
                    <span className="ml-2 text-xs text-gray-400">· {t.status}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </ContentCard>

        {isManager && (
          <ContentCard className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">Quick actions</h2>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2">
              <Link to="/admin/subscriber-table" className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800">
                View subscribers <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/admin/blog-admin" className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800">
                View posts <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/admin/trainings" className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800">
                View trainings <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ContentCard>
        )}
      </div>

      {!!dashboardError && (
        <EmptyState
          title="Some sections failed to load"
          body="One or more data sources could not be reached. The numbers above show what loaded successfully."
          action={
            <button
              onClick={() => refetchDashboard()}
              className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700 min-h-[40px]"
            >
              Retry all
            </button>
          }
        />
      )}
    </div>
  );
};

export default AdminDashboard;
