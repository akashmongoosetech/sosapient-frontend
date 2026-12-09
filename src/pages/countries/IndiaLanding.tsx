import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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
  FileText,
  Globe,
  GraduationCap,
  IndianRupee,
  Landmark,
  Languages,
  Layers,
  MapPin,
  MessageCircle,
  MessageSquare,
  Package,
  Receipt,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Stethoscope,
  Target,
  Truck,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { siteUrl } from '../../utils/blog';
import SEOSchema from '../../components/seo/SEOSchema';

/**
 * Country landing page for India — /india
 * Directory: src/pages/countries/ (future country pages live alongside this).
 *
 * DESIGN: deliberately different from the city pages — those use a dark hero
 * and dark bands; this page is light/white with subtle purple gradients to
 * read as a national technology brand (per the page brief).
 *
 * FACTS — never contradict these:
 *   - Ujjain, Madhya Pradesh is the only office. This page describes service
 *     delivered nationwide from that head office. No offices elsewhere.
 *   - No invented numbers, awards, ratings, clients or statistics.
 *   - Pricing bands are INDICATIVE planning ranges (visible small print), not
 *     quotations — confirm actual pricing before changing them.
 *   - Case-study slugs come from the CMS (see SECTION12_CASES) — if a case
 *     study is renamed in the admin panel, update the slug here too.
 */

const WHATSAPP = 'https://wa.me/919685533878';
const CANONICAL = `${siteUrl()}/india`;
const TITLE = 'Software Development Company in India | SoSapient';
const DESCRIPTION =
  'SoSapient builds custom software, web and mobile applications, ERP, CRM and AI-powered business solutions for startups and businesses across India.';
const KEYWORDS = [
  'IT Company in India',
  'Custom Software Development India',
  'Web Development Company India',
  'Mobile App Development India',
  'AI Development Company India',
  'ERP Software Development India',
  'SaaS Development Company India',
  'Digital Transformation Services India',
].join(', ');

/* --------------------------- section anchors --------------------------- */

const SECTIONS = [
  { id: 'built-for-india', label: 'Built for India' },
  { id: 'cities', label: 'Cities' },
  { id: 'industries', label: 'Industries' },
  { id: 'services', label: 'Services' },
  { id: 'technology', label: 'Technology' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'why-us', label: 'Why SoSapient' },
  { id: 'process', label: 'Process' },
  { id: 'faq', label: 'FAQs' },
];

/* ------------------------------ content ------------------------------- */

const TRUST = [
  'Headquartered in Madhya Pradesh, India',
  'Serving clients across India and beyond',
  'Custom software, AI and digital solutions',
  'End-to-end development and technical support',
];

const FEATURES: { icon: LucideIcon; title: string; blurb: string }[] = [
  {
    icon: Receipt,
    title: 'GST & Indian Taxation',
    blurb:
      'Develop business systems with GST invoice workflows, CGST, SGST, IGST, HSN/SAC codes and tax reporting requirements.',
  },
  {
    icon: CreditCard,
    title: 'Indian Payment Integrations',
    blurb:
      'Integrate UPI, Razorpay, payment gateways, subscriptions and digital payment workflows based on your business model.',
  },
  {
    icon: Calculator,
    title: 'Accounting & Business Software',
    blurb:
      'Connect applications with accounting and business platforms such as Tally and Zoho Books to reduce manual data entry.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Business Integration',
    blurb:
      'Automate customer notifications, order updates, enquiries, reminders and business communication.',
  },
  {
    icon: Languages,
    title: 'Multilingual User Experiences',
    blurb: 'Build interfaces that can support English, Hindi and other regional languages depending on your users.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Applications',
    blurb:
      'Create responsive, lightweight applications that deliver practical experiences across smartphones, tablets and desktops.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Data Management',
    blurb:
      'Implement role-based access, authentication, data protection and application security according to project requirements.',
  },
];

/** City cards → real routes (see src/data/cityPages.ts). */
const CITY_CARDS: { name: string; tag: string; blurb: string; to: string }[] = [
  {
    name: 'Ujjain',
    tag: 'Headquarters',
    blurb: 'Our home base for software development, business technology, automation and digital services.',
    to: '/software-company-in-ujjain',
  },
  {
    name: 'Indore',
    tag: 'Commercial hub',
    blurb: 'Manufacturing, trading, education, healthcare, startups and growing enterprises.',
    to: '/software-company-in-indore',
  },
  {
    name: 'Bhopal',
    tag: 'State capital',
    blurb: 'Government-related services, education, healthcare and business technology.',
    to: '/software-company-in-bhopal',
  },
  {
    name: 'Mumbai',
    tag: 'Financial capital',
    blurb: 'Financial services, fintech, e-commerce, media and D2C businesses.',
    to: '/software-company-in-mumbai',
  },
  {
    name: 'Pune',
    tag: 'Automotive & IT',
    blurb: 'Automotive, engineering, manufacturing, SaaS and technology companies.',
    to: '/software-company-in-pune',
  },
  {
    name: 'Bengaluru',
    tag: 'Technology capital',
    blurb: 'Startups, SaaS platforms, product engineering and AI-powered businesses.',
    to: '/software-company-in-bengaluru',
  },
  {
    name: 'Delhi NCR',
    tag: 'Enterprise market',
    blurb: 'Enterprise solutions, distribution, EdTech, e-commerce and professional services.',
    to: '/software-company-in-delhi-ncr',
  },
  {
    name: 'Hyderabad',
    tag: 'Pharma & IT',
    blurb: 'Pharmaceuticals, healthcare, enterprise technology and digital platforms.',
    to: '/software-company-in-hyderabad',
  },
  {
    name: 'Ahmedabad',
    tag: 'Trading & industry',
    blurb: 'Trading, manufacturing, textiles, logistics and business automation.',
    to: '/software-company-in-ahmedabad',
  },
];

/** Additional markets — linked only where a real page exists. */
const EXTRA_MARKETS: { name: string; to?: string }[] = [
  { name: 'Jaipur', to: '/software-company-in-jaipur' },
  { name: 'Surat', to: '/software-company-in-surat' },
  { name: 'Chennai', to: '/software-company-in-chennai' },
  { name: 'Kolkata', to: '/software-company-in-kolkata' },
  { name: 'Nagpur', to: '/software-company-in-nagpur' },
  { name: 'Lucknow', to: '/software-company-in-lucknow' },
  { name: 'Noida' },
  { name: 'Gurugram' },
  { name: 'Coimbatore', to: '/software-company-in-coimbatore' },
  { name: 'Kochi', to: '/software-company-in-kochi' },
];

const INDUSTRIES: { icon: LucideIcon; title: string; blurb: string; to?: string }[] = [
  {
    icon: Factory,
    title: 'Manufacturing & Engineering',
    blurb: 'Production management, inventory tracking, quality control and manufacturing ERP.',
    to: '/industries/manufacturing-logistics',
  },
  {
    icon: ShoppingCart,
    title: 'Retail & E-commerce',
    blurb: 'Online stores, POS systems, order management, inventory and customer engagement.',
    to: '/industries/ecommerce-retail',
  },
  {
    icon: GraduationCap,
    title: 'Education & EdTech',
    blurb: 'Learning management systems, student portals, online examinations and institute ERP.',
    to: '/industries/education-edtech',
  },
  {
    icon: Stethoscope,
    title: 'Healthcare & Pharma',
    blurb: 'Hospital management, appointment platforms, healthcare applications and workflow automation.',
    to: '/industries/healthcare-telehealth',
  },
  {
    icon: Building2,
    title: 'Real Estate & Construction',
    blurb: 'Property management, lead CRM, project tracking and customer portals.',
    to: '/industries/proptech-real-estate',
  },
  { icon: Landmark, title: 'Finance & FinTech', blurb: 'Financial dashboards, digital onboarding, payment integrations and business applications.' },
  {
    icon: Truck,
    title: 'Logistics & Transportation',
    blurb: 'Fleet management, shipment tracking, delivery applications and logistics automation.',
    to: '/industries/logistics-supply-chain',
  },
  { icon: Rocket, title: 'Startups & SaaS Businesses', blurb: 'MVP development, subscription platforms, scalable applications and AI products.' },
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

const PRODUCTS: { type: string; helps: string }[] = [
  { type: 'HRMS & Employee Management', helps: 'Attendance, payroll, leave and employee records' },
  { type: 'ERP Systems', helps: 'Finance, inventory, operations and departments' },
  { type: 'CRM Platforms', helps: 'Leads, customers, sales and follow-ups' },
  { type: 'E-commerce Platforms', helps: 'Products, orders, payments and customers' },
  { type: 'SaaS Applications', helps: 'Subscription-based digital products' },
  { type: 'Learning Management Systems', helps: 'Courses, students, tests and learning' },
  { type: 'AI Chatbot Platforms', helps: 'Customer support and knowledge retrieval' },
  { type: 'Booking & Appointment Systems', helps: 'Scheduling, reservations and payments' },
  { type: 'Logistics Management', helps: 'Fleet, deliveries and shipment tracking' },
  { type: 'Custom Admin Dashboards', helps: 'Business analytics, reporting and control' },
];

const TECH_STACK: { group: string; items: string[] }[] = [
  { group: 'Frontend development', items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'] },
  { group: 'Backend development', items: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'REST APIs'] },
  { group: 'Databases & storage', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis'] },
  { group: 'Artificial intelligence', items: ['OpenAI', 'Google Gemini', 'LLMs', 'RAG', 'Vector Search', 'AI Agents', 'n8n'] },
  { group: 'Mobile & integrations', items: ['Android', 'Kotlin', 'React Native', 'Razorpay', 'WhatsApp API', 'Tally Integration', 'Zoho Integration'] },
  { group: 'Cloud & deployment', items: ['AWS', 'Google Cloud', 'Docker', 'Git', 'CI/CD', 'Netlify', 'Render'] },
];

const PRICING: {
  tier: string;
  title: string;
  price: string;
  timing: string;
  featured?: boolean;
  suitable: string[];
  icon: LucideIcon;
}[] = [
  {
    tier: 'Entry-level projects',
    title: 'Basic Website or Application',
    price: '₹40,000 – ₹1.5 Lakh',
    timing: 'Indicative planning range · Approximately 2–6 weeks',
    icon: FileText,
    suitable: [
      'Business websites and landing pages',
      'Basic customer portals',
      'Small internal applications',
      'Simple admin dashboards',
    ],
  },
  {
    tier: 'Business solutions',
    title: 'Custom Business Application',
    price: '₹1.5 – ₹6 Lakh',
    timing: 'Indicative planning range · Approximately 6–12 weeks',
    featured: true,
    icon: Briefcase,
    suitable: [
      'CRM and business management systems',
      'E-commerce platforms',
      'Payment and API integrations',
      'Role-based applications',
    ],
  },
  {
    tier: 'Advanced development',
    title: 'Enterprise or AI-Powered Platform',
    price: '₹6 Lakh+',
    timing: 'Indicative planning range · Approximately 3–6+ months',
    icon: Cpu,
    suitable: [
      'Enterprise ERP and HRMS',
      'SaaS platforms and marketplaces',
      'AI applications and RAG systems',
      'Complex multi-user ecosystems',
    ],
  },
];

const WHY_US: { icon: LucideIcon; title: string; blurb: string }[] = [
  { icon: Target, title: 'Business-first approach', blurb: 'We begin with your business goals and operational challenges.' },
  { icon: Sparkles, title: 'AI-ready solutions', blurb: 'We identify meaningful opportunities to introduce automation and AI.' },
  { icon: Cpu, title: 'Custom engineering', blurb: 'Your application is developed around your actual requirements.' },
  { icon: MessageSquare, title: 'Transparent communication', blurb: 'Stay informed about progress, milestones and project decisions.' },
  { icon: Layers, title: 'Scalable architecture', blurb: 'Build a foundation that can evolve with your business.' },
  { icon: Users, title: 'Ongoing partnership', blurb: 'Get assistance with improvements, maintenance and future development.' },
];

const PROCESS_STEPS: { title: string; blurb: string }[] = [
  {
    title: 'Requirement discussions',
    blurb: 'Understand your idea, business goals, users and technical expectations through online or in-person discussions where practical.',
  },
  {
    title: 'Collaborative planning',
    blurb: 'Define project scope, features, deliverables, estimated timelines and development milestones.',
  },
  {
    title: 'Regular progress updates',
    blurb: 'Review completed functionality, discuss feedback and track upcoming development tasks.',
  },
  {
    title: 'Testing and demonstrations',
    blurb: 'Get opportunities to review working software and share feedback before final delivery.',
  },
  {
    title: 'Deployment and handover',
    blurb: 'Receive the agreed deliverables, documentation, access and source-code handover as defined in your project agreement.',
  },
];

const CHALLENGES: { title: string; blurb: string }[] = [
  { title: 'I want to start a new business online.', blurb: 'We can help with business websites, e-commerce platforms, customer portals and digital products.' },
  { title: 'My business still depends on manual processes.', blurb: 'We can identify automation opportunities and build systems that simplify everyday operations.' },
  { title: 'I need a better way to manage employees and customers.', blurb: 'We can develop customised HRMS, CRM, ERP and management platforms.' },
  { title: 'I want to introduce AI into my business.', blurb: 'We can explore AI chatbots, document intelligence, RAG systems and intelligent workflows.' },
  { title: 'I have an existing application that needs improvement.', blurb: 'We can assess the existing system and discuss upgrades, integrations, performance and maintenance.' },
  { title: 'I want to launch a startup product.', blurb: 'We can help with product planning, MVP development, UI/UX and technical implementation.' },
];

/**
 * Case-study cards — slugs are CMS-managed (fetched at build time by
 * scripts/lib/routes.mjs from /api/case-studies/public). If a case study is
 * renamed in the admin panel, update the slug here.
 */
const SECTION12_CASES: { icon: LucideIcon; title: string; to: string }[] = [
  { icon: Building2, title: 'Real Estate Management', to: '/case-studies/real-estate-property-management' },
  {
    icon: Landmark,
    title: 'AI Banking & CRM',
    to: '/case-studies/building-an-ai-powered-banking-crm-and-digital-loan-management-platform',
  },
  {
    icon: Stethoscope,
    title: 'Healthcare Technology',
    to: '/case-studies/telemed-connect-telemedicine-online-doctor-consultation-platform',
  },
  { icon: Users, title: 'Enterprise HRMS', to: '/case-studies/worksphere-ai-powered-hrms-workforce-management' },
  { icon: Bot, title: 'Conversational AI', to: '/case-studies/conversaai-intelligent-customer-support-ai-chatbot' },
  { icon: GraduationCap, title: 'Education Platforms', to: '/case-studies/edusphere-smart-learning-management-system' },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'Which software development services does SoSapient provide in India?',
    a: 'SoSapient offers custom software development, website development, mobile app development, ERP and CRM solutions, AI development, SaaS platforms, business automation, cloud solutions and digital marketing services.',
  },
  {
    q: 'Where is SoSapient located in India?',
    a: 'SoSapient is headquartered in Ujjain, Madhya Pradesh. We work with businesses across India through remote collaboration and other suitable project engagement arrangements.',
  },
  {
    q: 'Do you work with clients outside Madhya Pradesh?',
    a: 'Yes. Our services are not limited to Madhya Pradesh. We can collaborate with startups, SMEs and enterprises across Indian cities, including Mumbai, Pune, Bengaluru, Delhi NCR, Hyderabad, Ahmedabad and other locations.',
  },
  {
    q: 'How much does custom software development cost in India?',
    a: 'Software development costs depend on functionality, project size, integrations, design, security and infrastructure. Smaller applications typically require less investment than complex enterprise platforms. We provide project-specific estimates after understanding your requirements.',
  },
  {
    q: 'Can you develop GST-compliant business software?',
    a: 'We can develop business applications with GST-related invoicing workflows, tax calculations, reporting and integrations according to your requirements. Regulatory and accounting rules should be validated against current requirements before deployment.',
  },
  {
    q: 'Can you integrate Razorpay, UPI and other payment gateways?',
    a: 'Yes. We can integrate supported payment gateways and payment workflows, including Razorpay and UPI-enabled payment options, depending on the selected provider and business requirements.',
  },
  {
    q: 'Do you provide AI and chatbot development services?',
    a: "Yes. Our AI services include generative AI applications, LLM integration, AI chatbots, RAG-based knowledge systems, AI assistants and workflow automation.",
  },
  {
    q: 'Can you build customised ERP, CRM and HRMS platforms?',
    a: 'Yes. We develop business management applications with modules such as employee management, attendance, payroll, inventory, customer relationships, sales, reporting and administrative controls.',
  },
  {
    q: 'How long does it take to build a software application?',
    a: 'The timeline depends on the complexity and features. A smaller application may take a few weeks, while a comprehensive ERP, SaaS platform or AI application may require several months. We establish timelines after defining the project scope.',
  },
  {
    q: 'Do you provide maintenance after project delivery?',
    a: 'Yes. Maintenance, bug fixes, technical support, upgrades and new feature development can be included through mutually agreed support arrangements.',
  },
  {
    q: 'Will I receive the source code for my software?',
    a: 'Source-code delivery, intellectual property ownership, documentation and handover are defined in the project agreement. We aim for transparent ownership and delivery arrangements.',
  },
  {
    q: 'How can I hire SoSapient for my software project?',
    a: 'You can contact our team through the website or WhatsApp. Share your idea, business requirements or existing technical challenges, and we will discuss the appropriate solution and next steps.',
  },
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

/* --------------------------- shared pieces ---------------------------- */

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

/* ------------------------------- page --------------------------------- */

const IndiaLanding: React.FC = () => {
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
  }, []);

  const linkedServices = SERVICES;

  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="keywords" content={KEYWORDS} />
        <link rel="canonical" href={CANONICAL} />
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:site_name" content="SoSapient" />
        <meta property="og:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
        <meta property="og:image:alt" content="SoSapient — Software development company in India" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content="https://sosapient.in/og/og-cover-1200x630.png" />

        {/* Service nodes for every linked service — areaServed is India-wide. */}
        {linkedServices.map((s) => (
          <script key={s.title} type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: `${s.title} in India`,
              description: s.blurb,
              url: `${siteUrl()}${s.to}`,
              provider: { '@type': 'Organization', name: 'SoSapient', url: siteUrl() },
              serviceType: s.title,
              areaServed: 'India',
            })}
          </script>
        ))}
        {/* AEO: how-to markup mirrors the visible #process section. */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: 'How SoSapient works with clients across India',
            description:
              'The five-step engagement process SoSapient follows when building software for businesses across India — from requirement discussions to deployment and handover.',
            url: CANONICAL,
            step: PROCESS_STEPS.map((s, i) => ({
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
            mainEntity: FAQS.map((f) => ({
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
        pageUrl={CANONICAL}
        pageTitle={TITLE}
        pageDescription={DESCRIPTION}
        breadcrumbItems={[
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl()}/` },
          { '@type': 'ListItem', position: 2, name: 'India', item: CANONICAL },
        ]}
      />

      {/* ============ 1. Hero — light, national-brand treatment ============ */}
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
            <span aria-current="page" className="text-gray-700 dark:text-gray-300">
              India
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
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                India · Serving businesses nationwide
              </span>

              <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-gray-900 dark:text-white sm:text-5xl xl:text-6xl">
                Software Development Company in{' '}
                <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  India
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-xl font-semibold leading-snug text-primary-700 dark:text-primary-300 sm:text-2xl">
                Technology That Understands India. Software That Moves Business Forward.
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
                India’s business landscape is diverse, ambitious and constantly evolving. Your technology
                should be ready for it.
              </p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-300">
                SoSapient is a software development and technology company headquartered in Ujjain, Madhya
                Pradesh, building custom digital solutions for startups, SMEs and enterprises across India.
              </p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-300">
                From GST-ready business applications and integrated payment systems to intelligent AI
                platforms, ERP software and scalable mobile applications, we develop technology that fits
                your operations and supports your next stage of growth.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <BtnPrimary to="/contact">Get a Free Project Estimate</BtnPrimary>
                <BtnWhatsApp>Discuss Your Idea on WhatsApp</BtnWhatsApp>
              </div>

              <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
                {TRUST.map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-sm font-medium text-gray-700 dark:text-gray-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Coverage panel — factual city list, no invented metrics */}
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
                    Nationwide delivery
                  </span>
                  <span className="text-xs font-bold text-primary-600 dark:text-primary-400">Ujjain HQ</span>
                </div>
                <ul className="flex flex-col gap-2 p-4 sm:p-5">
                  {[
                    { city: 'Ujjain', sub: 'Head office · Software, AI & automation', hq: true },
                    { city: 'Mumbai', sub: 'Finance, media & D2C' },
                    { city: 'Bengaluru', sub: 'Startups & SaaS' },
                    { city: 'Delhi NCR', sub: 'Enterprise & distribution' },
                    { city: 'Hyderabad', sub: 'Pharma & IT' },
                    { city: 'Pune', sub: 'Manufacturing & SaaS' },
                  ].map((row) => (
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
                      <span
                        className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-bold ${
                          row.hq
                            ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white'
                            : 'bg-white text-primary-700 ring-1 ring-primary-200 dark:bg-white/10 dark:text-primary-300 dark:ring-white/10'
                        }`}
                      >
                        {row.hq ? 'HQ' : 'Served'}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 border-t border-gray-100 px-5 py-4 dark:border-white/10">
                  {['GST invoicing', 'UPI payments', 'WhatsApp workflows', 'AI assistants'].map((c) => (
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
                    GST-ready builds
                  </span>
                  <span className="block truncate text-[11px] text-gray-500 dark:text-gray-400">
                    Invoices · HSN/SAC · Tax reports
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

      {/* ============ Sticky section jump-nav ============ */}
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

      {/* ============ 2. Built for Indian businesses ============ */}
      <section id="built-for-india" className="scroll-mt-32 bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Built for Indian businesses"
            title="Software Designed Around the Way India Does Business."
            intro="India has its own business ecosystem, regulatory requirements, customer expectations and technology preferences. A solution that works in another market may not automatically fit Indian operations. That’s why we consider local business requirements when designing and developing digital products."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
                className="rounded-2xl border border-gray-100 bg-gray-50 p-6 transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900/60"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 text-white shadow">
                  <f.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{f.blurb}</p>
              </motion.div>
            ))}
            {/* Eighth slot: CTA card keeps the 4-column grid balanced */}
            <motion.a
              href="#cities"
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
                <h3 className="mt-4 text-sm font-semibold">Serving businesses across India</h3>
                <p className="mt-2 text-sm leading-relaxed text-violet-100">
                  Explore our dedicated city pages for local industries, services and FAQs.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold">
                Jump to cities <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* ============ 3. Cities and markets ============ */}
      <section id="cities" className="scroll-mt-32 bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Cities and markets we serve"
            title="Technology Solutions for Businesses Across India."
            intro="Great business ideas aren’t limited to one city. We work with organisations across different Indian markets, adapting our technology approach to their industries, customers and operational needs. Below are dedicated regional pages to explore our services and local business focus."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CITY_CARDS.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
              >
                <Link
                  to={c.to}
                  className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg dark:border-gray-800 dark:bg-gray-800/60 dark:hover:border-primary-800"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-bold text-gray-900 dark:text-white">{c.name}</h3>
                    <span className="rounded-full bg-primary-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                      {c.tag}
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{c.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400">
                    Explore {c.name} page
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 text-center dark:border-gray-800 dark:bg-gray-800/60">
            <p className="text-sm font-semibold text-gray-900 dark:text-white">Additional markets:</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2">
              {EXTRA_MARKETS.map((m) => (
                <li
                  key={m.name}
                  className="rounded-full border border-gray-100 bg-gray-50 px-3.5 py-1.5 text-xs font-medium text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
                >
                  {m.to ? (
                    <Link to={m.to} className="transition-colors hover:text-primary-700 dark:hover:text-primary-300">
                      {m.name}
                    </Link>
                  ) : (
                    m.name
                  )}
                </li>
              ))}
              <li className="rounded-full border border-gray-100 bg-gray-50 px-3.5 py-1.5 text-xs font-medium text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
                and other cities across India
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ============ 4. Industries ============ */}
      <section id="industries" className="scroll-mt-32 bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Industries we support across India"
            title="Digital Solutions for India’s Diverse Business Landscape."
            intro="From traditional businesses modernising their operations to technology startups building the next generation of products, we help organisations use technology to work smarter."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind, i) => {
              const inner = (
                <>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                    <ind.icon className="h-5 w-5" aria-hidden="true" />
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

      {/* ============ 5. Services ============ */}
      <section id="services" className="scroll-mt-32 bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Our technology services in India"
            title="One Technology Partner. Multiple Ways to Transform Your Business."
            intro="We combine software engineering, modern web technologies, AI and digital expertise to deliver solutions that support different business requirements."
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

      {/* ============ 6. Products and platforms ============ */}
      <section className="bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Products and platforms we build"
            title="From Everyday Business Tools to Advanced Digital Products."
            intro="Sometimes businesses need a simple application to solve one problem. Other times, they need an entire interconnected platform. We develop different types of software products based on your business model and long-term goals."
          />
          <div className="mt-12 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900/60">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Product types SoSapient builds and what each helps manage</caption>
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
                    <th scope="col" className="px-5 py-3.5 font-semibold text-gray-900 dark:text-white">
                      Product type
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold text-gray-900 dark:text-white">
                      What it helps you manage
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS.map((p, i) => (
                    <tr
                      key={p.type}
                      className={`border-b border-gray-50 last:border-0 dark:border-gray-800/60 ${
                        i % 2 === 1 ? 'bg-gray-50/50 dark:bg-gray-900/40' : ''
                      }`}
                    >
                      <th scope="row" className="px-5 py-3.5 font-semibold text-gray-800 dark:text-gray-200">
                        {p.type}
                      </th>
                      <td className="px-5 py-3.5 text-gray-600 dark:text-gray-300">{p.helps}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-8 text-center">
            <BtnPrimary to="/contact">Discuss Your Software Requirements</BtnPrimary>
          </div>
        </div>
      </section>

      {/* ============ 7. Technology stack ============ */}
      <section id="technology" className="scroll-mt-32 bg-gray-50 py-20 dark:bg-gray-900">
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
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800/60"
              >
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary-700 dark:text-primary-300">
                  {t.group}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {t.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-gray-100 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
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

      {/* ============ 8. Pricing ============ */}
      <section id="pricing" className="scroll-mt-32 bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Software development pricing in India"
            title="Understand Your Investment Before Starting Development."
            intro="Every software project has different requirements. A business website, an internal management platform and an AI-powered SaaS product require different levels of planning, design and engineering. We follow a requirement-based pricing approach so you understand what you’re investing in."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PRICING.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className={`relative flex flex-col rounded-2xl border p-7 ${
                  p.featured
                    ? 'border-primary-600 bg-white shadow-xl shadow-primary-600/10 ring-1 ring-primary-600 dark:bg-gray-900'
                    : 'border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900/60'
                }`}
              >
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                    p.featured
                      ? 'bg-gradient-to-br from-primary-600 to-secondary-600 text-white shadow'
                      : 'bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300'
                  }`}
                >
                  <p.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                  {p.tier}
                </p>
                <h3 className="mt-1 text-base font-bold text-gray-900 dark:text-white">{p.title}</h3>
                <p className="mt-4 text-2xl font-extrabold tracking-tight text-primary-700 dark:text-primary-300">
                  <IndianRupee className="mr-0.5 inline h-5 w-5 -translate-y-0.5" aria-hidden="true" />
                  {p.price.replace('₹', '')}
                </p>
                <p className="mt-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">{p.timing}</p>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                  Suitable for
                </p>
                <ul className="mt-3 flex-1 space-y-2">
                  {p.suitable.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-gray-500 dark:text-gray-400">
            Indicative planning ranges shown for planning purposes only — not confirmed quotations. Final
            cost and timelines depend on scope, integrations, complexity, infrastructure and third-party
            licensing. You receive a project-specific estimate after we discuss your requirements.
          </p>
          <div className="mt-8 text-center">
            <BtnPrimary to="/contact">Get a Project-Specific Cost Estimate</BtnPrimary>
          </div>
        </div>
      </section>

      {/* ============ 9. Why businesses choose SoSapient ============ */}
      <section id="why-us" className="scroll-mt-32 bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Why businesses choose SoSapient"
            title="Practical Thinking. Modern Engineering. Long-Term Value."
            intro="A software partner should understand more than programming languages. They should understand how technology affects your customers, employees and business operations. Here is what we focus on at SoSapient."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-800/60"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                  <w.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{w.blurb}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 10. How we work ============ */}
      <section id="process" className="scroll-mt-32 bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="How we work with clients across India"
            title="Distance Should Never Limit Great Collaboration."
            intro="Whether your business operates in Mumbai, Bengaluru, Delhi, Hyderabad or a smaller city, you should have access to the same structured development experience. Our remote collaboration model keeps projects organised and communication consistent."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            <ol className="grid gap-5 sm:grid-cols-2">
              {PROCESS_STEPS.map((step, i) => (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
                  className="rounded-2xl border border-gray-100 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-900/60"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-primary-600 to-secondary-600 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-gray-900 dark:text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{step.blurb}</p>
                </motion.li>
              ))}
              {/* Fifth step + HQ card balance the 2-column grid */}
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
              <h3 className="mt-4 text-base font-bold">Our headquarters</h3>
              <p className="mt-2 text-sm leading-relaxed text-violet-100">Ujjain, Madhya Pradesh, India</p>
              <p className="mt-4 border-t border-white/20 pt-4 text-sm leading-relaxed text-violet-100">
                Serving businesses throughout India through remote collaboration and project-based
                engagement.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  to="/software-company-in-ujjain"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary-700 transition hover:bg-gray-100"
                >
                  Visit the Ujjain page <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

      {/* ============ 11. Business challenges ============ */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="From business idea to digital transformation"
            title="Not Sure What Technology Your Business Needs? Start With the Problem."
            intro="You don’t need to arrive with a complete technical specification. Many successful projects begin with a business challenge that needs a better solution."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CHALLENGES.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
                className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800/60"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-primary-600 to-secondary-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{c.blurb}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <BtnPrimary to="/contact">Tell Us What You Want to Build</BtnPrimary>
          </div>
        </div>
      </section>

      {/* ============ 12. Case studies ============ */}
      <section className="bg-white py-20 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Our work and industry experience"
            title="Real Business Challenges. Purpose-Built Digital Solutions."
            intro="Technology creates the most value when it solves a clearly defined problem. Explore the types of digital platforms and business solutions we work on."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SECTION12_CASES.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
              >
                <Link
                  to={c.to}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-6 transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900/60 dark:hover:border-primary-800"
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 text-white shadow">
                    <c.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-gray-900 dark:text-white">{c.title}</span>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400">
                      View case study
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <BtnPrimary to="/case-studies">Explore Our Case Studies</BtnPrimary>
          </div>
        </div>
      </section>

      {/* ============ 13. FAQ ============ */}
      <section id="faq" className="scroll-mt-32 bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Frequently asked questions"
            title="Software Development in India – Your Questions Answered."
            intro="Common questions from businesses looking for a technology partner."
          />
          <div className="mt-10 space-y-3">
            {FAQS.map((f) => (
              <FAQItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ 14. Final conversion ============ */}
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
              Headquartered in Ujjain, Madhya Pradesh · Serving businesses across India
            </p>
          </motion.div>
        </div>
      </section>

      {/* ============ 15. Explore more ============ */}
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
            <Package className="h-4 w-4" aria-hidden="true" />
            One technology partner — from a business website to an enterprise platform.
          </p>
        </div>
      </section>
    </>
  );
};

export default IndiaLanding;
