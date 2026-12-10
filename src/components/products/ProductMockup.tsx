import React from 'react';
import type { ProductMockup as MockupConfig } from '../../data/products';

/**
 * Code-rendered dashboard illustration. Every product renders a different
 * variant (people / pipeline / modules / listings / calendar / courses /
 * stock / kanban) from its data config — no external images, so there are
 * no broken links and everything scales responsively.
 */

const statusTone = (status: string): string => {
  const s = status.toLowerCase();
  if (/(present|healthy|won|done|signed|shipped|in session|complete|active)/.test(s))
    return 'bg-emerald-50 text-emerald-700 ring-emerald-600/15';
  if (/(leave|low|reorder|due|overdue|late|critical|pending|awaiting|waiting|negotiation)/.test(s))
    return 'bg-amber-50 text-amber-700 ring-amber-600/15';
  return 'bg-brand-50 text-brand-700 ring-brand-600/15';
};

const Kpi: React.FC<{ label: string; value: string; delta?: string }> = ({ label, value, delta }) => (
  <div className="min-w-0 rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm md:p-3">
    <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-gray-400">{label}</p>
    <p className="mt-1 truncate text-base font-extrabold text-gray-900 md:text-lg">{value}</p>
    {delta && <p className="mt-0.5 truncate text-[10px] font-medium text-emerald-600">{delta}</p>}
  </div>
);

const Row: React.FC<{ name: string; meta: string; status: string }> = ({ name, meta, status }) => (
  <div className="flex items-center gap-2.5 rounded-lg border border-gray-50 bg-white px-2.5 py-2">
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-[10px] font-bold text-white">
      {name.trim().charAt(0).toUpperCase()}
    </span>
    <span className="min-w-0 flex-1">
      <span className="block truncate text-xs font-bold text-gray-800">{name}</span>
      <span className="block truncate text-[10px] text-gray-400">{meta}</span>
    </span>
    <span className={`hidden shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 sm:block ${statusTone(status)}`}>
      {status}
    </span>
  </div>
);

const Stage: React.FC<{ title: string; count: string; cards: { title: string; meta: string }[]; accent?: boolean }> = ({
  title,
  count,
  cards,
  accent,
}) => (
  <div className="min-w-0 rounded-xl border border-gray-100 bg-gray-50/70 p-2">
    <div className="mb-1.5 flex items-center justify-between px-0.5">
      <span className={`text-[10px] font-extrabold uppercase tracking-wide ${accent ? 'text-brand-700' : 'text-gray-500'}`}>
        {title}
      </span>
      <span className="rounded-full bg-white px-1.5 text-[10px] font-bold text-gray-500 ring-1 ring-gray-200">{count}</span>
    </div>
    <div className="space-y-1.5">
      {cards.map((c) => (
        <div key={c.title} className="rounded-lg border border-gray-100 bg-white p-2 shadow-sm">
          <p className="truncate text-[11px] font-bold text-gray-800">{c.title}</p>
          <p className="mt-0.5 truncate text-[10px] text-gray-400">{c.meta}</p>
        </div>
      ))}
    </div>
  </div>
);

const Bar: React.FC<{ label: string; pct: number }> = ({ label, pct }) => (
  <div>
    <div className="mb-1 flex items-center justify-between">
      <span className="truncate text-[11px] font-semibold text-gray-600">{label}</span>
      <span className="text-[11px] font-bold text-brand-700">{pct}%</span>
    </div>
    <div className="h-2 overflow-hidden rounded-full bg-brand-100">
      <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700" style={{ width: `${pct}%` }} />
    </div>
  </div>
);

const ProductDashboardMockup: React.FC<{
  config: MockupConfig;
  label: string;
  gradient?: string;
  className?: string;
}> = ({ config, label, gradient = 'from-brand-600 to-brand-800', className = '' }) => {
  const { variant, kpis } = config;

  return (
    <div
      role="img"
      aria-label={`${label} dashboard preview`}
      className={`overflow-hidden rounded-2xl border border-white/60 bg-white shadow-2xl shadow-brand-900/20 ring-1 ring-black/5 ${className}`}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50/90 px-3 py-2 md:px-4">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="ml-1 min-w-0 flex-1 truncate rounded-md bg-white px-2.5 py-1 text-center text-[11px] font-semibold text-gray-500 ring-1 ring-gray-100">
          {config.windowTitle}
        </span>
        <span className={`hidden items-center gap-1 rounded-full bg-gradient-to-r ${gradient} px-2 py-0.5 text-[10px] font-bold text-white sm:flex`}>
          <span className="h-1.5 w-1.5 rounded-full bg-white/80" aria-hidden="true" />
          Live
        </span>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden w-28 shrink-0 flex-col gap-1 border-r border-gray-100 bg-white p-2 sm:flex md:w-36 md:p-3" aria-hidden="true">
          {config.nav.map((item, i) => (
            <span
              key={item}
              className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-bold ${
                i === 0
                  ? `bg-gradient-to-r ${gradient} text-white shadow-sm`
                  : 'text-gray-400'
              }`}
            >
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${i === 0 ? 'bg-white/90' : 'bg-gray-300'}`} />
              <span className="truncate">{item}</span>
            </span>
          ))}
        </aside>

        {/* Content */}
        <div className="min-w-0 flex-1 space-y-3 bg-gray-50/40 p-3 md:p-4">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-2.5">
            {kpis.map((k) => (
              <Kpi key={k.label} {...k} />
            ))}
          </div>

          {variant === 'people' && config.rows && (
            <div className="space-y-1.5 rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm">
              <p className="px-0.5 text-[11px] font-extrabold uppercase tracking-wide text-gray-400">Today · Attendance</p>
              {config.rows.map((r) => (
                <Row key={r.name} {...r} />
              ))}
            </div>
          )}

          {variant === 'pipeline' && config.stages && (
            <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
              {config.stages.map((s, i) => (
                <Stage key={s.title} {...s} accent={i === config.stages!.length - 1} />
              ))}
            </div>
          )}

          {variant === 'kanban' && config.stages && (
            <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
              {config.stages.map((s, i) => (
                <Stage key={s.title} {...s} accent={i === 2} />
              ))}
            </div>
          )}

          {variant === 'modules' && (
            <>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {(config.tiles || []).map((t) => (
                  <div key={t.label} className="rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm">
                    <p className="truncate text-[11px] font-extrabold text-gray-800">{t.label}</p>
                    <p className="mt-0.5 truncate text-[10px] font-semibold text-brand-600">{t.value}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-2.5 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
                {(config.bars || []).map((b) => (
                  <Bar key={b.label} {...b} />
                ))}
              </div>
            </>
          )}

          {variant === 'listings' && (
            <>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(config.cards || []).map((c, i) => (
                  <div key={c.title} className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
                    <div className={`h-10 bg-gradient-to-br ${i % 2 ? 'from-brand-400 to-indigo-500' : 'from-brand-500 to-fuchsia-500'}`}>
                      <span className="float-right m-1.5 rounded-full bg-white/90 px-1.5 py-0.5 text-[9px] font-extrabold text-brand-700">
                        {c.tag}
                      </span>
                    </div>
                    <div className="p-2">
                      <p className="truncate text-[11px] font-bold text-gray-800">{c.title}</p>
                      <p className="truncate text-[10px] text-gray-400">{c.meta}</p>
                    </div>
                  </div>
                ))}
              </div>
              {config.rows && (
                <div className="space-y-1.5 rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm">
                  <p className="px-0.5 text-[11px] font-extrabold uppercase tracking-wide text-gray-400">Fresh Leads</p>
                  {config.rows.map((r) => (
                    <Row key={r.name} {...r} />
                  ))}
                </div>
              )}
            </>
          )}

          {variant === 'calendar' && (
            <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
              <div className="space-y-1.5 rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm">
                <p className="px-0.5 text-[11px] font-extrabold uppercase tracking-wide text-gray-400">Today’s Schedule</p>
                {(config.slots || []).map((s) => (
                  <div key={s.time} className="flex items-center gap-2 rounded-lg border border-gray-50 px-2 py-1.5">
                    <span className="rounded-md bg-brand-600 px-1.5 py-0.5 text-[10px] font-extrabold text-white">{s.time}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[11px] font-bold text-gray-800">{s.who}</span>
                      <span className="block truncate text-[10px] text-gray-400">{s.kind}</span>
                    </span>
                  </div>
                ))}
              </div>
              <div className="space-y-1.5 rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm">
                <p className="px-0.5 text-[11px] font-extrabold uppercase tracking-wide text-gray-400">Department Status</p>
                {(config.rows || []).map((r) => (
                  <Row key={r.name} {...r} />
                ))}
              </div>
            </div>
          )}

          {variant === 'courses' && (
            <>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(config.cards || []).map((c) => (
                  <div key={c.title} className="rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm">
                    <p className="truncate text-[11px] font-bold text-gray-800">{c.title}</p>
                    <p className="mt-0.5 truncate text-[10px] text-gray-400">{c.meta}</p>
                    <span className="mt-1.5 inline-block rounded-full bg-brand-50 px-1.5 py-0.5 text-[9px] font-extrabold text-brand-700 ring-1 ring-brand-600/10">
                      {c.tag}
                    </span>
                  </div>
                ))}
              </div>
              <div className="space-y-2.5 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
                {(config.bars || []).map((b) => (
                  <Bar key={b.label} {...b} />
                ))}
              </div>
            </>
          )}

          {variant === 'stock' && (
            <>
              <div className="space-y-2.5 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
                {(config.bars || []).map((b) => (
                  <Bar key={b.label} {...b} />
                ))}
              </div>
              <div className="space-y-1.5 rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm">
                <p className="px-0.5 text-[11px] font-extrabold uppercase tracking-wide text-gray-400">Stock Alerts</p>
                {(config.rows || []).map((r) => (
                  <Row key={r.name} {...r} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDashboardMockup;
