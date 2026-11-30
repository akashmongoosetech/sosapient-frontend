import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Contact, Briefcase, Users, FileText, ClipboardList, Plus, ArrowRight, Eye, BookOpen } from 'lucide-react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../contexts/AuthContext';
import { authFetch } from '../../utils/api';
import { ContentCard, StatCard, EmptyState, ErrorState } from '../../components/admin/ui';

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

interface BlogStats {
  totalBlogs: number;
  totalViews: number;
  categoryStats: { _id: string; count: number }[];
}

const RECENT_LIMIT = 5;

// Query keys
const CONTACTS_KEY = ['dashboard', 'contacts'];
const CAREERS_KEY = ['dashboard', 'careers'];
const SUBS_KEY = ['dashboard', 'subscribers'];
const TRAININGS_KEY = ['dashboard', 'trainings'];
const BLOG_STATS_KEY = ['dashboard', 'blogStats'];
const JOBS_KEY = ['dashboard', 'jobs'];
const RECENT_BLOGS_KEY = ['dashboard', 'recentBlogs'];

async function fetchJson(path: string): Promise<any> {
  const response = await authFetch(`${import.meta.env.VITE_BASE_URL}${path}`);
  if (response.status === 401) {
    window.location.href = '/login';
    return null;
  }
  if (!response.ok) throw new Error(`Failed to fetch ${path}`);
  return response.json();
}

async function fetchRecent(path: string): Promise<RecentItem[]> {
  const data = await fetchJson(path);
  if (!data) return [];
  const arr = Array.isArray(data) ? data : (data.data || []);
  return arr.slice(0, RECENT_LIMIT);
}

async function fetchCount(path: string): Promise<{ total: number; items: RecentItem[] }> {
  const data = await fetchJson(path);
  if (!data) return { total: 0, items: [] };
  const arr = Array.isArray(data) ? data : (data.data || []);
  const total = data?.pagination?.total ?? arr.length;
  return { total, items: arr.slice(0, RECENT_LIMIT) };
}

async function fetchBlogStats(): Promise<BlogStats | null> {
  const data = await fetchJson('/api/blogs/stats');
  if (!data) return null;
  return data.data || null;
}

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
  const queryClient = useQueryClient();
  const isManager = user?.role === 'MANAGER';

  // Individual queries per data source — each loads independently,
  // so a slow API doesn't block the whole dashboard.
  const contactsQuery = useQuery({
    queryKey: CONTACTS_KEY,
    queryFn: () => fetchCount('/api/contact?limit=5'),
    enabled: !isManager,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  const careersQuery = useQuery({
    queryKey: CAREERS_KEY,
    queryFn: () => fetchCount('/api/career?limit=5'),
    enabled: !isManager,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  const subsQuery = useQuery({
    queryKey: SUBS_KEY,
    queryFn: () => fetchCount('/api/subscribers?limit=5'),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  const trainingsQuery = useQuery({
    queryKey: TRAININGS_KEY,
    queryFn: () => fetchCount('/api/trainings?limit=5'),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  const blogStatsQuery = useQuery({
    queryKey: BLOG_STATS_KEY,
    queryFn: fetchBlogStats,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  const jobsQuery = useQuery({
    queryKey: JOBS_KEY,
    queryFn: () => fetchJson('/api/jobs?limit=100').then((d) => d?.data || []),
    enabled: !isManager,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  const recentBlogsQuery = useQuery({
    queryKey: RECENT_BLOGS_KEY,
    queryFn: () => fetchRecent('/api/blogs/admin?limit=5'),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  // Extract data with safe defaults
  const contacts = contactsQuery.data || { total: 0, items: [] };
  const careers = careersQuery.data || { total: 0, items: [] };
  const subs = subsQuery.data || { total: 0, items: [] };
  const trainings = trainingsQuery.data || { total: 0, items: [] };
  const blogStats = blogStatsQuery.data || null;
  const jobs = jobsQuery.data || [];
  const recentBlogs = recentBlogsQuery.data || [];

  const openJobs = jobs.filter((j: any) => j.status === 'open').length;
  const closedJobs = jobs.filter((j: any) => j.status === 'closed').length;
  const published = blogStats?.totalBlogs ?? 0;

  const recentContacts = contacts.items as RecentItem[];
  const recentCareers = careers.items as RecentItem[];
  const recentSubs = subs.items as RecentItem[];
  const recentTrainings = trainings.items as RecentItem[];

  // Determine if any critical widget has failed
  const anyFailed = contactsQuery.isError || careersQuery.isError || subsQuery.isError || trainingsQuery.isError || blogStatsQuery.isError;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {!isManager && (
          <>
            <StatCardWithLoading
              label="Contacts"
              value={contacts.total}
              sub={contacts.total === 1 ? '1 record total' : `${contacts.total} records total`}
              icon={<Contact className="h-5 w-5" />}
              isLoading={contactsQuery.isLoading}
              error={contactsQuery.isError}
            />
            <StatCardWithLoading
              label="Career Applications"
              value={careers.total}
              sub={careers.total === 1 ? '1 record total' : `${careers.total} records total`}
              icon={<Briefcase className="h-5 w-5" />}
              isLoading={careersQuery.isLoading}
              error={careersQuery.isError}
            />
          </>
        )}
        <StatCardWithLoading
          label="Subscribers"
          value={subs.total}
          sub={subs.total === 1 ? '1 record total' : `${subs.total} records total`}
          icon={<Users className="h-5 w-5" />}
          isLoading={subsQuery.isLoading}
          error={subsQuery.isError}
        />
        <StatCardWithLoading
          label="Published Blogs"
          value={published}
          sub={`${blogStats?.totalViews ?? 0} total views`}
          icon={<FileText className="h-5 w-5" />}
          isLoading={blogStatsQuery.isLoading}
          error={blogStatsQuery.isError}
        />
        <StatCardWithLoading
          label="Trainings"
          value={trainings.total}
          sub={trainings.total === 1 ? '1 record total' : `${trainings.total} records total`}
          icon={<BookOpen className="h-5 w-5" />}
          isLoading={trainingsQuery.isLoading}
          error={trainingsQuery.isError}
        />
        {!isManager && (
          <StatCardWithLoading
            label="Open Jobs"
            value={openJobs}
            sub={`${closedJobs} closed`}
            icon={<ClipboardList className="h-5 w-5" />}
            isLoading={jobsQuery.isLoading}
            error={jobsQuery.isError}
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
          {(blogStats?.categoryStats?.length ?? 0) > 0 && (
            <div className="mt-5 border-t border-gray-200 pt-4 dark:border-gray-700">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Posts by category</h3>
              <ul className="mt-2 space-y-1.5">
                {blogStats.categoryStats.map((c) => (
                  <li key={c._id} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">{c._id}</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{c.count}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </ContentCard>

        {!isManager && (
          <ContentCard className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recent contacts</h2>
              <Link to="/admin/contact-table" className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:underline">
                <Eye className="h-4 w-4" /> All
              </Link>
            </div>
            {contactsQuery.isLoading ? (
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
              {subsQuery.isLoading ? (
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
              {careersQuery.isLoading ? (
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
              {subsQuery.isLoading ? (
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
            {trainingsQuery.isLoading ? (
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

      {anyFailed && (
        <EmptyState
          title="Some sections failed to load"
          body="One or more data sources could not be reached. The numbers above show what loaded successfully."
          action={
            <button
              onClick={() => queryClient.invalidateQueries()}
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
