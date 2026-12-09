import React from 'react';
import { Link } from 'react-router-dom';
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
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  PenTool,
  Rocket,
  Search,
  Smartphone,
  Stethoscope,
  Store,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { siteUrl } from '../utils/blog';

/**
 * Bespoke city landing page for Indore — sosapient.in/software-company-in-indore
 *
 * FACTS — never contradict these (see also src/data/locations.ts):
 *   - SoSapient is HEADQUARTERED IN Ujjain (the only office). Indore is a
 *     SERVICE AREA: businesses are served there, but there is no Indore office.
 *   - No invented numbers, awards, ratings, clients, reviews or statistics.
 * Route is declared explicitly in App.tsx (no catch-all) and registered in
 * scripts/lib/routes.mjs for the sitemap + prerender.
 */

const CANONICAL = `${siteUrl()}/software-company-in-indore`;
const WHATSAPP = 'https://wa.me/919685533878';

const TITLE = 'Software Development Company in Indore | SoSapient';
const DESCRIPTION =
  'Looking for a software development company in Indore? SoSapient builds custom software, web and mobile apps, ERP, CRM and AI-powered business solutions for growing businesses.';

const KEYWORDS = [
  'Software Development Company in Indore',
  'IT Company in Indore',
  'Web Development Company in Indore',
  'Custom Software Development Indore',
  'AI Development Company in Indore',
  'ERP Software Company in Indore',
  'Mobile App Development Indore',
  'Digital Marketing Company in Indore',
].join(', ');

const HERO_STATS: { value: string; label: string; sub: string }[] = [
  { value: '360°', label: 'Technology Services', sub: 'From planning to deployment' },
  { value: 'AI + IT', label: 'Modern Solutions', sub: 'Intelligent digital transformation' },
  { value: '100%', label: 'Custom Development', sub: 'Solutions aligned with your needs' },
  { value: 'End-to-End', label: 'Project Support', sub: 'Development, launch and maintenance' },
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

const INDUSTRIES: { icon: LucideIcon; name: string; blurb: string; solutions: string }[] = [
  {
    icon: Factory,
    name: 'Manufacturing & Industrial Businesses',
    blurb: 'Production tracking, inventory management, quality control and workflow automation.',
    solutions: 'Manufacturing ERP, Inventory Systems, Production Dashboards',
  },
  {
    icon: Store,
    name: 'Wholesale, Retail & Distribution',
    blurb: 'Manage products, orders, suppliers, stock, billing and customer relationships through integrated systems.',
    solutions: 'Retail ERP, POS Software, Order Management, CRM',
  },
  {
    icon: GraduationCap,
    name: 'Education & Coaching Institutes',
    blurb: 'Simplify admissions, student records, attendance, examinations, fees and parent communication.',
    solutions: 'School ERP, Coaching Management, LMS, Online Examination',
  },
  {
    icon: Building2,
    name: 'Real Estate & Construction',
    blurb: 'Organise property listings, enquiries, site visits, customer follow-ups and project progress.',
    solutions: 'Real Estate CRM, Property Portals, Lead Management',
  },
  {
    icon: Stethoscope,
    name: 'Healthcare & Diagnostics',
    blurb: 'Improve appointment scheduling, patient management, digital records and administrative workflows.',
    solutions: 'Hospital Management, Healthcare Apps, Appointment Systems',
  },
  {
    icon: Rocket,
    name: 'Startups & Technology Companies',
    blurb: 'Turn innovative ideas into scalable digital products with modern architecture and intelligent features.',
    solutions: 'SaaS Development, MVP Development, AI Applications, Web Platforms',
  },
  {
    icon: Calculator,
    name: 'Finance & Professional Services',
    blurb: 'Streamline client onboarding, document management, internal processes and reporting.',
    solutions: 'CRM, Business Automation, Custom Portals, Reporting Systems',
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

const PHILOSOPHY: { title: string; blurb: string }[] = [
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
];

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

const STARTUP_STEPS: { title: string; blurb: string }[] = [
  { title: 'MVP Planning', blurb: 'Identify essential features and define a realistic product scope.' },
  { title: 'UI/UX Design', blurb: 'Create interactive designs before development begins.' },
  { title: 'Product Development', blurb: 'Build functional web applications and mobile products.' },
  { title: 'AI Integration', blurb: 'Add intelligent features, chatbots and automation where useful.' },
  { title: 'Payment & API Integration', blurb: 'Connect payment gateways and third-party platforms.' },
  { title: 'Launch & Scaling', blurb: 'Deploy your product and prepare for future growth.' },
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
  {
    title: 'Deployment & Launch',
    blurb: 'Your solution is deployed and configured for real-world use.',
  },
  {
    title: 'Maintenance & Continuous Improvement',
    blurb: 'We provide ongoing improvements and technical assistance as your requirements evolve.',
  },
];

/** Keyword landing links — `to` only where a real page exists; rest are plain. */
const MORE_LINKS: { label: string; to?: string }[] = [
  { label: 'Software Development Company in Indore' },
  { label: 'Web Development Company in Indore', to: '/services/frontend-development' },
  { label: 'Website Design Company in Indore', to: '/services/ui-ux-design' },
  { label: 'Mobile App Development Company in Indore', to: '/services/mobile-development' },
  { label: 'AI Development Company in Indore', to: '/services/ai-development' },
  { label: 'Artificial Intelligence Solutions in Indore', to: '/services/ai-solutions' },
  { label: 'ERP Software Development in Indore', to: '/services/erp-development' },
  { label: 'CRM Software Development in Indore', to: '/services/custom-crm-development' },
  { label: 'Digital Marketing Company in Indore', to: '/services/digital-marketing' },
  { label: 'SEO Company in Indore', to: '/services/digital-marketing' },
  { label: 'Social Media Marketing Company in Indore', to: '/services/social-media-promotion' },
  { label: 'E-commerce Website Development in Indore' },
  { label: 'SaaS Application Development in Indore', to: '/services/saas-product-development' },
  { label: 'Hire Dedicated Developers in Indore' },
  { label: 'IT Consulting Services in Indore' },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'Which is a good software development company in Indore for custom business solutions?',
    a: 'SoSapient provides custom software development, web applications, mobile apps, ERP, CRM and AI-powered solutions for businesses in Indore. We focus on understanding individual business requirements and building technology that supports long-term growth.',
  },
  {
    q: 'What services does SoSapient offer in Indore?',
    a: 'Our services include custom software development, website development, mobile app development, AI and generative AI solutions, ERP and CRM systems, SaaS development, business automation, cloud solutions and digital marketing.',
  },
  {
    q: 'How much does custom software development cost in Indore?',
    a: 'The cost depends on project complexity, functionality, integrations, design requirements and technology. A basic business application may require a smaller investment, while a complex ERP, CRM or enterprise platform requires a larger development budget. Contact us for a project-specific estimate.',
  },
  {
    q: 'Can you develop customised ERP and CRM software for Indore businesses?',
    a: 'Yes. We develop customised ERP and CRM solutions for businesses that want to manage employees, customers, inventory, sales, accounts, projects and daily operations through a centralised platform.',
  },
  {
    q: 'Does SoSapient provide AI development and chatbot services?',
    a: 'Yes. We work on AI-powered applications, intelligent chatbots, LLM integrations, Retrieval-Augmented Generation (RAG), AI assistants and business process automation.',
  },
  {
    q: 'Can you develop websites and mobile applications for startups?',
    a: 'Yes. We help startups build business websites, MVPs, SaaS platforms and mobile applications. We can assist from initial planning and UI/UX design through development and deployment.',
  },
  {
    q: 'Do you provide services to businesses outside Indore?',
    a: 'Yes. SoSapient works with businesses across Madhya Pradesh, other parts of India and internationally through remote collaboration, from its head office in Ujjain.',
  },
  {
    q: 'How long does it take to develop custom software?',
    a: "Development time depends on the project's size and requirements. A smaller application may take a few weeks, whereas a feature-rich business management system or enterprise application may require several months.",
  },
  {
    q: 'Will I own the software developed by SoSapient?',
    a: 'Project ownership, source-code access, intellectual property rights and handover arrangements are defined in the project agreement. We aim to provide clear ownership and documentation terms for every engagement.',
  },
  {
    q: 'How can I get started with SoSapient in Indore?',
    a: 'You can contact our team through our website, WhatsApp or email. Share your business requirements, and we will discuss the scope, suitable technologies, estimated timeline and next steps.',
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

const IndoreLanding: React.FC = () => {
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
        <meta property="og:image:alt" content="SoSapient — Software development company in Indore" />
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
              name: `${s.title} in Indore`,
              description: s.blurb,
              url: `${siteUrl()}${s.to}`,
              provider: { '@type': 'Organization', name: 'SoSapient', url: siteUrl() },
              serviceType: s.title,
              areaServed: 'Indore, Madhya Pradesh, India',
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
              { '@type': 'ListItem', position: 3, name: 'Indore', item: CANONICAL },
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
        {/* AEO: how-to markup mirrors the visible #process section. */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: 'How SoSapient builds software for Indore businesses',
            description:
              'The six-step development process SoSapient follows when building software for businesses in Indore — from discovery to ongoing improvement.',
            url: CANONICAL,
            step: PROCESS.map((s, i) => ({
              '@type': 'HowToStep',
              position: i + 1,
              name: s.title,
              text: s.blurb,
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
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-violet-200">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Indore · Madhya Pradesh
            </span>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight lg:text-5xl">
              Building Smarter Businesses in Indore Through Technology.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-300">
              Your business deserves more than off-the-shelf software. It deserves technology
              designed around the way you work, grow and serve your customers.
            </p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-400">
              SoSapient is a technology and software development company serving businesses in
              Indore with custom web applications, mobile apps, ERP and CRM systems, AI-powered
              solutions and business automation — whether you're launching a startup, digitising
              operations or upgrading an existing platform.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <BtnPrimary to="/contact">Get a Free Consultation</BtnPrimary>
              <BtnWhatsApp>Discuss Your Project on WhatsApp</BtnWhatsApp>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur"
                >
                  <p className="text-xl font-bold text-white">{s.value}</p>
                  <p className="mt-1 text-sm font-semibold text-violet-200">{s.label}</p>
                  <p className="mt-1 text-xs text-gray-400">{s.sub}</p>
                </div>
              ))}
            </div>

            <p className="mt-10 border-t border-white/10 pt-6 text-sm text-gray-400">
              A Ujjain-based technology company serving businesses in Indore, across Madhya Pradesh
              and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ============ 2. The Indore Business Opportunity ============ */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="The Indore Business Opportunity"
            title="Indore Is Growing. Is Your Business Ready for Its Next Digital Chapter?"
            intro="Indore has evolved into one of Central India's most important commercial, industrial and technology destinations. From established trading businesses and manufacturing units to IT companies, educational institutions and emerging startups, the city offers opportunities across multiple industries."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto mt-8 max-w-3xl space-y-4 text-center text-sm leading-relaxed text-gray-600 dark:text-gray-300"
          >
            <p>
              With developments around Super Corridor, established commercial markets, educational
              hubs and nearby industrial areas such as Pithampur, businesses are increasingly
              looking for smarter ways to manage operations, improve customer experiences and
              compete in a digital-first economy.
            </p>
            <p>
              Customers expect faster services. Business owners need real-time information. Teams
              want connected workflows instead of disconnected spreadsheets and manual processes.
              This is where the right technology makes a difference.
            </p>
          </motion.div>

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
                  <h4 className="text-base font-semibold text-gray-900 dark:text-white">
                    {w.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {w.blurb}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 3. Industries ============ */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Industries We Serve"
            title="Technology Solutions for the Businesses That Keep Indore Moving."
            intro="Every industry has different operational challenges. A manufacturer needs production visibility, a coaching institute needs student management, and a real estate company needs a better way to convert enquiries into customers. We develop industry-focused solutions that address these practical business requirements."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, i) => (
              <motion.div
                key={ind.name}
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

      {/* ============ 4. Why SoSapient ============ */}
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
                      <th
                        scope="row"
                        className="px-5 py-3 font-medium text-gray-600 dark:text-gray-300"
                      >
                        {row.matter}
                      </th>
                      <td className="px-5 py-3 text-gray-800 dark:text-gray-200">{row.approach}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-4">
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                Our development philosophy
              </h3>
              {PHILOSOPHY.map((p) => (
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

      {/* ============ 5. Services ============ */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Our Development Services in Indore"
            title="Everything Your Business Needs to Build, Launch and Scale."
            intro="From a professional business website to a complex enterprise application, SoSapient provides technology services under one roof."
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

      {/* ============ 6. Startups & Entrepreneurs ============ */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Eyebrow>For Indore Startups & Entrepreneurs</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white lg:text-4xl">
                Have an Idea? Let's Turn It Into a Digital Product.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
                Indore's startup ecosystem is creating opportunities for entrepreneurs who want to
                build technology-driven businesses. But turning an idea into a successful product
                requires more than writing code — you need the right product strategy, technical
                architecture, user experience and development roadmap.
              </p>
              <p className="mt-3 text-base leading-relaxed text-gray-600 dark:text-gray-300">
                At SoSapient, we help founders move from concept to launch with practical MVP
                development and scalable technology solutions.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <BtnPrimary to="/contact">Let's Discuss Your Startup Idea</BtnPrimary>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-primary-400 hover:text-primary-700 dark:border-gray-700 dark:text-gray-200 dark:hover:border-primary-600 dark:hover:text-primary-300"
                >
                  Explore Our Development Process
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl border border-gray-100 bg-gradient-to-br from-primary-50 to-secondary-50 p-7 dark:border-gray-800 dark:from-primary-900/20 dark:to-secondary-900/20"
            >
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                From idea to launch, we help with:
              </h3>
              <ul className="mt-5 space-y-3.5">
                {STARTUP_STEPS.map((s) => (
                  <li key={s.title} className="flex gap-3 text-sm">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary-600"
                      aria-hidden="true"
                    />
                    <span className="text-gray-700 dark:text-gray-300">
                      <strong className="font-semibold text-gray-900 dark:text-white">
                        {s.title}:
                      </strong>{' '}
                      {s.blurb}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ 7. Development Process ============ */}
      <section id="process" className="scroll-mt-20 bg-gray-50 py-20 dark:bg-gray-900">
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

      {/* ============ 8. More digital services ============ */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="More Digital Services in Indore"
            title="Explore Our Complete Range of IT & Digital Solutions."
            intro="Looking for a specific technology or marketing service? Explore our dedicated service pages to understand how SoSapient can help your business."
          />
          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5">
            {MORE_LINKS.map((s) => (
              <li key={s.label}>
                {s.to ? (
                  <Link
                    to={s.to}
                    className="block rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-700 transition hover:border-primary-300 hover:text-primary-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-primary-700 dark:hover:text-primary-300"
                  >
                    {s.label}
                  </Link>
                ) : (
                  <span className="block rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
                    {s.label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ 9. FAQ ============ */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="FAQs"
            title="Software Development Company in Indore – FAQs"
            intro="These FAQs answer common questions from Indore businesses while covering the services, costs and processes behind a typical project."
          />
          <div className="mt-10 space-y-3">
            {FAQS.map((f) => (
              <FAQItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ 10. Final CTA ============ */}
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
              Let's Build Something That Moves Your Business Forward.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-violet-100">
              Have a business challenge, a product idea or an existing system that needs
              improvement? Whether you're a startup founder, manufacturer, established enterprise or
              growing service provider in Indore, SoSapient is ready to help you take the next step.
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-violet-200">
              No complicated technical documentation required. Just tell us what you want to
              achieve, and we'll help you identify the right approach.
            </p>

            <ul className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-violet-100">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Free initial consultation
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Business-focused solutions
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Transparent discussions
              </li>
            </ul>

            <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-2 text-sm text-violet-200 sm:flex-row sm:justify-center sm:gap-6">
              <span className="inline-flex items-center gap-1.5">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                sosapient.in
              </span>
              <a
                href="mailto:admin@sosapient.in"
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                admin@sosapient.in
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Ujjain (HQ) · Serving Indore and beyond
              </span>
              <Link
                to="/india"
                className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-2 transition-opacity hover:opacity-80"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                View our India page
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-primary-700 shadow-lg transition hover:bg-gray-100 active:scale-[0.98]"
              >
                Get a Free Project Estimate
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Connect With Our Team
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default IndoreLanding;
