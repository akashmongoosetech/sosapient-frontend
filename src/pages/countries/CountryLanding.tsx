import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Briefcase,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  CreditCard,
  Factory,
  Film,
  Globe,
  GraduationCap,
  Headphones,
  Hotel,
  Languages,
  Landmark,
  MapPin,
  MessageCircle,
  Pill,
  Receipt,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Sprout,
  Stethoscope,
  Store,
  Truck,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { siteUrl } from '../../utils/blog';
import SEOSchema from '../../components/seo/SEOSchema';
import {
  countryBySlug,
  countryIntro,
  countryKeywords,
  countryMetaDescription,
  countryMetaTitle,
  type IndustryIconKey,
} from '../../data/countryPages';

/**
 * Shared template for the country landing pages (/<slug>) — the 8 countries
 * listed in src/data/countryPages.ts. Content is per-country; layout is
 * shared, exactly like CityLanding.tsx / cityPages.ts.
 *
 * India is bespoke: src/pages/countries/IndiaLanding.tsx.
 * Routes are declared individually in App.tsx so no catch-all shadows
 * NotFound. Keep slugs in sync with STATIC_ROUTES (scripts/lib/routes.mjs).
 *
 * FACTS — never contradict these:
 *   - Ujjain is the only office. Every country on this template is a service
 *     area delivered remotely from that head office.
 *   - No invented numbers, awards, ratings, clients, reviews or statistics.
 *   - No pricing bands: only the India page carries approved indicative
 *     ranges. Other countries link to a project-specific estimate.
 */

const WHATSAPP = 'https://wa.me/919685533878';

/* ------------------------- icon pools (keys in data) ------------------------- */

const LOCAL_ICONS: LucideIcon[] = [
  Receipt, // tax & records
  CreditCard, // payments
  Calculator, // accounting
  MessageCircle, // customer communication
  Languages, // language
  Smartphone, // mobile-first
  ShieldCheck, // security & privacy
];

const INDUSTRY_ICONS: Record<IndustryIconKey, LucideIcon> = {
  realestate: Building2,
  logistics: Truck,
  tourism: Hotel,
  retail: Store,
  finance: Landmark,
  fintech: CreditCard,
  healthcare: Stethoscope,
  startups: Rocket,
  education: GraduationCap,
  manufacturing: Factory,
  media: Film,
  professional: Briefcase,
  bpo: Headphones,
  agriculture: Sprout,
  saas: Cpu,
  security: ShieldCheck,
  trading: Store,
  pharma: Pill,
};

/* ------------------------------ shared content ------------------------------ */

const SECTIONS = [
  { id: 'local', label: 'Built for you' },
  { id: 'markets', label: 'Markets' },
  { id: 'industries', label: 'Industries' },
  { id: 'services', label: 'Services' },
  { id: 'technology', label: 'Technology' },
  { id: 'process', label: 'Process' },
  { id: 'faq', label: 'FAQs' },
];

const SERVICES: { icon: LucideIcon; title: string; blurb: string; sub: string; to: string }[] = [
  {
    icon: Code2,
    title: 'Custom Software Development',
    blurb: 'Applications designed specifically around your workflows, business rules and operational requirements.',
    sub: 'Web applications · Enterprise software · Business portals',
    to: '/services/business-solutions',
  },
  {
    icon: Globe,
    title: 'Web Development',
    blurb: 'Modern, responsive websites and web platforms focused on performance, usability and business growth.',
    sub: 'Corporate websites · Web applications · E-commerce',
    to: '/services/frontend-development',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    blurb: 'User-friendly mobile applications that connect customers, employees and business operations.',
    sub: 'Android · iOS · Cross-platform applications',
    to: '/services/mobile-development',
  },
  {
    icon: Bot,
    title: 'AI & Generative AI Development',
    blurb: 'Integrate intelligence into your products with LLMs, RAG systems, AI assistants and smart chatbots.',
    sub: 'AI agents · Chatbots · RAG · OpenAI and Gemini integrations',
    to: '/services/ai-development',
  },
  {
    icon: Workflow,
    title: 'ERP & CRM Solutions',
    blurb: 'Centralise business operations, customer relationships, employee management, sales and reporting.',
    sub: 'HRMS · CRM · Inventory · Finance · Business dashboards',
    to: '/services/erp-development',
  },
  {
    icon: Zap,
    title: 'AI & Business Automation',
    blurb: 'Connect applications, automate repetitive tasks and build intelligent business workflows.',
    sub: 'n8n · API integrations · Workflow automation · AI-powered processes',
    to: '/services/ai-automations',
  },
  {
    icon: Search,
    title: 'Digital Marketing & SEO',
    blurb: 'Build your online visibility, strengthen your brand and generate relevant business enquiries.',
    sub: 'SEO · Social media · Content marketing · Performance marketing',
    to: '/services/digital-marketing',
  },
  {
    icon: Cloud,
    title: 'Cloud, API & Integration Services',
    blurb: 'Develop reliable backend systems, connect third-party services and deploy applications on cloud infrastructure.',
    sub: 'REST APIs · Cloud deployment · Database architecture · Integrations',
    to: '/services/cloud-devops',
  },
];

const TECH_STACK: { group: string; items: string[] }[] = [
  { group: 'Frontend development', items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'] },
  { group: 'Backend development', items: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'REST APIs'] },
  { group: 'Databases & storage', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis'] },
  { group: 'Artificial intelligence', items: ['OpenAI', 'Google Gemini', 'LLMs', 'RAG', 'Vector Search', 'AI Agents', 'n8n'] },
  { group: 'Mobile & integrations', items: ['Android', 'Kotlin', 'React Native', 'WhatsApp API', 'Payment gateways'] },
  { group: 'Cloud & deployment', items: ['AWS', 'Google Cloud', 'Docker', 'Git', 'CI/CD', 'Netlify', 'Render'] },
];

const EXPLORE: { label: string; to: string }[] = [
  { label: 'About', to: '/about' },
  { label: 'Custom Software Development', to: '/services/business-solutions' },
  { label: 'Website Development', to: '/services/frontend-development' },
  { label: 'Mobile App Development', to: '/services/mobile-development' },
  { label: 'AI Development', to: '/services/ai-development' },
  { label: 'ERP Development', to: '/services/erp-development' },
  { label: 'CRM Development', to: '/services/custom-crm-development' },
  { label: 'Digital Marketing', to: '/services/digital-marketing' },
  { label: 'SEO Services', to: '/services/digital-marketing' },
  { label: 'Case Studies', to: '/case-studies' },
  { label: 'Blog & Insights', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

/* ----------------------------- shared components ---------------------------- */

const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-block rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-700 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-300">
    {children}
  </span>
);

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
    <Eyebrow>{eyebrow}</Eyebrow>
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

const CountryLanding: React.FC = () => {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/+|\/+$/g, '');
  const data = countryBySlug(slug);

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
          <title>Country page not found | SoSapient</title>
        </Helmet>
        <div className="flex min-h-[50vh] flex-col items-center justify-center px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Country page not found</h1>
          <Link to="/contact" className="mt-4 text-primary-600 hover:underline">
            Contact SoSapient
          </Link>
        </div>
      </>
    );
  }

  const canonical = `${siteUrl()}/${data.slug}`;
  const title = countryMetaTitle(data);
  const description = countryMetaDescription(data);
  const intro = countryIntro(data);
  const faqs = data.faqs;

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={countryKeywords(data)} />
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
        <meta property="og:image:alt" content={`SoSapient — Software development company in ${data.name}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content="https://sosapient.in/og/og-cover-1200x630.png" />

        {/* Service nodes — areaServed is this country only. */}
        {SERVICES.map((s) => (
          <script key={s.title} type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: `${s.title} in ${data.name}`,
              description: s.blurb,
              url: `${siteUrl()}${s.to}`,
              provider: { '@type': 'Organization', name: 'SoSapient', url: siteUrl() },
              serviceType: s.title,
              areaServed: data.fullName,
            })}
          </script>
        ))}
        {/* AEO: how-to markup mirrors the visible #process section. */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: `How SoSapient works with clients in ${data.name}`,
            description: `The five-step engagement process SoSapient follows when building software for businesses in ${data.name} — from requirement discussions to deployment and handover.`,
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
        pageType="country"
        pageUrl={canonical}
        pageTitle={title}
        pageDescription={description}
        breadcrumbItems={[
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl()}/` },
          { '@type': 'ListItem', position: 2, name: 'India', item: `${siteUrl()}/india` },
          { '@type': 'ListItem', position: 3, name: data.name, item: canonical },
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
            <Link to="/india" className="hover:underline">
              India
            </Link>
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
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary-600 to-secondary-600 text-white">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </span>
                {data.eyebrow}
              </span>

              <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-gray-900 dark:text-white sm:text-5xl xl:text-6xl">
                Software Development Company in{' '}
                <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  {data.name}
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-xl font-semibold leading-snug text-primary-700 dark:text-primary-300 sm:text-2xl">
                {data.headline}
              </p>

              {intro.map((p, i) => (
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

            {/* Coverage panel — factual market list, no invented metrics */}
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
                  {data.coverage.map((row) => (
                    <li
                      key={row.city}
                      className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50 px-3.5 py-2.5 dark:border-white/10 dark:bg-white/5"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold text-gray-900 dark:text-white">
                          {row.city}
                        </span>
                        <span className="block truncate text-xs text-gray-500 dark:text-gray-400">{row.sub}</span>
                      </span>
                      <span className="shrink-0 rounded-lg bg-white px-2.5 py-1.5 text-xs font-bold text-primary-700 ring-1 ring-primary-200 dark:bg-white/10 dark:text-primary-300 dark:ring-white/10">
                        Served
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 border-t border-gray-100 px-5 py-4 dark:border-white/10">
                  {data.chips.map((c) => (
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
                  <Receipt className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-bold text-gray-900 dark:text-white">
                    Compliance-aware builds
                  </span>
                  <span className="block truncate text-[11px] text-gray-500 dark:text-gray-400">
                    Tax · invoicing · reporting
                  </span>
                </span>
              </div>
              <div className="absolute -right-4 bottom-12 hidden w-48 items-center gap-2.5 rounded-2xl border border-white/60 bg-white/95 p-3 shadow-xl shadow-secondary-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-gray-800/95 md:flex motion-reduce:animate-none animate-float-delayed">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 text-white shadow">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-bold text-gray-900 dark:text-white">
                    AI-powered products
                  </span>
                  <span className="block truncate text-[11px] text-gray-500 dark:text-gray-400">
                    Chatbots · RAG · Automation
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

      {/* ==================== 1. Built for this country ==================== */}
      <section id="local" className="scroll-mt-32 bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow={`Built for businesses in ${data.name}`}
            title={data.localTitle}
            intro={data.localIntro}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.localPoints.map((p, i) => {
              const Icon = LOCAL_ICONS[i] ?? ShieldCheck;
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
                  className="rounded-2xl border border-gray-100 bg-gray-50 p-6 transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900/60"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 text-white shadow">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{p.blurb}</p>
                </motion.div>
              );
            })}
            {/* Eighth slot: CTA card keeps the 4-column grid balanced */}
            <motion.a
              href="#markets"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="group flex flex-col justify-between rounded-2xl bg-gradient-to-br from-primary-600 to-secondary-600 p-6 text-white shadow-lg shadow-primary-600/20 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-sm font-semibold">Serving {data.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-violet-100">
                  Explore the markets and industries we deliver into.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold">
                Jump to markets{' '}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* ==================== 2. Markets we serve ==================== */}
      <section id="markets" className="scroll-mt-32 bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Cities and markets we serve"
            title={data.marketsTitle}
            intro={data.marketsIntro}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.markets.map((m, i) => {
              const inner = (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-bold text-gray-900 dark:text-white">{m.name}</h3>
                    <span className="rounded-full bg-primary-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                      Served
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{m.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400">
                    {m.to ? 'Explore this market' : 'Serving businesses here'}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </>
              );
              const cls =
                'group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg dark:border-gray-800 dark:bg-gray-800/60 dark:hover:border-primary-800';
              return (
                <motion.div
                  key={m.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
                >
                  {m.to ? (
                    <Link to={m.to} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 text-center dark:border-gray-800 dark:bg-gray-800/60">
            <p className="text-sm font-semibold text-gray-900 dark:text-white">Additional markets:</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2">
              {data.extraMarkets.map((m) => (
                <li
                  key={m}
                  className="rounded-full border border-gray-100 bg-gray-50 px-3.5 py-1.5 text-xs font-medium text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
                >
                  {m}
                </li>
              ))}
              <li className="rounded-full border border-gray-100 bg-gray-50 px-3.5 py-1.5 text-xs font-medium text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
                and other locations across {data.name}
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
              All markets are served remotely from our head office in Ujjain, Madhya Pradesh — no local offices.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== 3. Industries ==================== */}
      <section id="industries" className="scroll-mt-32 bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Industries we support"
            title={`Digital Solutions for ${data.name}’s Business Landscape.`}
            intro="From established businesses modernising their operations to technology startups building the next generation of products, we help organisations use technology to work smarter."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.industries.map((ind, i) => {
              const Icon = INDUSTRY_ICONS[ind.icon] ?? Building2;
              const inner = (
                <>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">{ind.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{ind.blurb}</p>
                  {ind.to && (
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400">
                      Learn more <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  )}
                </>
              );
              const cls =
                'block h-full rounded-2xl border border-gray-100 bg-gray-50 p-6 transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900/60';
              return (
                <motion.div
                  key={ind.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
                >
                  {ind.to ? (
                    <Link to={ind.to} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 4. Services ==================== */}
      <section id="services" className="scroll-mt-32 bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Our technology services"
            title="One Technology Partner. Multiple Ways to Transform Your Business."
            intro={`We combine software engineering, modern web technologies, AI and digital expertise to deliver solutions that support different business requirements in ${data.name}.`}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
              >
                <Link
                  to={svc.to}
                  className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-800/60"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 text-white shadow">
                    <svc.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">{svc.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{svc.blurb}</p>
                  <p className="mt-3 border-t border-gray-100 pt-3 text-xs text-gray-500 dark:border-gray-800 dark:text-gray-400">
                    {svc.sub}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400">
                    View service <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 5. Technology stack ==================== */}
      <section id="technology" className="scroll-mt-32 bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Built with modern technologies"
            title="The Right Technology Stack for the Right Business Challenge."
            intro="We choose technologies based on functionality, performance, scalability, security and future maintenance requirements."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_STACK.map((t, i) => (
              <motion.div
                key={t.group}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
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
            We don’t believe in choosing a technology just because it’s trending. Every technology decision
            should serve a clear purpose within the product.
          </p>
        </div>
      </section>

      {/* ==================== 6. How we work ==================== */}
      <section id="process" className="scroll-mt-32 bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow={`How we work with clients in ${data.name}`}
            title={data.collaborationTitle}
            intro={data.collaborationIntro}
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
              {/* Fifth step + HQ note balance the 2-column grid */}
              <li className="rounded-2xl border border-primary-100 bg-primary-50 p-6 dark:border-primary-900/50 dark:bg-primary-900/20">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-primary-600 to-secondary-600 text-sm font-bold text-white">
                  5
                </span>
                <h3 className="mt-3 text-sm font-semibold text-gray-900 dark:text-white">
                  Deployment and handover
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  Receive the agreed deliverables, documentation, access and source-code handover as defined
                  in your project agreement.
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
                  to="/india"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary-700 transition hover:bg-gray-100"
                >
                  View our India page <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

      {/* ==================== 7. FAQ ==================== */}
      <section id="faq" className="scroll-mt-32 bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Frequently asked questions"
            title={`Software Development in ${data.name} – Your Questions Answered.`}
            intro="Common questions from businesses looking for a technology partner."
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
              Headquartered in Ujjain, Madhya Pradesh · Serving businesses across {data.name}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ==================== 9. Explore more ==================== */}
      <section className="bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Explore more from SoSapient"
            title="Discover Our Technology & Digital Services."
            intro="Continue exploring our expertise through dedicated service pages."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORE.map((e, i) => (
              <motion.li
                key={e.label + e.to}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
              >
                <Link
                  to={e.to}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50 px-5 py-4 text-sm font-semibold text-gray-800 transition hover:border-primary-200 hover:bg-white hover:shadow-md dark:border-gray-800 dark:bg-gray-900/60 dark:text-gray-200 dark:hover:border-primary-800"
                >
                  {e.label}
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-primary-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-primary-400"
                    aria-hidden="true"
                  />
                </Link>
              </motion.li>
            ))}
          </ul>
          <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-gray-500 dark:text-gray-400">
            <Users className="h-4 w-4" aria-hidden="true" />
            One technology partner — from a business website to an enterprise platform.
          </p>
        </div>
      </section>
    </>
  );
};

export default CountryLanding;
