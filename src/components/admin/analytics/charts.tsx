import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line, AreaChart, Area,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts';
import {
  ChartCard, ChartTooltip, LegendChips, CHART_COLORS, CAREER_STATUS_COLORS,
  BLOG_STATUS_COLORS, capitalize, formatCount,
} from './shared';
import type { AnalyticsSeriesPoint, BreakdownItem } from './types';

const AXIS_TICK = { fontSize: 11, fill: CHART_COLORS.axis };
const GRID_OPACITY = 0.25;

function useHidden() {
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const toggle = (key: string) =>
    setHidden((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  return { hidden, toggle };
}

/* ---------- A. Applications by status — stacked bar chart ---------- */

export const ApplicationsBarChart: React.FC<{
  series: AnalyticsSeriesPoint[];
  loading?: boolean;
  error?: boolean;
  granularity?: string;
}> = ({ series, loading, error, granularity }) => {
  const { hidden, toggle } = useHidden();
  const statuses = ['pending', 'reviewed', 'shortlisted', 'rejected'] as const;
  const total = useMemo(() => series.reduce((a, s) => a + s.applications, 0), [series]);
  return (
    <ChartCard
      title="Application Trends"
      subtitle={`Applications received per ${granularity === 'month' ? 'month' : granularity === 'week' ? 'week' : 'day'}, split by status`}
      loading={loading}
      error={error}
      isEmpty={!loading && total === 0}
      emptyMessage="No applications in this period."
      action={
        <LegendChips
          items={statuses.map((s) => ({ key: s, label: capitalize(s), color: CAREER_STATUS_COLORS[s] }))}
          hidden={hidden}
          onToggle={toggle}
        />
      }
    >
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={series} margin={{ top: 4, right: 8, bottom: 0, left: 0 }} barCategoryGap="28%">
            <CartesianGrid vertical={false} stroke={CHART_COLORS.axis} strokeOpacity={GRID_OPACITY} strokeDasharray="3 3" />
            <XAxis dataKey="label" tick={AXIS_TICK} tickLine={false} axisLine={false} minTickGap={24} />
            <YAxis tick={AXIS_TICK} tickLine={false} axisLine={false} allowDecimals={false} width={34} />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: CHART_COLORS.axis, fillOpacity: 0.08 }} />
            {statuses.filter((s) => !hidden.has(s)).map((s) => (
              <Bar
                key={s}
                dataKey={s}
                name={capitalize(s)}
                stackId="applications"
                fill={CAREER_STATUS_COLORS[s]}
                radius={[3, 3, 0, 0]}
                maxBarSize={36}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
};

/* ---------- C. Contact inquiries — line chart vs previous period ---------- */

export const ContactsLineChart: React.FC<{
  series: AnalyticsSeriesPoint[];
  loading?: boolean;
  error?: boolean;
  granularity?: string;
}> = ({ series, loading, error, granularity }) => {
  const { hidden, toggle } = useHidden();
  const total = useMemo(() => series.reduce((a, s) => a + s.contacts, 0), [series]);
  return (
    <ChartCard
      title="Contact Inquiries"
      subtitle={`Inquiries per ${granularity === 'month' ? 'month' : granularity === 'week' ? 'week' : 'day'} vs previous period`}
      loading={loading}
      error={error}
      isEmpty={!loading && total === 0}
      emptyMessage="No contact inquiries in this period."
      action={
        <LegendChips
          items={[
            { key: 'current', label: 'Current period', color: CHART_COLORS.brand },
            { key: 'previous', label: 'Previous period', color: CHART_COLORS.gray },
          ]}
          hidden={hidden}
          onToggle={toggle}
        />
      }
    >
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={series} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke={CHART_COLORS.axis} strokeOpacity={GRID_OPACITY} strokeDasharray="3 3" />
            <XAxis dataKey="label" tick={AXIS_TICK} tickLine={false} axisLine={false} minTickGap={24} />
            <YAxis tick={AXIS_TICK} tickLine={false} axisLine={false} allowDecimals={false} width={34} />
            <Tooltip content={<ChartTooltip />} />
            {!hidden.has('previous') && (
              <Line
                type="monotone"
                dataKey="contactsPrevious"
                name="Previous period"
                stroke={CHART_COLORS.gray}
                strokeWidth={1.5}
                strokeDasharray="5 4"
                dot={false}
                activeDot={{ r: 3 }}
              />
            )}
            {!hidden.has('current') && (
              <Line
                type="monotone"
                dataKey="contacts"
                name="Current period"
                stroke={CHART_COLORS.brand}
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 4 }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
};

/* ---------- D. Website content growth — stacked area chart ---------- */

export const ContentAreaChart: React.FC<{
  series: AnalyticsSeriesPoint[];
  loading?: boolean;
  error?: boolean;
  granularity?: string;
}> = ({ series, loading, error, granularity }) => {
  const { hidden, toggle } = useHidden();
  const total = useMemo(() => series.reduce((a, s) => a + s.contentTotal, 0), [series]);
  const layers = [
    { key: 'blogs', label: 'Blogs', color: CHART_COLORS.primary },
    { key: 'trainings', label: 'Trainings', color: CHART_COLORS.teal },
    { key: 'caseStudies', label: 'Case studies', color: CHART_COLORS.amber },
  ] as const;
  return (
    <ChartCard
      title="Content Publishing"
      subtitle={`New blogs, trainings and case studies per ${granularity === 'month' ? 'month' : granularity === 'week' ? 'week' : 'day'}`}
      loading={loading}
      error={error}
      isEmpty={!loading && total === 0}
      emptyMessage="No content published in this period."
      action={<LegendChips items={[...layers]} hidden={hidden} onToggle={toggle} />}
    >
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={series} margin={{ top: 4, right: 8, bottom: 0, left: 0 }} stackOffset="none">
            <defs>
              {layers.map((l) => (
                <linearGradient key={l.key} id={`content-${l.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={l.color} stopOpacity={0.45} />
                  <stop offset="100%" stopColor={l.color} stopOpacity={0.06} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid vertical={false} stroke={CHART_COLORS.axis} strokeOpacity={GRID_OPACITY} strokeDasharray="3 3" />
            <XAxis dataKey="label" tick={AXIS_TICK} tickLine={false} axisLine={false} minTickGap={24} />
            <YAxis tick={AXIS_TICK} tickLine={false} axisLine={false} allowDecimals={false} width={34} />
            <Tooltip content={<ChartTooltip />} />
            {layers.filter((l) => !hidden.has(l.key)).map((l) => (
              <Area
                key={l.key}
                type="monotone"
                dataKey={l.key}
                name={l.label}
                stackId="content"
                stroke={l.color}
                strokeWidth={2}
                fill={`url(#content-${l.key})`}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
};

/* ---------- B/E. Donut charts with center total + legend ---------- */

export const StatusDonut: React.FC<{
  title: string;
  subtitle?: string;
  data: BreakdownItem[];
  colors: Record<string, string>;
  centerLabel: string;
  loading?: boolean;
  error?: boolean;
}> = ({ title, subtitle, data, colors, centerLabel, loading, error }) => {
  const total = data.reduce((a, d) => a + d.value, 0);
  const pieData = data.filter((d) => d.value > 0);
  return (
    <ChartCard
      title={title}
      subtitle={subtitle}
      loading={loading}
      error={error}
      isEmpty={!loading && total === 0}
      emptyMessage="No records yet."
    >
      <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
        <div className="relative h-[210px] w-[210px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip content={<ChartTooltip />} />
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={62}
                outerRadius={88}
                paddingAngle={2}
                cornerRadius={4}
                strokeWidth={0}
              >
                {pieData.map((d) => (
                  <Cell key={d.name} fill={colors[d.name] || CHART_COLORS.gray} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">{formatCount(total)}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{centerLabel}</span>
          </div>
        </div>
        <ul className="w-full min-w-0 flex-1 space-y-2">
          {data.map((d) => {
            const pct = total > 0 ? Math.round((d.value / total) * 1000) / 10 : 0;
            return (
              <li key={d.name} className="flex items-center justify-between gap-3 text-sm">
                <span className="flex min-w-0 items-center gap-2 text-gray-600 dark:text-gray-300">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: colors[d.name] || CHART_COLORS.gray }} />
                  <span className="truncate">{capitalize(d.name)}</span>
                </span>
                <span className="shrink-0 text-gray-900 dark:text-white">
                  <span className="font-semibold">{formatCount(d.value)}</span>
                  <span className="ml-2 text-xs text-gray-400 dark:text-gray-500">{pct}%</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </ChartCard>
  );
};

export const BlogStatusDonut: React.FC<{
  data: BreakdownItem[];
  loading?: boolean;
  error?: boolean;
}> = ({ data, loading, error }) => (
  <StatusDonut
    title="Blogs by Status"
    subtitle="All-time distribution across every blog post"
    data={data}
    colors={BLOG_STATUS_COLORS}
    centerLabel="Total blogs"
    loading={loading}
    error={error}
  />
);
