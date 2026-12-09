import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Code2,
  CreditCard,
  Factory,
  Gauge,
  GraduationCap,
  Hotel,
  Languages,
  MapPin,
  MessageCircle,
  Megaphone,
  Search,
  Share2,
  Smartphone,
  Sprout,
  Stethoscope,
  Store,
  Truck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { siteUrl } from '../utils/blog';

/**
 * Bespoke city landing page for Ujjain — sosapient.in/software-company-in-ujjain
 *
 * FACTS — never contradict these (see also src/data/locations.ts):
 *   - Ujjain is the ONLY office (HQ), Anand Nagar, Vasant Vihar, 456010.
 *   - Indore, Bhopal and every other city on this page are service areas.
 *   - No invented numbers, awards, ratings, clients, reviews or statistics.
 * Route is declared explicitly in App.tsx (no catch-all) and registered in
 * scripts/lib/routes.mjs for the sitemap + prerender.
 */

const CANONICAL = `${siteUrl()}/software-company-in-ujjain`;
const WHATSAPP = 'https://wa.me/919685533878';

const TITLE = 'Software Company in Ujjain | Website, AI & App Development – SoSapient';
const DESCRIPTION =
  'Looking for a software company in Ujjain? SoSapient offers website development, custom software, mobile apps, AI automation, SEO and digital marketing services for businesses.';

const KEYWORDS = [
  'Software Company in Ujjain',
  'Software development company in Ujjain',
  'Website development company in Ujjain',
  'Web development Ujjain',
  'Mobile app development Ujjain',
  'AI development company Ujjain',
  'Digital marketing company Ujjain',
  'SEO company Ujjain',
  'Hire developers Ujjain',
  'Custom software development Ujjain',
  'IT company in Ujjain',
].join(', ');

const TRUST = [
  'Custom-Built Digital Solutions',
  'AI & Business Automation',
  'End-to-End Development',
  'Serving Businesses Across India',
];

const LANDSCAPE: { title: string; blurb: string }[] = [
  {
    title: 'Tourism & Hospitality',
    blurb: 'Online reservations, hotel websites, visitor management and digital payments.',
  },
  {
    title: 'Retail & Trading',
    blurb: 'Inventory management, billing software, POS systems and e-commerce.',
  },
  {
    title: 'Education',
    blurb: 'Admission portals, LMS platforms, online assessments and student management.',
  },
  {
    title: 'Healthcare',
    blurb: 'Appointment booking, clinic management and patient portals.',
  },
  {
    title: 'Agriculture',
    blurb: 'Trading platforms, inventory systems and business automation.',
  },
];

const INDUSTRIES: { icon: LucideIcon; name: string; blurb: string }[] = [
  {
    icon: Hotel,
    name: 'Hotels, Resorts & Hospitality',
    blurb: 'Hotel websites, room booking systems, reservation management, payment integration and guest communication automation.',
  },
  {
    icon: Store,
    name: 'Retail, Shops & E-commerce',
    blurb: 'Online stores, inventory management, billing software, POS systems and customer management solutions.',
  },
  {
    icon: GraduationCap,
    name: 'Schools, Colleges & Coaching Institutes',
    blurb: 'Education portals, admission management, LMS platforms, student dashboards and online examination systems.',
  },
  {
    icon: Stethoscope,
    name: 'Healthcare & Medical Services',
    blurb: 'Clinic management, appointment scheduling, patient portals, hospital websites and healthcare automation.',
  },
  {
    icon: Sprout,
    name: 'Agriculture & Mandi Businesses',
    blurb: 'Trading applications, stock management, business dashboards, supplier management and digital platforms.',
  },
  {
    icon: Factory,
    name: 'Manufacturing & Industries',
    blurb: 'ERP systems, production tracking, employee management, supply chain solutions and operational automation.',
  },
  {
    icon: Building2,
    name: 'Real Estate & Property Businesses',
    blurb: 'Property listing portals, lead management CRM, project websites and customer enquiry automation.',
  },
  {
    icon: Truck,
    name: 'Logistics & Transportation',
    blurb: 'Fleet management, tracking dashboards, logistics software and delivery management platforms.',
  },
];

const SIMHASTHA_NEEDS: { icon: LucideIcon; title: string; blurb: string }[] = [
  { icon: CalendarCheck, title: 'Online Booking Systems', blurb: 'Manage hotel rooms, travel services and reservations with live availability.' },
  { icon: MessageCircle, title: 'WhatsApp Automation', blurb: 'Automated confirmations, reminders, enquiries and customer support.' },
  { icon: CreditCard, title: 'Digital Payments', blurb: 'Secure UPI, card and online payment integration.' },
  { icon: Languages, title: 'Hindi & English Support', blurb: 'Make your business accessible to visitors from different regions.' },
  { icon: Gauge, title: 'High-Traffic Infrastructure', blurb: 'Scalable architecture, performance optimization and load testing.' },
  { icon: Search, title: 'Google Visibility', blurb: 'Local SEO, Google Business Profile and tourism-related search visibility.' },
];

const NEARBY = [
  'Ujjain',
  'Dewas',
  'Nagda',
  'Shajapur',
  'Mahidpur',
  'Badnagar',
  'Tarana',
  'Ratlam',
  'Indore',
  'Bhopal',
];

/** Core services. `to` is set only where a real /services/* page exists. */
const SERVICES: { icon: LucideIcon; title: string; blurb: string; to?: string }[] = [
  {
    icon: Code2,
    title: 'Website Development Company in Ujjain',
    blurb: 'Professional business websites, corporate portals, e-commerce platforms, landing pages and custom web applications designed for performance and conversions.',
    to: '/services/frontend-development',
  },
  {
    icon: Building2,
    title: 'Custom Software Development in Ujjain',
    blurb: 'Business management software, CRM, ERP, SaaS applications, enterprise portals and industry-specific software solutions.',
    to: '/services/business-solutions',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development in Ujjain',
    blurb: 'Android and iOS applications, customer apps, business applications and scalable mobile experiences.',
    to: '/services/mobile-development',
  },
  {
    icon: MessageCircle,
    title: 'AI Development & Automation in Ujjain',
    blurb: 'AI chatbots, LLM integration, intelligent workflows, RAG-based applications and business process automation.',
    to: '/services/ai-development',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing Company in Ujjain',
    blurb: 'Search engine optimization, online advertising, lead generation, content marketing and performance marketing.',
    to: '/services/digital-marketing',
  },
  {
    icon: Share2,
    title: 'Social Media Management Company in Ujjain',
    blurb: 'Social media strategy, creative content, account management, brand building and audience engagement.',
    to: '/services/social-media-promotion',
  },
  {
    icon: Users,
    title: 'Influencer Marketing Company in Ujjain',
    blurb: 'Influencer collaborations, campaign planning, brand promotions and creator partnerships.',
    to: '/services/promotion',
  },
  {
    icon: Users,
    title: 'Hire Dedicated Developers in Ujjain',
    blurb: 'Access skilled frontend, backend, full-stack and mobile application developers for your projects.',
  },
  {
    icon: Store,
    title: 'E-commerce Development in Ujjain',
    blurb: 'Online shopping websites, product catalogues, payment gateways, order management and marketplace development.',
  },
  {
    icon: Search,
    title: 'SEO & Local Business Optimization in Ujjain',
    blurb: 'Local SEO strategies, Google Business Profile optimization, technical SEO and organic search growth.',
    to: '/services/digital-marketing',
  },
];

const MORE_SERVICES: { label: string; to?: string }[] = [
  { label: 'UI/UX Design & Prototyping', to: '/services/ui-ux-design' },
  { label: 'API Development & Integration', to: '/services/backend-development' },
  { label: 'Cloud Solutions & Deployment', to: '/services/cloud-devops' },
  { label: 'Website Maintenance & Support' },
  { label: 'CRM & ERP Implementation', to: '/services/erp-development' },
  { label: 'WhatsApp Business Automation', to: '/services/ai-automations' },
  { label: 'Business Process Automation', to: '/services/ai-automations' },
  { label: 'Software Testing & Quality Assurance', to: '/services/security-testing' },
];

const ADVANTAGES: { title: string; blurb: string }[] = [
  {
    title: 'Business-First Approach',
    blurb: 'We understand your business challenges and build solutions around your actual requirements.',
  },
  {
    title: 'Complete Digital Solutions',
    blurb: 'One technology partner for software, websites, mobile apps, AI and marketing.',
  },
  {
    title: 'Modern Technologies',
    blurb: 'We leverage modern frameworks, cloud technologies and AI-powered tools.',
  },
  {
    title: 'Transparent Collaboration',
    blurb: 'Clear communication, defined milestones and regular project updates.',
  },
  {
    title: 'Scalable Development',
    blurb: 'Solutions designed to support your business as its requirements grow.',
  },
  {
    title: 'Ongoing Support',
    blurb: 'Assistance with maintenance, improvements and technical requirements.',
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'Which software development company in Ujjain should I hire?',
    a: 'That depends on your requirements. SoSapient provides custom software development, website development, mobile applications, AI integration and business automation services, focusing on understanding individual business requirements and delivering practical, scalable technology solutions.',
  },
  {
    q: 'Does SoSapient provide website development services in Ujjain?',
    a: 'Yes. We develop business websites, corporate websites, e-commerce stores, landing pages, web portals and custom web applications. Our websites are designed to be responsive, user-friendly, SEO-friendly and performance-focused.',
  },
  {
    q: 'How much does it cost to develop a website in Ujjain?',
    a: 'Website development costs depend on the design, number of pages, features, integrations and complexity. A basic business website generally costs less than a custom portal or e-commerce platform. Contact our team for a project-specific estimate.',
  },
  {
    q: 'Does SoSapient develop custom business management software?',
    a: 'Yes. We develop customized CRM, ERP, HRMS, inventory management, billing, customer management and other business software according to your operational requirements.',
  },
  {
    q: 'Can I hire dedicated developers from SoSapient?',
    a: 'Yes. Businesses can hire dedicated frontend, backend, full-stack and mobile application developers. We can discuss your technology stack, project duration and engagement requirements.',
  },
  {
    q: 'Does SoSapient offer AI development and automation services?',
    a: 'Yes. Our AI services include intelligent chatbots, LLM integration, RAG applications, AI-powered business tools, API integrations and workflow automation.',
  },
  {
    q: 'Does SoSapient provide digital marketing services in Ujjain?',
    a: 'Yes. We offer SEO, local SEO, social media management, influencer marketing, content marketing, online advertising and lead generation services.',
  },
  {
    q: 'Can you develop booking software for hotels and businesses before Simhastha 2028?',
    a: 'Yes. We can build online booking platforms with reservation management, live availability, payment integration, WhatsApp notifications and scalable infrastructure to support increased customer demand.',
  },
  {
    q: 'Does SoSapient work with businesses outside Ujjain?',
    a: 'Yes. We work with businesses in Dewas, Indore, Ratlam, Bhopal, Nagda, Shajapur and other locations. We also collaborate remotely with clients across India and internationally.',
  },
  {
    q: 'How can I start a project with SoSapient?',
    a: 'Simply contact us through our website, email or WhatsApp. Share your idea or business requirements, and our team will discuss the scope, estimated timeline, technology approach and budget.',
  },
];

/* ------------------------------------------------------------------ */
/* Small shared pieces                                                 */
/* ------------------------------------------------------------------ */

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

const UjjainLanding: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="keywords" content={KEYWORDS} />
        <link rel="canonical" href={CANONICAL} />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:site_name" content="SoSapient" />
        <meta property="og:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
        <meta property="og:image:alt" content="SoSapient — Software company in Ujjain" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content="https://sosapient.in/og/og-cover-1200x630.png" />

        {/* Service nodes for the linked services — same shape as LocationPage. */}
        {SERVICES.filter((s) => s.to?.startsWith('/services/')).map((s) => (
          <script key={s.title} type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: `${s.title.replace(' in Ujjain', '')} in Ujjain`,
              description: s.blurb,
              url: `${siteUrl()}${s.to}`,
              provider: { '@type': 'Organization', name: 'SoSapient', url: siteUrl() },
              serviceType: s.title.replace(' in Ujjain', ''),
              areaServed: 'Ujjain, Madhya Pradesh, India',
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
              { '@type': 'ListItem', position: 3, name: 'Ujjain', item: CANONICAL },
            ],
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          })}
        </script>
      </Helmet>

      {/* ============ 1. Hero ============ */}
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
              Technology Partner for Ujjain, Madhya Pradesh
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight lg:text-5xl">
              Building Digital Experiences for Businesses in Ujjain.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-300">
              From ambitious startups to established businesses, SoSapient helps Ujjain
              organizations grow with modern websites, custom software, mobile applications,
              AI-powered solutions and digital marketing.
            </p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-400">
              We combine technology, creativity and business understanding to turn your ideas
              into practical digital solutions. Whether you want to take your business online,
              automate daily operations or reach more customers, we help you move forward.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <BtnPrimary to="/contact">Get a Free Estimate</BtnPrimary>
              <BtnWhatsApp>Chat on WhatsApp</BtnWhatsApp>
            </div>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {TRUST.map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-sm text-gray-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary-400" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>

            <p className="mt-10 border-t border-white/10 pt-6 text-sm text-gray-400">
              Proudly connecting with businesses in Ujjain and across Madhya Pradesh.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ============ 2. Why Ujjain ============ */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Our Connection With Ujjain"
            title={
              <>
                Technology Meets Tradition in the City of Mahakal.
              </>
            }
            intro="Ujjain is more than a historic and spiritual destination. It is a growing business ecosystem with opportunities across tourism, hospitality, education, healthcare, retail, agriculture and emerging industries."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-10 grid gap-8 lg:grid-cols-2"
          >
            <div className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Understanding Ujjain's Business Landscape
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                Ujjain has a unique economic identity. Its business activities are influenced by
                religious tourism, educational institutions, local markets, agricultural trade and
                industrial development. This creates different digital requirements:
              </p>
              <ul className="mt-5 space-y-3">
                {LANDSCAPE.map((item) => (
                  <li key={item.title} className="flex gap-3 text-sm">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary-600"
                      aria-hidden="true"
                    />
                    <span className="text-gray-700 dark:text-gray-300">
                      <strong className="font-semibold text-gray-900 dark:text-white">
                        {item.title}:
                      </strong>{' '}
                      {item.blurb}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-gradient-to-br from-primary-50 to-secondary-50 p-7 dark:border-gray-800 dark:from-primary-900/20 dark:to-secondary-900/20">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Local Understanding. Global Technology.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  At SoSapient, we believe businesses in Ujjain deserve access to the same quality
                  of technology and digital innovation available in India's biggest technology hubs.
                  We combine practical business knowledge with modern development practices to build
                  solutions that work in real business environments.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  From a simple business website to a complete AI-powered enterprise platform, our
                  focus remains the same: helping businesses operate smarter, serve customers better
                  and grow sustainably — so local businesses can compete beyond geographical
                  boundaries.
                </p>
              </div>
              <p className="mt-6 text-sm font-medium text-primary-700 dark:text-primary-300">
                Have a business idea in Ujjain?{' '}
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 underline hover:text-primary-900 dark:hover:text-white"
                >
                  Let's discuss it <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ 3. Industries ============ */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Industries We Empower"
            title="Digital Solutions for Every Growing Business in Ujjain."
            intro="Every industry has different challenges. We build technology around your business model, helping you simplify operations, improve customer experiences and unlock new growth opportunities."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind, i) => (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-800/60"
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
              </motion.div>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-gray-600 dark:text-gray-300">
            Don't see your industry?{' '}
            <Link to="/contact" className="font-medium text-primary-600 hover:underline">
              We build custom solutions for unique business requirements too.
            </Link>
          </p>
        </div>
      </section>

      {/* ============ 4. Simhastha 2028 ============ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary-900 via-primary-900 to-secondary-900 py-20 text-white">
        <div className="pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)', backgroundSize: '26px 26px' }} />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Prepare Your Business for a Historic Opportunity"
            title="Simhastha 2028 Is Approaching. Is Your Business Digitally Ready?"
            intro="Simhastha 2028 will bring an extraordinary opportunity for Ujjain's hospitality, tourism, transportation, food, retail and service businesses. With visitors expected from across India and around the world, businesses need digital platforms that can manage enquiries, bookings, payments and customer communication efficiently."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SIMHASTHA_NEEDS.map((need, i) => (
              <motion.div
                key={need.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.07 }}
                className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <need.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold">{need.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{need.blurb}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-white/15 bg-white/5 p-7 text-center">
            <h3 className="text-xl font-semibold sm:text-2xl">
              Get Your Business Simhastha-Ready
            </h3>
            <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-gray-300">
              Whether you operate a hotel, dharamshala, restaurant, travel agency, retail store or
              local service business, SoSapient can help you prepare with scalable websites,
              booking platforms, mobile applications and intelligent automation — before the rush
              begins.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <BtnPrimary to="/contact">Prepare My Business</BtnPrimary>
              <BtnWhatsApp>Talk to Our Team</BtnWhatsApp>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 5. Serving Ujjain & nearby ============ */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Our Service Locations"
            title="Your Local Technology Partner Across the Ujjain Region."
            intro="Our digital services extend beyond Ujjain. We work with businesses, entrepreneurs and organizations across nearby cities and commercial centres in Madhya Pradesh — whether you are launching a new business, modernizing existing operations or looking for a technology partner."
          />
          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
            {NEARBY.map((city) => (
              <li
                key={city}
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
              >
                {city}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
            Working with clients locally, remotely and across India.
          </p>
          <div className="mt-8 text-center">
            <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
              Need a Technology Partner in Your City? We provide website development, software
              engineering, AI integration, digital marketing and business automation services
              throughout Madhya Pradesh.
            </p>
            <BtnPrimary to="/contact">Discuss Your Project</BtnPrimary>
          </div>
        </div>
      </section>

      {/* ============ 6. Services ============ */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="What We Do"
            title="Everything Your Business Needs to Grow Digitally."
            intro="From establishing your online presence to developing complex business applications, SoSapient offers a complete range of technology and digital growth services in Ujjain."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                  transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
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

          <div className="mt-12 rounded-2xl border border-gray-100 bg-white p-7 dark:border-gray-800 dark:bg-gray-800/60">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">
              More Technology & Digital Services
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {MORE_SERVICES.map((s) => (
                <li key={s.label}>
                  {s.to ? (
                    <Link
                      to={s.to}
                      className="block rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-medium text-gray-700 transition hover:border-primary-300 hover:text-primary-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-primary-700 dark:hover:text-primary-300"
                    >
                      {s.label}
                    </Link>
                  ) : (
                    <span className="block rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-medium text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300">
                      {s.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ 7. Why SoSapient ============ */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="The SoSapient Advantage"
            title="More Than a Development Company. Your Technology Growth Partner."
            intro="Choosing the right technology partner can make a significant difference to your business. At SoSapient, we focus on understanding your goals before recommending technology."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGES.map((adv, i) => (
              <motion.div
                key={adv.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800/60"
              >
                <CheckCircle2 className="h-6 w-6 text-primary-600" aria-hidden="true" />
                <h3 className="mt-4 text-base font-semibold text-gray-900 dark:text-white">
                  {adv.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {adv.blurb}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 8. FAQ ============ */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="FAQs"
            title="Software & Digital Services in Ujjain – Your Questions Answered."
            intro="Find answers to common questions about hiring a software development company, building digital products and choosing the right technology services in Ujjain."
          />
          <div className="mt-10 space-y-3">
            {FAQS.map((f) => (
              <FAQItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ 9. Final CTA ============ */}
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
              complete digital marketing strategy, SoSapient is ready to help. Share your
              requirements with our team and get a practical approach with a clear scope, estimated
              timeline and cost.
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
              Serving Ujjain, Madhya Pradesh and businesses worldwide ·{' '}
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

export default UjjainLanding;
