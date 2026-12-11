import React from 'react';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { ContentCard } from '../ui';
import type { PeriodMetric } from './types';

export const CHART_COLORS = {
  primary: '#6d4d94',
  brand: '#5727B2',
  secondary: '#39269B',
  teal: '#2f9e8f',
  amber: '#e8a13a',
  gray: '#94a3b8',
  axis: '#9ca3af',
} as const;

export const CAREER_STATUS_COLORS: Record<string, string> = {
  pending: '#f59e0b',
  reviewed: '#3b82f6',
  shortlisted: '#10b981',
  rejected: '#f43f5e',
};

export const BLOG_STATUS_COLORS: Record<string, string> = {
  published: '#6d4d94',
  draft: '#f59e0b',
  archived: '#94a3b8',
};

export function formatCount(value: number | undefined | null): string {
  if (value === null || value === undefined) return '—';
  return new Intl.NumberFormat('en-US').format(value);
}

export function capitalize(value: string): string {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
}

/* ---------- Chart card shell: title, skeleton, error, empty ---------- */

export const ChartCard: React.FC<{
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  loading?: boolean;
  error?: boolean;
  isEmpty?: boolean;
  emptyMessage?: string;
  children?: React.ReactNode;
}> = ({ title, subtitle, action, loading, error, isEmpty, emptyMessage = 'No data in this period yet.', children }) => (
  <ContentCard className="flex flex-col p-5">
    <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0">
        <h3 className="truncate text-base font-semibold text-gray-900 dark:text-white">{title}</h3>
        {subtitle && <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{subtitle}</p>}
      </div>
      {action}
    </div>
    {loading ? (
      <div className="h-[280px] w-full animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" aria-label="Loading chart" />
    ) : error ? (
      <div className="flex h-[280px] flex-col items-center justify-center text-center">
        <p className="text-sm font-medium text-red-500 dark:text-red-400">Couldn’t load this chart</p>
        <p className="mt-1 max-w-xs text-xs text-gray-500 dark:text-gray-400">The analytics request failed. Use Refresh to retry.</p>
      </div>
    ) : isEmpty ? (
      <div className="flex h-[280px] flex-col items-center justify-center text-center">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{emptyMessage}</p>
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">Try a wider date range.</p>
      </div>
    ) : (
      children
    )}
  </ContentCard>
);

/* ---------- Shared tooltip (Tailwind-rendered, dark-mode aware) ---------- */

interface TooltipEntry {
  name?: string;
  value?: number | string;
  color?: string;
  payload?: Record<string, unknown>;
}

export const ChartTooltip: React.FC<{ active?: boolean; payload?: TooltipEntry[]; label?: string | number }> = ({ active, payload, label }) => {
  if (!active || !payload || payload.length === 0) return null;
  const entries = payload.filter((e) => typeof e.value === 'number' && Number(e.value) > 0);
  const shown = entries.length > 0 ? entries : payload;
  return (
    <div className="min-w-[140px] rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-lg dark:border-gray-700 dark:bg-gray-900">
      {label !== undefined && label !== '' && (
        <p className="mb-1 text-xs font-semibold text-gray-900 dark:text-white">{label}</p>
      )}
      <div className="space-y-1">
        {shown.map((e, i) => (
          <div key={`${e.name}-${i}`} className="flex items-center justify-between gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: e.color || CHART_COLORS.primary }} />
              {e.name}
            </span>
            <span className="font-semibold text-gray-900 dark:text-white">{formatCount(Number(e.value))}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------- Legend toggle chips ---------- */

export const LegendChips: React.FC<{
  items: { key: string; label: string; color: string }[];
  hidden: Set<string>;
  onToggle: (key: string) => void;
}> = ({ items, hidden, onToggle }) => (
  <div className="flex flex-wrap gap-1.5" role="group" aria-label="Toggle series">
    {items.map((item) => {
      const off = hidden.has(item.key);
      return (
        <button
          key={item.key}
          type="button"
          onClick={() => onToggle(item.key)}
          aria-pressed={!off}
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
            off
              ? 'border-gray-200 text-gray-400 line-through dark:border-gray-700 dark:text-gray-500'
              : 'border-gray-200 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800'
          }`}
        >
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: off ? CHART_COLORS.gray : item.color }} />
          {item.label}
        </button>
      );
    })}
  </div>
);

/* ---------- Trend chip: period vs previous period ---------- */

export const TrendChip: React.FC<{ metric?: PeriodMetric }> = ({ metric }) => {
  if (!metric) return null;
  const { changePct } = metric;
  if (changePct === null) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
        <Minus className="h-3 w-3" /> New in period
      </span>
    );
  }
  if (changePct === 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-600 dark:bg-gray-800 dark:text-gray-300">
        <Minus className="h-3 w-3" /> 0% vs prev. period
      </span>
    );
  }
  const positive = changePct > 0;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
        positive
          ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300'
          : 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300'
      }`}
    >
      {positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
      {positive ? '+' : ''}
      {Math.abs(changePct) >= 100 ? Math.round(changePct) : changePct}%
      <span className="font-normal opacity-80">vs prev. period</span>
    </span>
  );
};

/* ---------- Sparkline (lightweight SVG, no chart instance per card) ---------- */

export const Sparkline: React.FC<{ values: number[]; color?: string }> = ({ values, color = CHART_COLORS.primary }) => {
  const data = values && values.length > 1 ? values : [0, 0];
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  const W = 120;
  const H = 36;
  const PAD = 2;
  const points = data.map((v, i) => {
    const x = PAD + (i * (W - PAD * 2)) / (data.length - 1);
    const y = H - PAD - ((v - min) / span) * (H - PAD * 2);
    return [x, y] as const;
  });
  const line = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const area = `${line} L${points[points.length - 1][0].toFixed(1)},${H} L${points[0][0].toFixed(1)},${H} Z`;
  const last = points[points.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-9 w-full" preserveAspectRatio="none" aria-hidden="true">
      <path d={area} fill={color} opacity={0.12} />
      <path d={line} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <circle cx={last[0]} cy={last[1]} r={2.5} fill={color} vectorEffect="non-scaling-stroke" />
    </svg>
  );
};
