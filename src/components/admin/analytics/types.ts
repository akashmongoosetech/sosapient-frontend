export interface PeriodMetric {
  current: number;
  previous: number;
  /** null when previous period is empty and current is not (no meaningful % change). */
  changePct: number | null;
}

export interface AnalyticsSeriesPoint {
  key: string;
  label: string;
  applications: number;
  applicationsPrevious: number;
  pending: number;
  reviewed: number;
  shortlisted: number;
  rejected: number;
  contacts: number;
  contactsPrevious: number;
  blogs: number;
  trainings: number;
  subscribers: number;
  jobs: number;
  users: number;
  caseStudies: number;
  contentTotal: number;
}

export interface BreakdownItem {
  name: string;
  value: number;
}

export interface TopBlog {
  _id: string;
  title: string;
  slug: string;
  views: number;
  likes: number;
  status: string;
  category: string;
  publishedAt?: string | null;
  createdAt?: string;
}

export interface DashboardAnalytics {
  range: {
    preset: string;
    days: number;
    granularity: 'day' | 'week' | 'month';
    from: string;
    to: string;
    previousFrom: string;
    previousTo: string;
  };
  totals: {
    applications: number;
    contacts: number;
    users: number;
    subscribers: number;
    blogs: { total: number; published: number; draft: number; archived: number };
    trainings: { total: number; published: number };
    jobs: { open: number; closed: number; total: number };
    caseStudies: { total: number; published: number };
    blogViews: number;
    blogLikes: number;
    blogCategories: string[];
    trainingCategories: string[];
  };
  period: {
    applications: PeriodMetric;
    contacts: PeriodMetric;
    users: PeriodMetric;
    blogs: PeriodMetric;
    trainings: PeriodMetric;
    subscribers: PeriodMetric;
    jobs: PeriodMetric;
    caseStudies: PeriodMetric;
  };
  series: AnalyticsSeriesPoint[];
  breakdowns: {
    careerByStatus: BreakdownItem[];
    blogByStatus: BreakdownItem[];
    contactByStatus: BreakdownItem[];
    contactBySource: BreakdownItem[];
    blogByCategory: BreakdownItem[];
    trainingByStatus: BreakdownItem[];
  };
  topBlogs: TopBlog[];
}

export type RangeSelection =
  | { preset: '7' | '30' | '90' | '180' | '365' }
  | { preset: 'custom'; from: string; to: string };

export function rangeQueryString(range: RangeSelection): string {
  if (range.preset === 'custom') return `from=${encodeURIComponent(range.from)}&to=${encodeURIComponent(range.to)}`;
  return `range=${range.preset}`;
}
