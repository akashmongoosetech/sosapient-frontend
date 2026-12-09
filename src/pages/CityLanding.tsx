import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Code2,
  Factory,
  GraduationCap,
  Hotel,
  MapPin,
  MessageCircle,
  PenTool,
  Rocket,
  Search,
  Smartphone,
  Sprout,
  Stethoscope,
  Store,
  Truck,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { siteUrl } from '../utils/blog';
import {
  cityBySlug,
  cityFaqs,
  cityIntro,
  cityKeywords,
  cityMetaDescription,
  cityMetaTitle,
  type IndustryKey,
} from '../data/cityPages';

/**
 * Shared template for the city landing pages (/software-company-in-<city>).
 * Content comes from src/data/cityPages.ts; routes are declared
 * individually in App.tsx so no catch-all shadows NotFound.
 *
 * Same FACTS rules as the bespoke pages: Ujjain is the only office; every
 * city on this template is a service area; no invented numbers or claims.
 */

const WHATSAPP = 'https://wa.me/919685533878';

const INDUSTRY_POOL: Record<
  IndustryKey,
  { icon: LucideIcon; name: string; blurb: string; solutions: string }
> = {
  manufacturing: {
    icon: Factory,
    name: 'Manufacturing & Industrial Businesses',
    blurb: 'Production tracking, inventory management, quality control and workflow automation.',
    solutions: 'Manufacturing ERP, Inventory Systems, Production Dashboards',
  },
  retail: {
    icon: Store,
    name: 'Wholesale, Retail & Distribution',
    blurb: 'Manage products, orders, suppliers, stock, billing and customer relationships through integrated systems.',
    solutions: 'Retail ERP, POS Software, Order Management, CRM',
  },
  education: {
    icon: GraduationCap,
    name: 'Schools, Colleges & Coaching Institutes',
    blurb: 'Simplify admissions, student records, attendance, examinations, fees and parent communication.',
    solutions: 'School ERP, Coaching Management, LMS, Online Examination',
  },
  healthcare: {
    icon: Stethoscope,
    name: 'Healthcare & Medical Services',
    blurb: 'Improve appointment scheduling, patient management, digital records and administrative workflows.',
    solutions: 'Hospital Management, Healthcare Apps, Appointment Systems',
  },
  realestate: {
    icon: Building2,
    name: 'Real Estate & Property Businesses',
    blurb: 'Organise property listings, enquiries, site visits, customer follow-ups and project progress.',
    solutions: 'Real Estate CRM, Property Portals, Lead Management',
  },
  startups: {
    icon: Rocket,
    name: 'Startups & Technology Companies',
    blurb: 'Turn innovative ideas into scalable digital products with modern architecture and intelligent features.',
    solutions: 'SaaS Development, MVP Development, AI Applications, Web Platforms',
  },
  finance: {
    icon: Calculator,
    name: 'Finance & Professional Services',
    blurb: 'Streamline client onboarding, document management, internal processes and reporting.',
    solutions: 'CRM, Business Automation, Custom Portals, Reporting Systems',
  },
  tourism: {
    icon: Hotel,
    name: 'Hotels, Travel & Tourism',
    blurb: 'Hotel websites, booking systems, itinerary services, payments and guest communication automation.',
    solutions: 'Booking Systems, Hotel Websites, Payment Integration',
  },
  logistics: {
    icon: Truck,
    name: 'Logistics & Transportation',
    blurb: 'Fleet management, tracking dashboards, logistics software and delivery management platforms.',
    solutions: 'Fleet Management, Tracking Dashboards, Delivery Platforms',
  },
  agriculture: {
    icon: Sprout,
    name: 'Agriculture & Agri-Trading',
    blurb: 'Trading applications, inventory systems, supplier management and business dashboards.',
    solutions: 'Trading Applications, Inventory Systems, Business Dashboards',
  },
};

/** `to` is set only where a real /services/* page exists. */
const SERVICES: { icon: LucideIcon; title: string; blurb: string; to?: string }[] = [
  {
    icon: Code2,
    title: 'Custom Software Development',
    blurb: 'Business-specific applications designed to solve operational challenges.',
    to: '/services/business-solutions',
  },
  {
    icon: PenTool,
    title: 'Website Development',
    blurb: 'Responsive business websites, corporate portals and advanced web applications.',
    to: '/services/frontend-development',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    blurb: 'Android and iOS applications with intuitive interfaces and reliable functionality.',
    to: '/services/mobile-development',
  },
  {
    icon: Bot,
    title: 'AI & Generative AI Development',
    blurb: 'AI assistants, intelligent chatbots, RAG applications and LLM integrations.',
    to: '/services/ai-development',
  },
  {
    icon: Workflow,
    title: 'ERP & CRM Development',
    blurb: 'Centralised business management, sales automation and operational control.',
    to: '/services/erp-development',
  },
  {
    icon: Workflow,
    title: 'Business Process Automation',
    blurb: 'Reduce repetitive tasks through intelligent integrations and automated workflows.',
    to: '/services/ai-automations',
  },
  {
    icon: Search,
    title: 'Digital Marketing & SEO',
    blurb: 'Improve search visibility, generate leads and build a stronger online presence.',
    to: '/services/digital-marketing',
  },
  {
    icon: Cloud,
    title: 'Cloud & API Development',
    blurb: 'Secure backend systems, API integrations, deployment and scalable infrastructure.',
    to: '/services/cloud-devops',
  },
];

const FOUR_WAYS: { title: string; blurb: string }[] = [
  {
    title: 'Technology built around your business',
    blurb: "We don't force your business into a predefined software package. We understand your requirements and develop solutions around your actual workflows.",
  },
  {
    title: 'From business idea to working product',
    blurb: 'Whether you need a website, an internal management system or a complete SaaS platform, we help transform your requirements into a functional digital product.',
  },
  {
    title: 'Automation that reduces repetitive work',
    blurb: 'Connect your business processes with AI, intelligent workflows, chatbots and third-party integrations to improve productivity.',
  },
  {
    title: 'Support beyond development',
    blurb: "Our involvement doesn't end when your application goes live. We can help with improvements, maintenance, performance optimisation and future expansion.",
  },
];

const COMPARISON: { matter: string; approach: string }[] = [
  { matter: 'Understanding requirements', approach: 'Business-focused discovery and planning' },
  { matter: 'Development approach', approach: 'Custom-built, scalable solutions' },
  { matter: 'Technology', approach: 'Modern frameworks, cloud and AI' },
  { matter: 'Communication', approach: 'Transparent project discussions' },
  { matter: 'Flexibility', approach: 'Solutions designed around your needs' },
  { matter: 'Long-term support', approach: 'Maintenance and continuous improvements' },
  { matter: 'Ownership', approach: 'Clear project handover and ownership terms' },
];

const PROCESS: { title: string; blurb: string }[] = [
  {
    title: 'Discovery & Requirement Analysis',
    blurb: 'We discuss your business goals, challenges, users and expected functionality.',
  },
  {
    title: 'Planning & UI/UX Design',
    blurb: 'We define the project scope, technology stack, architecture and user experience.',
  },
  {
    title: 'Development & Integration',
    blurb: 'Our developers build the application and integrate the required APIs, databases and services.',
  },
  {
    title: 'Testing & Quality Assurance',
    blurb: 'We test functionality, responsiveness, performance and security before deployment.',
  },
  { title: 'Deployment & Launch', blurb: 'Your solution is deployed and configured for real-world use.' },
  {
    title: 'Maintenance & Continuous Improvement',
    blurb: 'We provide ongoing improvements and technical assistance as your requirements evolve.',
  },
];

/* --------------------------- shared pieces --------------------------- */

const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-block rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-700 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-300">
    {children}
  </span>
);

const BtnPrimary: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <Link
    to={to}
    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition hover:brightness-110 active:scale-[0.98]"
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
    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
  >
    <MessageCircle className="h-4 w-4" aria-hidden="true" />
    {children}
  </a>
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
    <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white lg:text-4xl">
      {title}
    </h2>
    {intro && (
      <p className="mt-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">{intro}</p>
    )}
  </motion.div>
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

/* ------------------------------------------------------------------ */

const CityLanding: React.FC = () => {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/software-company-in-+|\/+$/g, '');
  const data = cityBySlug(slug);

  // Routes are explicit, so this should never happen — but never let an
  // unknown path index a half-built page.
  if (!data) {
    return (
      <>
        <Helmet>
          <meta name="robots" content="noindex, follow" />
          <title>City not found | SoSapient</title>
        </Helmet>
        <div className="flex min-h-[50vh] flex-col items-center justify-center px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">City page not found</h1>
          <Link to="/contact" className="mt-4 text-primary-600 hover:underline">
            Contact SoSapient
          </Link>
        </div>
      </>
    );
  }

  const canonical = `${siteUrl()}/software-company-in-${data.slug}`;
  const title = cityMetaTitle(data);
  const description = cityMetaDescription(data);
  const intro = cityIntro(data);
  const faqs = cityFaqs(data.name);
  const industries = data.industries.map((k) => ({ key: k, ...INDUSTRY_POOL[k] }));
  const linkedServices = SERVICES.filter((s) => s.to?.startsWith('/services/'));

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={cityKeywords(data)} />
        <link rel="canonical" href={canonical} />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:site_name" content="SoSapient" />
        <meta property="og:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
        <meta property="og:image:alt" content={`SoSapient — Software company serving ${data.name}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content="https://sosapient.in/og/og-cover-1200x630.png" />

        {linkedServices.map((s) => (
          <script key={s.title} type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: `${s.title} in ${data.name}`,
              description: s.blurb,
              url: `${siteUrl()}${s.to}`,
              provider: { '@type': 'Organization', name: 'SoSapient', url: siteUrl() },
              serviceType: s.title,
              areaServed: `${data.name}, ${data.region}`,
            })}
          </script>
        ))}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl()}/` },
              { '@type': 'ListItem', position: 2, name: 'India', item: `${siteUrl()}/india` },
              { '@type': 'ListItem', position: 3, name: data.name, item: canonical },
            ],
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
        {/* AEO: how-to markup mirrors the visible #process section. */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: `How SoSapient builds software for ${data.name} businesses`,
            description:
              'The six-step development process SoSapient follows when building software for businesses in ' +
              data.name +
              ' — from discovery to ongoing improvement.',
            url: canonical,
            step: PROCESS.map((s, i) => ({
              '@type': 'HowToStep',
              position: i + 1,
              name: s.title,
              text: s.blurb,
            })),
          })}
        </script>
      </Helmet>

      {/* ============ Hero ============ */}
      <section className="relative overflow-hidden bg-secondary-900 text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-[0.10]"
            style={{
              backgroundImage: 'radial-gradient(rgba(183,163,215,0.9) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />
          <div className="absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-primary-600/30 blur-3xl" />
          <div className="absolute -bottom-32 right-1/4 h-80 w-80 rounded-full bg-secondary-500/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-violet-200">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {data.name} · {data.region}
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight lg:text-5xl">{data.headline}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-300">{intro[0]}</p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-400">{intro[1]}</p>

            <div className="mt-8 flex flex-wrap gap-4">
              <BtnPrimary to="/contact">Get a Free Estimate</BtnPrimary>
              <BtnWhatsApp>Chat on WhatsApp</BtnWhatsApp>
            </div>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {[
                'Custom-Built Digital Solutions',
                'AI & Business Automation',
                'End-to-End Development',
                'Serving Businesses Across India',
              ].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-sm text-gray-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary-400" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>

            <p className="mt-10 border-t border-white/10 pt-6 text-sm text-gray-400">
              A Ujjain-based technology company serving businesses in {data.name}, {data.region} and
              clients worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ============ Local context + four ways ============ */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow={`Technology for ${data.name}`}
            title={`Helping ${data.name} Businesses Run Smarter.`}
            intro={`Businesses in ${data.name} face the same pressure as everywhere else: customers expect faster service, owners need real-time information, and teams want connected workflows instead of disconnected spreadsheets. This is where the right technology makes a difference.`}
          />

          <h3 className="mx-auto mt-14 max-w-3xl text-center text-xl font-semibold text-gray-900 dark:text-white">
            Four ways SoSapient helps businesses move forward
          </h3>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {FOUR_WAYS.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
                className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800/60"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h4 className="text-base font-semibold text-gray-900 dark:text-white">{w.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {w.blurb}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Industries ============ */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Industries We Serve"
            title={`Technology Solutions for the Businesses of ${data.name}.`}
            intro="Every industry has different operational challenges. We develop industry-focused solutions that address these practical business requirements."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => (
              <motion.div
                key={ind.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800/60"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                  <ind.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">
                  {ind.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {ind.blurb}
                </p>
                <p className="mt-3 border-t border-gray-100 pt-3 text-xs text-gray-500 dark:border-gray-800 dark:text-gray-400">
                  <span className="font-semibold text-gray-600 dark:text-gray-300">Solutions:</span>{' '}
                  {ind.solutions}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Why SoSapient ============ */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Why Choose SoSapient?"
            title="More Than a Development Team. A Technology Partner for Your Growth."
            intro="Choosing a software development company is not just about finding developers. It's about finding a team that understands your business objectives, communicates clearly and delivers solutions that remain useful as your business grows."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-800/60">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">What matters and SoSapient's approach</caption>
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
                    <th scope="col" className="px-5 py-3 font-semibold text-gray-900 dark:text-white">
                      What matters
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold text-gray-900 dark:text-white">
                      SoSapient's approach
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row) => (
                    <tr
                      key={row.matter}
                      className="border-b border-gray-50 last:border-0 dark:border-gray-800/60"
                    >
                      <th scope="row" className="px-5 py-3 font-medium text-gray-600 dark:text-gray-300">
                        {row.matter}
                      </th>
                      <td className="px-5 py-3 text-gray-800 dark:text-gray-200">{row.approach}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid content-start gap-4">
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                Our development philosophy
              </h3>
              {[
                {
                  title: 'Understand before building',
                  blurb: 'We first understand the problem, business model and expected outcome.',
                },
                {
                  title: 'Build for real-world usage',
                  blurb: 'We prioritise usability, security, performance and maintainability.',
                },
                {
                  title: 'Keep you involved',
                  blurb: 'Regular updates and milestone-based discussions keep projects transparent.',
                },
                {
                  title: 'Think beyond launch',
                  blurb: 'We consider future integrations, scalability and improvements from the beginning.',
                },
              ].map((p) => (
                <div
                  key={p.title}
                  className="rounded-xl border border-gray-100 bg-white p-5 dark:border-gray-800 dark:bg-gray-800/60"
                >
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{p.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {p.blurb}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ Services ============ */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Our Services"
            title="Everything Your Business Needs to Build, Launch and Scale."
            intro={`From a professional business website to a complex enterprise application, SoSapient provides technology services under one roof for businesses in ${data.name}.`}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((svc, i) => {
              const inner = (
                <>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                    <svc.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {svc.blurb}
                  </p>
                  {svc.to && (
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary-600 dark:text-primary-400">
                      Learn more <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  )}
                </>
              );
              const cls =
                'block rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-800/60';
              return (
                <motion.div
                  key={svc.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
                >
                  {svc.to ? (
                    <Link to={svc.to} className={cls}>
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

      {/* ============ Process ============ */}
      <section id="process" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Our Development Process"
            title="A Clear Process. Better Collaboration. Reliable Results."
            intro="A successful software project starts with a clear understanding of what needs to be built. Our development approach keeps every stage organised, transparent and focused on business outcomes."
          />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800/60"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-secondary-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {step.blurb}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="FAQs"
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

      {/* ============ Final CTA ============ */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-700 py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-violet-200">
              Let's work together
            </span>
            <h2 className="mt-3 text-3xl font-bold lg:text-4xl">
              Have a Business Idea? Let's Turn It Into Reality.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-violet-100">
              Whether you need a website, custom software, mobile application, AI solution or a
              complete digital marketing strategy, SoSapient is ready to help businesses in{' '}
              {data.name}. Share your requirements and get a practical approach with a clear scope,
              estimated timeline and cost.
            </p>
            <ul className="mx-auto mt-8 grid max-w-3xl gap-3 text-sm sm:grid-cols-2">
              {[
                'Free initial project consultation',
                'Transparent project estimates',
                'Direct communication with our team',
                'NDA and code ownership options',
              ].map((perk) => (
                <li key={perk} className="flex items-center justify-center gap-2 text-violet-100">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {perk}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-primary-700 shadow-lg transition hover:bg-gray-100 active:scale-[0.98]"
              >
                Get a Free Estimate
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Our Team
              </a>
            </div>
            <p className="mt-8 text-sm text-violet-200">
              Serving {data.name} and businesses worldwide · Head office in Ujjain, Madhya Pradesh ·{' '}
              <Link to="/india" className="font-semibold underline underline-offset-2 hover:text-white">
                View our India page
              </Link>
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default CityLanding;
