import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  Code,
  GraduationCap,
  Layers,
  LayoutDashboard,
  MapPin,
  MessageSquare,
  Newspaper,
  Rocket,
  ShieldCheck,
  Ticket,
  TrendingUp,
  User,
  Users,
  Wallet
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SectionShell, fadeUp } from './ProductSection';
import ProductImagePlaceholder from './ProductImagePlaceholder';
import type { HrmsCategory, HrmsExtension } from '../../data/hrms-extensions';

/**
 * HRMS-only content extension for /products/hrms-software.
 *
 * Renders the supplied page content that has no counterpart in the base
 * product template: the 13 feature categories, role-based access, the six
 * "why" benefits, the business-benefits table, the six-step workflow and
 * the target-audience section. Mounted from ProductDetail only when a
 * product extension exists, so the other seven product pages are untouched.
 *
 * Section copy (titles, subtitles) comes verbatim from the supplied HRMS
 * content document; the list data lives in src/data/hrms-extensions.ts.
 */

/* ------------------------------ icons ---------------------------------- */

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'hrms-dashboard': LayoutDashboard,
  'hrms-employee-management': Users,
  'hrms-department-management': Building2,
  'hrms-attendance-tracking': MapPin,
  'hrms-payroll': Wallet,
  'hrms-leave-management': CalendarDays,
  'hrms-employee-activities': Activity,
  'hrms-performance': TrendingUp,
  'hrms-project-management': Briefcase,
  'hrms-ticket-management': Ticket,
  'hrms-learning-management': GraduationCap,
  'hrms-chat-communication': MessageSquare,
  'hrms-blog': Newspaper
};

const ROLE_ICONS: Record<string, LucideIcon> = {
  'hrms-role-administrator': ShieldCheck,
  'hrms-role-management': Users,
  'hrms-role-employee': User
};

const AUDIENCE_ICONS: Record<string, LucideIcon> = {
  'IT & Software Companies': Code,
  'Corporate Organizations': Building2,
  'Startups & Growing Businesses': Rocket,
  'Field & Distributed Teams': MapPin
};

/* --------------------------- shared pieces ----------------------------- */

const FeatureListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-700 dark:text-gray-200">
    <Check
      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400"
      aria-hidden="true"
    />
    <span>{children}</span>
  </li>
);

/* ------------------- category row (13 modules) ------------------------- */

const CategoryRow: React.FC<{ category: HrmsCategory; index: number }> = ({
  category,
  index
}) => {
  const Icon = CATEGORY_ICONS[category.id] ?? Layers;
  const imageLeft = index % 2 === 1;

  return (
    <div className="grid items-center gap-7 py-10 first:pt-0 last:pb-0 lg:grid-cols-2 lg:gap-14">
      <motion.div {...fadeUp} className={imageLeft ? 'lg:order-2' : ''}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-bold text-brand-700 ring-1 ring-brand-600/15 dark:bg-brand-900/40 dark:text-brand-300 dark:ring-brand-400/20">
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {category.name}
          </span>
          {category.badge && (
            <span className="inline-flex items-center rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md shadow-brand-900/20">
              {category.badge}
            </span>
          )}
        </div>

        <h3 className="mt-4 font-display text-xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-2xl">
          {category.lead}
        </h3>
        <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-300">
          {category.description}
        </p>

        {category.features && (
          <ul className="mt-4 space-y-2">
            {category.features.map((f) => (
              <FeatureListItem key={f}>{f}</FeatureListItem>
            ))}
          </ul>
        )}

        {category.groups && (
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {category.groups.map((g) => (
              <div key={g.label}>
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                  {g.label}
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {g.items.map((item) => (
                    <FeatureListItem key={item}>{item}</FeatureListItem>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {category.note && (
          <p className="mt-4 rounded-xl bg-brand-50 px-4 py-3 text-sm font-medium leading-relaxed text-brand-800 ring-1 ring-brand-600/10 dark:bg-brand-900/30 dark:text-brand-200 dark:ring-brand-400/20">
            {category.note}
          </p>
        )}
      </motion.div>

      <motion.div {...fadeUp} className={imageLeft ? 'lg:order-1' : ''}>
        <ProductImagePlaceholder
          id={category.id}
          label={category.name}
          className="aspect-video"
        />
      </motion.div>
    </div>
  );
};

/* ------------------------------ showcase ------------------------------- */

const HrmsShowcase: React.FC<{ ext: HrmsExtension; startTinted: boolean }> = ({
  ext,
  startTinted
}) => {
  /** Alternate section backgrounds continuing from the section before this block. */
  const tint = (n: number) => (n % 2 === 0 ? startTinted : !startTinted);
  const delay = (i: number, mod: number) => ({
    ...fadeUp.transition,
    delay: (i % mod) * 0.05
  });

  return (
    <>
      {/* ---- Complete HRMS Features (13 categories) ---- */}
      <SectionShell
        eyebrow="Complete features"
        title="Complete HRMS Features"
        tinted={tint(0)}
      >
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {ext.categories.map((category, i) => (
            <CategoryRow key={category.id} category={category} index={i} />
          ))}
        </div>
      </SectionShell>

      {/* ---- Role-Based Access Management ---- */}
      <SectionShell
        eyebrow="Role-based access"
        title="One Platform. Different Roles. Complete Control."
        subtitle="SoSapient HRMS provides role-based access so each user can access the modules and information relevant to their responsibilities."
        tinted={tint(1)}
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {ext.roles.map((role, i) => {
            const RoleIcon = ROLE_ICONS[role.id] ?? ShieldCheck;
            return (
              <motion.div
                key={role.id}
                {...fadeUp}
                transition={delay(i, 3)}
                className="flex flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700/70 dark:bg-gray-800"
              >
                <ProductImagePlaceholder
                  id={role.id}
                  label={role.name}
                  className="aspect-video"
                />
                <span className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-md shadow-brand-900/30">
                  <RoleIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-gray-900 dark:text-white">
                  {role.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {role.description}
                </p>
                <ul className="mt-3.5 space-y-2">
                  {role.items.map((item) => (
                    <FeatureListItem key={item}>{item}</FeatureListItem>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </SectionShell>

      {/* ---- Why Choose SoSapient HRMS ---- */}
      <SectionShell
        eyebrow="Why choose"
        title="Everything Your Business Needs to Manage People Better"
        tinted={tint(2)}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ext.why.map((item, i) => (
            <motion.div
              key={item.title}
              {...fadeUp}
              transition={delay(i, 3)}
              className="flex items-start gap-3.5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700/70 dark:bg-gray-800"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-md shadow-brand-900/30">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-gray-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {item.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionShell>

      {/* ---- Business Benefits (comparison table) ---- */}
      <SectionShell
        eyebrow="Business benefits"
        title="Transform the Way Your Organization Works"
        tinted={tint(3)}
      >
        <motion.div
          {...fadeUp}
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-gray-700/70 dark:bg-gray-800"
        >
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-950 text-white">
                <th
                  scope="col"
                  className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider"
                >
                  Business area
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider"
                >
                  Key benefit
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700/60">
              {ext.businessBenefits.map((row) => (
                <tr
                  key={row.area}
                  className="even:bg-gray-50 dark:even:bg-gray-900/40"
                >
                  <th
                    scope="row"
                    className="px-5 py-3.5 text-sm font-bold text-gray-900 dark:text-white"
                  >
                    {row.area}
                  </th>
                  <td className="px-5 py-3.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {row.benefit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </SectionShell>

      {/* ---- How SoSapient HRMS Works ---- */}
      <SectionShell
        eyebrow="Workflow"
        title="How SoSapient HRMS Works"
        subtitle="A Connected Workflow for Your Organization"
        tinted={tint(4)}
      >
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ext.workflow.map((step, i) => (
            <motion.li
              key={step.title}
              {...fadeUp}
              transition={delay(i, 3)}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700/70 dark:bg-gray-800"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 font-display text-sm font-extrabold text-white shadow-md shadow-brand-900/30">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3.5 font-display text-sm font-bold leading-snug text-gray-900 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                {step.text}
              </p>
            </motion.li>
          ))}
        </ol>
      </SectionShell>

      {/* ---- Who Can Use SoSapient HRMS ---- */}
      <SectionShell
        eyebrow="Who it's for"
        title="Who Can Use SoSapient HRMS?"
        subtitle="Designed for Modern and Growing Businesses"
        tinted={tint(5)}
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_24rem] lg:gap-10">
          <div className="grid gap-4 sm:grid-cols-2">
            {ext.audience.map((item, i) => {
              const AIcon = AUDIENCE_ICONS[item.title] ?? Building2;
              return (
                <motion.div
                  key={item.title}
                  {...fadeUp}
                  transition={delay(i, 2)}
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700/70 dark:bg-gray-800"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-md shadow-brand-900/30">
                    <AIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3.5 font-display text-base font-bold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <motion.div {...fadeUp}>
            <ProductImagePlaceholder
              id="hrms-who-can-use"
              label="Who Can Use SoSapient HRMS"
              className="aspect-video lg:aspect-auto lg:h-full"
            />
          </motion.div>
        </div>
      </SectionShell>
    </>
  );
};

export default HrmsShowcase;
