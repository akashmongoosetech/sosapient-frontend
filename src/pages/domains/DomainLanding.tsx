import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cloud,
  Code2,
  Database,
  Layers,
  Lightbulb,
  MapPin,
  Megaphone,
  MessageCircle,
  Repeat,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Store,
  Target,
  TrendingUp,
  UserPlus,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { siteUrl } from '../../utils/blog';
import SEOSchema from '../../components/seo/SEOSchema';
import {
  DOMAIN_PAGES,
  domainBySlug,
  domainKeywords,
  domainMetaDescription,
  type DomainIconKey,
} from '../../data/domainPages';

/**
 * Shared template for the seven Engineering Domain landing pages
 * (/engineering-domains/<slug>) — content lives in src/data/domainPages.ts,
 * which is also the single source of truth for the desktop Services
 * dropdown's left panel and the mobile menu (src/components/Layout/Header.tsx).
 *
 * Routes are declared individually in App.tsx so no catch-all shadows
 * NotFound. Keep slugs in sync with STATIC_ROUTES (scripts/lib/routes.mjs).
 *
 * FACTS — never contradict these:
 *   - Ujjain, Madhya Pradesh is the only office. Every domain page describes
 *     services delivered remotely from that head office.
 *   - No invented numbers, awards, ratings, clients, reviews, rankings or
 *     statistics. Cost questions always answer with a project-specific
 *     estimate — never a price list.
 *   - Related-service links must be REAL /services/<slug> routes only.
 *   - Technology names come from the real stack the site already claims.
 */

const WHATSAPP = 'https://wa.me/919685533878';

/* ------------------------- icon keys resolved to lucide ------------------------- */

const DOMAIN_ICONS: Record<DomainIconKey, LucideIcon> = {
  ai: Bot,
  erp: Building2,
  cloud: Cloud,
  commerce: Store,
  mobile: Smartphone,
  marketing: Megaphone,
  hire: UserPlus,
};

/** Pools cycled by index for capability / use-case cards (data has no icon field). */
const CAP_ICONS: LucideIcon[] = [
  Bot,
  Workflow,
  Database,
  BarChart3,
  ShieldCheck,
  Zap,
  Users,
  Cloud,
  Code2,
  Rocket,
  Search,
  Smartphone,
];

const USE_ICONS: LucideIcon[] = [
  Target,
  TrendingUp,
  Clock,
  Layers,
  Repeat,
  Lightbulb,
  Users,
  Rocket,
];

/* --------------------------------- sections --------------------------------- */

const SECTIONS = [
  { id: 'capabilities', label: 'What we build' },
  { id: 'use-cases', label: 'Use cases' },
  { id: 'technology', label: 'Technology' },
  { id: 'process', label: 'Process' },
  { id: 'services', label: 'Related services' },
  { id: 'domains', label: 'All domains' },
  { id: 'faq', label: 'FAQs' },
];

/* ----------------------------- shared components ---------------------------- */

const SectionHead: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  center?: boolean;
}> = ({ eyebrow, title, intro, center = true }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
  >
    <span className="inline-block rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-700 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-300">
      {eyebrow}
    </span>
    <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white lg:text-4xl">{title}</h2>
    {intro && <p className="mt-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">{intro}</p>}
  </motion.div>
);

const BtnPrimary: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <Link
    to={to}
    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition hover:brightness-110 active:scale-[0.98]"
  >
    {children}
    <ArrowRight className="h-4 w-4" aria-hidden="true" />
  </Link>
);

const BtnWhatsApp: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <a
    href={WHATSAPP}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-primary-600 px-7 py-3.5 text-sm font-semibold text-primary-700 transition hover:bg-primary-50 dark:border-primary-400 dark:text-primary-300 dark:hover:bg-primary-900/20"
  >
    <MessageCircle className="h-4 w-4" aria-hidden="true" />
    {children}
  </a>
);

const FAQItem: React.FC<{ q: string; a: string }> = ({ q, a }) => (
  <details className="group rounded-xl border border-gray-100 bg-white px-5 py-4 dark:border-gray-800 dark:bg-gray-800/60">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
      <span className="font-semibold text-gray-900 dark:text-white">{q}</span>
      <ChevronDown
        className="h-5 w-5 shrink-0 text-gray-400 transition-transform group-open:rotate-180"
        aria-hidden="true"
      />
    </summary>
    <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{a}</p>
  </details>
);

/* ---------------------------------- page ---------------------------------- */

const DomainLanding: React.FC = () => {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/+|\/+$/g, '').replace(/^engineering-domains\//, '');
  const data = domainBySlug(slug);

  const [activeSection, setActiveSection] = useState<string>('');

  // Sticky jump-nav highlight — progressive enhancement, safe if unsupported.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [slug]);

  // Routes are explicit, so this should never happen — but never let an
  // unknown path index a half-built page.
  if (!data) {
    return (
      <>
        <Helmet>
          <meta name="robots" content="noindex, follow" />
          <title>Domain page not found | SoSapient</title>
        </Helmet>
        <div className="flex min-h-[50vh] flex-col items-center justify-center px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Domain page not found</h1>
          <Link to="/contact" className="mt-4 text-primary-600 hover:underline">
            Contact SoSapient
          </Link>
        </div>
      </>
    );
  }

  const canonical = `${siteUrl()}/engineering-domains/${data.slug}`;
  const title = data.metaTitle;
  const description = domainMetaDescription(data);
  const faqs = data.faqs;
  const DomainIcon = DOMAIN_ICONS[data.icon];

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={domainKeywords(data)} />
        <link rel="canonical" href={canonical} />
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:site_name" content="SoSapient" />
        <meta property="og:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
        <meta property="og:image:alt" content={`SoSapient — ${data.h1}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content="https://sosapient.in/og/og-cover-1200x630.png" />

        {/* Service node for this engineering domain */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: data.h1,
            description,
            url: canonical,
            serviceType: data.name,
            provider: { '@type': 'Organization', name: 'SoSapient', url: siteUrl() },
          })}
        </script>
        {/* AEO: how-to markup mirrors the visible #process section. */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: `How SoSapient delivers ${data.name} projects`,
            description: `The engagement process SoSapient follows for ${data.name} work — from discovery and design to build, testing and support.`,
            url: canonical,
            step: data.steps.map((s, i) => ({
              '@type': 'HowToStep',
              position: i + 1,
              name: s.title,
              text: s.blurb,
            })),
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          })}
        </script>
      </Helmet>

      {/* Organization / LocalBusiness / WebSite / WebPage / BreadcrumbList */}
      <SEOSchema
        pageType="service"
        pageUrl={canonical}
        pageTitle={title}
        pageDescription={description}
        breadcrumbItems={[
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl()}/` },
          { '@type': 'ListItem', position: 2, name: data.name, item: canonical },
        ]}
      />

      {/* ================================ Hero ================================ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-900">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-60 dark:opacity-30"
            style={{
              backgroundImage: 'radial-gradient(rgba(109,77,148,0.22) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }}
          />
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 opacity-20 blur-3xl motion-reduce:animate-none animate-float-slow" />
          <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-gradient-to-br from-secondary-500 to-primary-500 opacity-15 blur-3xl motion-reduce:animate-none animate-float-slower" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-500 dark:text-gray-400">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-gray-500 dark:text-gray-400">Engineering Domains</span>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span aria-current="page" className="text-gray-700 dark:text-gray-300">
              {data.name}
            </span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:mt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="min-w-0"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/80 py-1.5 pl-1.5 pr-4 text-xs font-bold uppercase tracking-widest text-primary-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10 dark:text-primary-300">
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br ${data.gradient} text-white`}
                >
                  <DomainIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                {data.eyebrow}
              </span>

              <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-gray-900 dark:text-white sm:text-5xl xl:text-6xl">
                {data.h1}
              </h1>

              <p className="mt-4 max-w-2xl text-xl font-semibold leading-snug text-primary-700 dark:text-primary-300 sm:text-2xl">
                {data.headline}
              </p>

              {data.intro.map((p, i) => (
                <p
                  key={i}
                  className={`max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-300 ${
                    i === 0 ? 'mt-5 sm:text-lg' : 'mt-3'
                  }`}
                >
                  {p}
                </p>
              ))}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <BtnPrimary to="/contact">Get a Free Project Estimate</BtnPrimary>
                <BtnWhatsApp>Discuss Your Idea on WhatsApp</BtnWhatsApp>
              </div>

              <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
                {data.trust.map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-sm font-medium text-gray-700 dark:text-gray-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Capabilities panel — factual coverage of this domain */}
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative min-w-0"
            >
              <div className="relative rounded-3xl border border-white/60 bg-white/85 shadow-2xl shadow-secondary-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-gray-900/85 dark:shadow-black/40">
                <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-3.5 dark:border-white/10">
                  <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 [animation-duration:1.8s] motion-reduce:animate-none" />
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    Delivered from Ujjain HQ
                  </span>
                  <span className="text-xs font-bold text-primary-600 dark:text-primary-400">Remote</span>
                </div>
                <ul className="flex flex-col gap-2 p-4 sm:p-5">
                  {data.capabilities.map((cap, ci) => {
                    const CapIcon = CAP_ICONS[ci % CAP_ICONS.length];
                    return (
                      <li
                        key={cap.title}
                        className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 px-3.5 py-2.5 dark:border-white/10 dark:bg-white/5"
                      >
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${data.gradient} text-white shadow-sm`}
                        >
                          <CapIcon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 truncate text-sm font-semibold text-gray-800 dark:text-gray-100">
                          {cap.title}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <div className="flex flex-wrap gap-2 border-t border-gray-100 px-5 py-4 dark:border-white/10">
                  {(data.stack[0]?.items ?? []).slice(0, 4).map((c) => (
                    <span
                      key={c}
                      className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="absolute -left-4 top-12 hidden w-48 items-center gap-2.5 rounded-2xl border border-white/60 bg-white/95 p-3 shadow-xl shadow-secondary-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-gray-800/95 md:flex motion-reduce:animate-none animate-float">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 text-white shadow">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-bold text-gray-900 dark:text-white">
                    Head office in Ujjain
                  </span>
                  <span className="block truncate text-[11px] text-gray-500 dark:text-gray-400">
                    Remote project delivery
                  </span>
                </span>
              </div>
              <div className="absolute -right-4 bottom-12 hidden w-48 items-center gap-2.5 rounded-2xl border border-white/60 bg-white/95 p-3 shadow-xl shadow-secondary-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-gray-800/95 md:flex motion-reduce:animate-none animate-float-delayed">
                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${data.gradient} text-white shadow`}
                >
                  <DomainIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-bold text-gray-900 dark:text-white">{data.name}</span>
                  <span className="block truncate text-[11px] text-gray-500 dark:text-gray-400">
                    Engineering domain
                  </span>
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================= Sticky section jump-nav ========================= */}
      <div className="sticky top-24 z-30 border-b border-gray-100 bg-white/90 backdrop-blur lg:top-28 dark:border-gray-800 dark:bg-gray-950/90">
        <nav
          aria-label="Page sections"
          className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-8"
        >
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeSection === s.id
                  ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow'
                  : 'text-gray-600 hover:bg-primary-50 hover:text-primary-700 dark:text-gray-300 dark:hover:bg-primary-900/30 dark:hover:text-primary-300'
              }`}
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>

      {/* ==================== 1. Capabilities ==================== */}
      <section id="capabilities" className="scroll-mt-32 bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow={`What we build · ${data.name}`}
            title="Core Capabilities, End to End."
            intro={`Every engagement in ${data.name} combines the capabilities below — scoped to your requirements and delivered by the same accountable team.`}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.capabilities.map((cap, i) => {
              const Icon = CAP_ICONS[i % CAP_ICONS.length];
              return (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
                  className="rounded-2xl border border-gray-100 bg-gray-50 p-6 transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900/60"
                >
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${data.gradient} text-white shadow`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">{cap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{cap.blurb}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 2. Use cases ==================== */}
      <section id="use-cases" className="scroll-mt-32 bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Where it creates value"
            title="Built for Real Business Situations."
            intro="Concrete, common ways organisations put this domain to work — each one tied to a problem worth solving."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.useCases.map((uc, i) => {
              const Icon = USE_ICONS[i % USE_ICONS.length];
              return (
                <motion.div
                  key={uc.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
                  className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg dark:border-gray-800 dark:bg-gray-800/60 dark:hover:border-primary-800"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-100 text-primary-700 transition-colors group-hover:bg-gradient-to-br group-hover:from-primary-600 group-hover:to-secondary-600 group-hover:text-white dark:bg-primary-900/40 dark:text-primary-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-gray-900 dark:text-white">{uc.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{uc.blurb}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 3. Technology stack ==================== */}
      <section id="technology" className="scroll-mt-32 bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Technology stack"
            title="The Right Technology for the Right Problem."
            intro="We choose technologies based on functionality, performance, scalability, security and future maintenance requirements — never because they are trending."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.stack.map((t, i) => (
              <motion.div
                key={t.group}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
                className="rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900/60"
              >
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary-700 dark:text-primary-300">
                  {t.group}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {t.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-gray-100 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-gray-500 dark:text-gray-400">
            Every technology decision should serve a clear purpose within the product — that principle guides
            every stack we recommend.
          </p>
        </div>
      </section>

      {/* ==================== 4. How we work ==================== */}
      <section id="process" className="scroll-mt-32 bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow={`How we work · ${data.name}`}
            title={data.processTitle}
            intro={data.processIntro}
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            <ol className="grid gap-5 sm:grid-cols-2">
              {data.steps.map((step, i) => (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
                  className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-800/60"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-primary-600 to-secondary-600 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-gray-900 dark:text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{step.blurb}</p>
                </motion.li>
              ))}
              {/* Fifth step balances the 2-column grid */}
              <li className="rounded-2xl border border-primary-100 bg-primary-50 p-6 dark:border-primary-900/50 dark:bg-primary-900/20">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-primary-600 to-secondary-600 text-sm font-bold text-white">
                  5
                </span>
                <h3 className="mt-3 text-sm font-semibold text-gray-900 dark:text-white">
                  Deployment and ongoing support
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  Receive the agreed deliverables, documentation, access and source-code handover as defined
                  in your project agreement — then support while your team settles in.
                </p>
              </li>
            </ol>

            <aside className="h-fit rounded-2xl border border-gray-100 bg-gradient-to-br from-primary-600 to-secondary-700 p-7 text-white shadow-lg shadow-primary-600/20 lg:sticky lg:top-40">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold">Where we work from</h3>
              <p className="mt-2 text-sm leading-relaxed text-violet-100">
                Ujjain, Madhya Pradesh, India — our only office
              </p>
              <p className="mt-4 border-t border-white/20 pt-4 text-sm leading-relaxed text-violet-100">
                {data.hqNote}
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary-700 transition hover:bg-gray-100"
                >
                  View all services <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ==================== 5. Related services ==================== */}
      <section id="services" className="scroll-mt-32 bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Related services"
            title="Pair This Domain With the Right Services."
            intro="Most projects combine several of our services — these are the ones that commonly travel with this domain."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.related.map((r, i) => {
              const Icon = CAP_ICONS[(i + 4) % CAP_ICONS.length];
              return (
                <motion.div
                  key={r.to + r.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
                >
                  <Link
                    to={r.to}
                    className="group flex h-full items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-5 transition hover:-translate-y-1 hover:border-primary-200 hover:bg-white hover:shadow-md dark:border-gray-800 dark:bg-gray-900/60 dark:hover:border-primary-800"
                  >
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${data.gradient} text-white shadow`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-gray-900 dark:text-white">{r.title}</span>
                      <span className="mt-0.5 block text-xs text-gray-500 dark:text-gray-400">View service</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-primary-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-primary-400"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 6. All engineering domains ==================== */}
      <section id="domains" className="scroll-mt-32 bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Explore more domains"
            title={`All ${DOMAIN_PAGES.length} Engineering Domains.`}
            intro="Seven ways we help businesses build, modernise and grow with technology — explore each in detail."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DOMAIN_PAGES.map((d, i) => {
              const Icon = DOMAIN_ICONS[d.icon];
              const current = d.slug === data.slug;
              const inner = (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${d.gradient} text-white shadow`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {current && (
                      <span className="rounded-full bg-primary-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                        You’re here
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-gray-900 dark:text-white">{d.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600 line-clamp-2 dark:text-gray-300">
                    {d.headline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400">
                    {current ? 'Current page' : 'View domain'}
                    <ArrowRight
                      className={`h-3.5 w-3.5 ${current ? '' : 'transition-transform group-hover:translate-x-1'}`}
                      aria-hidden="true"
                    />
                  </span>
                </>
              );
              const cls =
                'flex h-full flex-col rounded-2xl border p-6 transition dark:bg-gray-800/60';
              return (
                <motion.div
                  key={d.slug}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
                >
                  {current ? (
                    <div
                      className={`${cls} border-primary-300 bg-primary-50/60 shadow-sm ring-1 ring-primary-200 dark:border-primary-800 dark:bg-primary-900/20 dark:ring-primary-900`}
                    >
                      {inner}
                    </div>
                  ) : (
                    <Link
                      to={`/engineering-domains/${d.slug}`}
                      className={`${cls} border-gray-100 bg-white hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg dark:border-gray-800 dark:hover:border-primary-800`}
                    >
                      {inner}
                    </Link>
                  )}
                </motion.div>
              );
            })}
            {/* Eighth slot: CTA card keeps the 4-column grid balanced */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <Link
                to="/contact"
                className="group flex h-full flex-col justify-between rounded-2xl bg-gradient-to-br from-primary-600 to-secondary-600 p-6 text-white shadow-lg shadow-primary-600/20 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold">Not sure which domain fits?</h3>
                  <p className="mt-2 text-sm leading-relaxed text-violet-100">
                    Tell us the problem — we’ll point you to the right domain and the services around it.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold">
                  Talk to us{' '}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== 7. FAQ ==================== */}
      <section id="faq" className="scroll-mt-32 bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Frequently asked questions"
            title={`${data.name} – Your Questions Answered.`}
            intro="Common questions from businesses evaluating this domain."
          />
          <div className="mt-10 space-y-3">
            {faqs.map((f) => (
              <FAQItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 8. Final conversion ==================== */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-700 py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-violet-200">
              Let’s build together
            </span>
            <h2 className="mt-3 text-3xl font-bold lg:text-4xl">
              Your Next Big Idea Deserves the Right Technology Partner.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-violet-100">
              Every growing business reaches a point where better technology can make a meaningful
              difference. Tell us about your project — we’ll help you understand the possibilities, define
              the right approach and plan the next steps.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm text-violet-200">
              No technical documentation required. Just share your business idea or challenge.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-primary-700 shadow-lg transition hover:bg-gray-100 active:scale-[0.98]"
              >
                Get a Free Project Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Connect with SoSapient on WhatsApp
              </a>
            </div>
            <p className="mt-8 text-sm text-violet-200">
              Headquartered in Ujjain, Madhya Pradesh — our only office · Delivered remotely
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default DomainLanding;
