import React, { useState } from 'react';
import { CalendarRange, RefreshCw } from 'lucide-react';
import { ContentCard } from '../ui';
import { CHART_COLORS, formatCount, capitalize } from './shared';
import type { BreakdownItem, RangeSelection } from './types';

/* ---------- Global date-range filter (presets + custom) ---------- */

const PRESETS: { value: Exclude<RangeSelection['preset'], 'custom'>; label: string }[] = [
  { value: '7', label: '7D' },
  { value: '30', label: '30D' },
  { value: '90', label: '3M' },
  { value: '180', label: '6M' },
  { value: '365', label: '12M' },
];

export const DateRangeFilter: React.FC<{
  value: RangeSelection;
  onChange: (range: RangeSelection) => void;
  onRefresh: () => void;
  refreshing?: boolean;
}> = ({ value, onChange, onRefresh, refreshing }) => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const applyCustom = () => {
    if (from && to) onChange({ preset: 'custom', from, to });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex flex-wrap items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 p-1 dark:border-gray-700 dark:bg-gray-800" role="group" aria-label="Date range">
        {PRESETS.map((p) => {
          const active = value.preset === p.value;
          return (
            <button
              key={p.value}
              type="button"
              onClick={() => onChange({ preset: p.value })}
              aria-pressed={active}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-white text-primary-700 shadow-sm dark:bg-gray-900 dark:text-primary-300'
                  : 'text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-100'
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-end gap-2">
        <label className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
          <CalendarRange className="h-4 w-4" />
          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            aria-label="From date"
            className="rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          />
        </label>
        <span className="pb-2 text-gray-400">–</span>
        <label>
          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            aria-label="To date"
            className="rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          />
        </label>
        <button
          type="button"
          onClick={applyCustom}
          disabled={!from || !to}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
            value.preset === 'custom'
              ? 'bg-primary-600 text-white'
              : 'border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800'
          }`}
        >
          Custom
        </button>
      </div>

      <button
        type="button"
        onClick={onRefresh}
        disabled={refreshing}
        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
      >
        <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
        Refresh
      </button>
    </div>
  );
};

/* ---------- Horizontal breakdown bars (sources, categories) ---------- */

export const BreakdownCard: React.FC<{
  title: string;
  subtitle?: string;
  items: BreakdownItem[];
  color?: string;
  loading?: boolean;
  error?: boolean;
  emptyMessage?: string;
}> = ({ title, subtitle, items, color = CHART_COLORS.primary, loading, error, emptyMessage = 'No data yet.' }) => {
  const total = items.reduce((a, i) => a + i.value, 0);
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <ContentCard className="flex flex-col p-5">
      <h3 className="text-base font-semibold text-gray-900 dark:text-white">{title}</h3>
      {subtitle && <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{subtitle}</p>}
      <div className="mt-4 flex-1">
        {loading ? (
          <div className="space-y-3">
            {[0, 1, 2, 3].map((i) => <div key={i} className="h-6 animate-pulse rounded bg-gray-100 dark:bg-gray-800" />)}
          </div>
        ) : error ? (
          <p className="py-8 text-center text-sm text-red-500 dark:text-red-400">Couldn’t load this data.</p>
        ) : total === 0 ? (
          <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">{emptyMessage}</p>
        ) : (
          <ul className="space-y-3">
            {items.map((item) => {
              const pct = total > 0 ? Math.round((item.value / total) * 1000) / 10 : 0;
              return (
                <li key={item.name}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="min-w-0 truncate text-gray-600 dark:text-gray-300">{capitalize(item.name)}</span>
                    <span className="shrink-0 text-gray-900 dark:text-white">
                      <span className="font-semibold">{formatCount(item.value)}</span>
                      <span className="ml-2 text-xs text-gray-400 dark:text-gray-500">{pct}%</span>
                    </span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.max((item.value / max) * 100, item.value > 0 ? 3 : 0)}%`, backgroundColor: color }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </ContentCard>
  );
};
