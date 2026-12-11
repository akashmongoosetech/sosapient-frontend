import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Contact, Briefcase, Users, FileText, ClipboardList, Plus, ArrowRight, Eye, BookOpen, Mail } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../contexts/AuthContext';
import { authFetch, getBaseUrl } from '../../utils/api';
import { ContentCard, EmptyState } from '../../components/admin/ui';
import { MetricCard } from '../../components/admin/analytics/MetricCard';
import {
  ApplicationsBarChart, ContactsLineChart, ContentAreaChart, BlogStatusDonut, StatusDonut,
} from '../../components/admin/analytics/charts';
import { DateRangeFilter, BreakdownCard } from '../../components/admin/analytics/controls';
import { CAREER_STATUS_COLORS, CHART_COLORS, formatCount } from '../../components/admin/analytics/shared';
import type { DashboardAnalytics, RangeSelection } from '../../components/admin/analytics/types';
import { rangeQueryString } from '../../components/admin/analytics/types';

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

// Analytics payload unwrapping mirrors the summary query below: tolerate an
// older cached { value } envelope so a stale cache cannot blank the charts.
async function fetchDashboardAnalytics(range: RangeSelection): Promise<DashboardAnalytics> {
  const response = await authFetch(`${getBaseUrl()}/api/admin/dashboard/analytics?${rangeQueryString(range)}`);
  let payload: { success?: boolean; message?: string; data?: DashboardAnalytics; value?: unknown } | null = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  for (let i = 0; i < 2 && payload && !payload.success && typeof payload.value === 'string'; i++) {
    try {
      payload = JSON.parse(payload.value);
    } catch {
      break;
    }
  }
  if (!response.ok || !payload?.success) {
    throw new Error(payload?.message || `Failed to load dashboard analytics (${response.status})`);
  }
  return payload.data as DashboardAnalytics;
}

function formatRangeLabel(analytics?: DashboardAnalytics, range?: RangeSelection): string {
  if (analytics?.range) {
    const fmt = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    return `${fmt(analytics.range.from)} – ${fmt(analytics.range.to)} · compared with ${fmt(analytics.range.previousFrom)} – ${fmt(analytics.range.previousTo)}`;
  }
  if (range?.preset === 'custom') return `${range.from} – ${range.to}`;
  return `Last ${range?.preset ?? '30'} days`;
}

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

  // Global date filter: drives every chart/period metric below. Lifetime
  // totals on the cards stay all-time so the two are never confused.
  const [range, setRange] = useState<RangeSelection>({ preset: '30' });
  const rangeKey = range.preset === 'custom' ? `custom:${range.from}:${range.to}` : range.preset;

  const {
    data: analytics,
    isLoading: analyticsLoading,
    error: analyticsError,
    refetch: refetchAnalytics,
    isFetching: analyticsFetching,
  } = useQuery<DashboardAnalytics>({
    queryKey: ['dashboard', 'analytics', userId, user?.role, rangeKey],
    queryFn: () => fetchDashboardAnalytics(range),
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

  const totals = analytics?.totals;
  const series = analytics?.series || [];
  const isAnalyticsError = !!analyticsError && !analytics;
  const firstName = user?.firstName || '';
  const todayLabel = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const spark = (key: 'applications' | 'contacts' | 'blogs' | 'users' | 'subscribers' | 'trainings' | 'jobs') =>
    series.map((s) => s[key]);

  const handleRefresh = () => {
    void refetchDashboard();
    void refetchAnalytics();
  };

  return (
    <div className="space-y-6">
      {/* Section 1: heading, current date, global date filter */}
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {firstName ? `Welcome back, ${firstName}` : 'Dashboard overview'}
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {todayLabel} · {formatRangeLabel(analytics, range)}
          </p>
          <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
            Cards show all-time totals; the trend chip and charts cover the selected period only.
          </p>
        </div>
        <DateRangeFilter
          value={range}
          onChange={setRange}
          onRefresh={handleRefresh}
          refreshing={analyticsFetching || dashboardLoading}
        />
      </div>

      {/* Section 2: statistics cards (lifetime totals + period trend + sparkline) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {!isManager && (
          <>
            <MetricCard
              label="Total Applications"
              value={totals?.applications ?? stats.careers}
              period={analytics?.period.applications}
              sparkline={spark('applications')}
              icon={<Briefcase className="h-5 w-5" />}
              color={CHART_COLORS.brand}
              loading={analyticsLoading}
              error={isAnalyticsError && !summary}
            />
            <MetricCard
              label="Contact Inquiries"
              value={totals?.contacts ?? stats.contacts}
              period={analytics?.period.contacts}
              sparkline={spark('contacts')}
              icon={<Contact className="h-5 w-5" />}
              color={CHART_COLORS.teal}
              loading={analyticsLoading}
              error={isAnalyticsError && !summary}
            />
            <MetricCard
              label="Total Users"
              value={totals?.users ?? 0}
              period={analytics?.period.users}
              sparkline={spark('users')}
              icon={<Users className="h-5 w-5" />}
              color={CHART_COLORS.secondary}
              loading={analyticsLoading}
              error={isAnalyticsError}
            />
            <MetricCard
              label="Open Jobs"
              value={totals?.jobs.open ?? stats.openJobs}
              period={analytics?.period.jobs}
              sparkline={spark('jobs')}
              icon={<ClipboardList className="h-5 w-5" />}
              color={CHART_COLORS.amber}
              loading={analyticsLoading}
              error={isAnalyticsError && !summary}
            />
          </>
        )}
        <MetricCard
          label="Published Blogs"
          value={totals?.blogs.published ?? stats.blogs}
          period={analytics?.period.blogs}
          sparkline={spark('blogs')}
          icon={<FileText className="h-5 w-5" />}
          color={CHART_COLORS.primary}
          loading={analyticsLoading}
          error={isAnalyticsError && !summary}
        />
        <MetricCard
          label="Subscribers"
          value={totals?.subscribers ?? stats.subscribers}
          period={analytics?.period.subscribers}
          sparkline={spark('subscribers')}
          icon={<Mail className="h-5 w-5" />}
          color={CHART_COLORS.teal}
          loading={analyticsLoading}
          error={isAnalyticsError && !summary}
        />
        <MetricCard
          label="Trainings"
          value={totals?.trainings.published ?? stats.trainings}
          period={analytics?.period.trainings}
          sparkline={spark('trainings')}
          icon={<BookOpen className="h-5 w-5" />}
          color={CHART_COLORS.secondary}
          loading={analyticsLoading}
          error={isAnalyticsError && !summary}
        />
        <MetricCard
          label="Blog Views"
          value={totals?.blogViews ?? 0}
          icon={<Eye className="h-5 w-5" />}
          color={CHART_COLORS.primary}
          loading={analyticsLoading}
          error={isAnalyticsError}
        />
      </div>

      {/* Section 3: primary analytics */}
      {!isManager && (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <ApplicationsBarChart series={series} loading={analyticsLoading} error={isAnalyticsError} granularity={analytics?.range.granularity} />
          <ContactsLineChart series={series} loading={analyticsLoading} error={isAnalyticsError} granularity={analytics?.range.granularity} />
        </div>
      )}

      {/* Section 4: content analytics */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <BlogStatusDonut data={analytics?.breakdowns.blogByStatus || []} loading={analyticsLoading} error={isAnalyticsError} />
        <ContentAreaChart series={series} loading={analyticsLoading} error={isAnalyticsError} granularity={analytics?.range.granularity} />
      </div>

      {/* Section 5: additional insights */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {!isManager && (
          <StatusDonut
            title="Applications by Status"
            subtitle="All-time distribution of career applications"
            data={analytics?.breakdowns.careerByStatus || []}
            colors={CAREER_STATUS_COLORS}
            centerLabel="Total applications"
            loading={analyticsLoading}
            error={isAnalyticsError}
          />
        )}
        {!isManager && (
          <BreakdownCard
            title="Contact Inquiries by Source"
            subtitle="Where inquiries originated (all-time)"
            items={analytics?.breakdowns.contactBySource || []}
            color={CHART_COLORS.teal}
            loading={analyticsLoading}
            error={isAnalyticsError}
            emptyMessage="No contact inquiries yet."
          />
        )}
        <BreakdownCard
          title="Blogs by Category"
          subtitle={`${totals?.blogCategories.length ?? 0} categories in use (all-time)`}
          items={analytics?.breakdowns.blogByCategory || []}
          color={CHART_COLORS.primary}
          loading={analyticsLoading}
          error={isAnalyticsError}
          emptyMessage="No blog posts yet."
        />
        {isManager && (
          <BreakdownCard
            title="Trainings by Status"
            subtitle="All-time training catalogue"
            items={analytics?.breakdowns.trainingByStatus || []}
            color={CHART_COLORS.secondary}
            loading={analyticsLoading}
            error={isAnalyticsError}
            emptyMessage="No trainings yet."
          />
        )}
        <ContentCard className="p-5 md:col-span-2 xl:col-span-1">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">Most Viewed Blogs</h3>
            <Link to="/admin/blog-admin" className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:underline">
              <Eye className="h-4 w-4" /> All
            </Link>
          </div>
          {analyticsLoading ? (
            <div className="mt-4 space-y-2">{[0, 1, 2].map((i) => <div key={i} className="h-10 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />)}</div>
          ) : isAnalyticsError ? (
            <p className="py-8 text-center text-sm text-red-500 dark:text-red-400">Couldn’t load blog views.</p>
          ) : !analytics?.topBlogs.length ? (
            <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">No viewed posts yet.</p>
          ) : (
            <ul className="mt-3 space-y-1">
              {analytics.topBlogs.map((b, i) => (
                <li key={b._id} className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-50 text-xs font-bold text-primary-700 dark:bg-primary-800/30 dark:text-primary-300">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-gray-900 dark:text-white">{b.title}</span>
                    <span className="block text-xs text-gray-400 dark:text-gray-500">{b.category} · {formatCount(b.likes)} likes</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-gray-900 dark:text-white">
                    <Eye className="h-4 w-4 text-gray-400" /> {formatCount(b.views)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </ContentCard>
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

      {(!!dashboardError || isAnalyticsError) && (
        <EmptyState
          title="Some sections failed to load"
          body="One or more data sources could not be reached. The numbers above show what loaded successfully."
          action={
            <button
              onClick={handleRefresh}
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
