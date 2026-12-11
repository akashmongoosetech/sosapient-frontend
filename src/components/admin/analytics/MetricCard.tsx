import React from 'react';
import { motion } from 'framer-motion';
import { ContentCard } from '../ui';
import { Sparkline, TrendChip, formatCount } from './shared';
import type { PeriodMetric } from './types';

export const MetricCard: React.FC<{
  label: string;
  /** Lifetime total (all-time), kept distinct from the period metric below. */
  value: number;
  icon: React.ReactNode;
  color: string;
  period?: PeriodMetric;
  sparkline?: number[];
  loading?: boolean;
  error?: boolean;
}> = ({ label, value, icon, color, period, sparkline, loading, error }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.25 }}
    whileHover={{ y: -2 }}
  >
    <ContentCard className="h-full p-5 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
          {loading ? (
            <div className="mt-2 h-8 w-20 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          ) : error ? (
            <p className="mt-1 text-3xl font-bold text-red-500 dark:text-red-400">—</p>
          ) : (
            <p className="mt-1 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">{formatCount(value)}</p>
          )}
          <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">All-time total</p>
        </div>
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${color}1f`, color }}
        >
          {icon}
        </div>
      </div>

      {!loading && !error && (
        <div className="mt-3">
          {sparkline && sparkline.length > 1 && (
            <div className="mb-3">
              <Sparkline values={sparkline} color={color} />
            </div>
          )}
          {period ? (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <TrendChip metric={period} />
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {formatCount(period.current)} in period
              </span>
            </div>
          ) : (
            <span className="text-xs text-gray-400 dark:text-gray-500">Lifetime database total</span>
          )}
        </div>
      )}
    </ContentCard>
  </motion.div>
);
