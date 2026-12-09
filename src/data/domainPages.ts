/**
 * Data for the Engineering Domain landing pages
 * (src/pages/domains/DomainLanding.tsx), served at
 * /engineering-domains/<slug>.
 *
 * This file is the SINGLE SOURCE OF TRUTH for:
 *   - the desktop Services dropdown's left "Engineering Domains" panel
 *     (src/components/Layout/Header.tsx)
 *   - the seven domain pages themselves
 *   - sitemap + prerender (STATIC_ROUTES in scripts/lib/routes.mjs)
 *
 * FACTS — never contradict these:
 *   - SoSapient is HEADQUARTERED IN UJJAIN, MADHYA PRADESH — the only office.
 *     Every page is about services delivered remotely from that head office.
 *   - No invented numbers, awards, ratings, clients, reviews, rankings or
 *     statistics. Never promise outcomes, rankings, revenue or timelines we
 *     cannot control; estimates come from a written project scope.
 *   - No pricing bands. Cost questions always answer with
 *     "project-specific estimate after understanding requirements".
 *   - Technology names must come from the real stack the site already
 *     claims (see CountryLanding TECH_STACK): React/Next/TS, Node/Express/
 *     PHP/Laravel, MongoDB/MySQL/Postgres/Redis, OpenAI/Gemini/LLMs/RAG/
 *     n8n, React Native/Kotlin, AWS/GCP/Docker/CI-CD.
 *   - Related-service links must be REAL /services/<slug> routes only.
 *
 * Keep slugs in sync with:
 *   - DOMAIN_LANDING_SLUGS usage in src/App.tsx (explicit routes)
 *   - STATIC_ROUTES in scripts/lib/routes.mjs (sitemap + prerender)
 *   - the Engineering Domains section of public/llms.txt
 */

/** Icon key resolved to a lucide component in Header.tsx / DomainLanding.tsx. */
export type DomainIconKey = 'ai' | 'erp' | 'cloud' | 'commerce' | 'mobile' | 'marketing' | 'hire';

export interface DomainItem {
  title: string;
  blurb: string;
}

export interface DomainStackGroup {
  group: string;
  items: string[];
}

export interface DomainPage {
  /** URL segment: /engineering-domains/<slug> */
  slug: string;
  /** Display name — matches the dropdown label exactly. */
  name: string;
  icon: DomainIconKey;
  /** Gradient used for the icon tiles (dropdown + page hero). */
  gradient: string;
  /** Hero chip above the H1. */
  eyebrow: string;
  /** Exactly one keyword H1 per page. */
  h1: string;
  /** Hero sub-headline under the H1. */
  headline: string;
  /** 3 hero paragraphs. */
  intro: string[];
  /** 4 hero trust bullets. */
  trust: string[];
  /** Section 1 — what we build (8 capability cards). */
  capabilities: DomainItem[];
  /** Section 2 — where this creates value (6 use-case cards). */
  useCases: DomainItem[];
  /** Section 3 — technology groups (4). */
  stack: DomainStackGroup[];
  /** Section 4 — how we work. */
  processTitle: string;
  processIntro: string;
  steps: DomainItem[];
  /** Sidebar copy beside the steps (always names the Ujjain head office). */
  hqNote: string;
  /** Section 5 — REAL related service routes (6). */
  related: { title: string; to: string }[];
  /** Section 6 — FAQs (7, page-specific, FAQPage JSON-LD mirrors these). */
  faqs: { q: string; a: string }[];
  /** Unique meta title. */
  metaTitle: string;
  /** Unique meta description (~150–160 chars). */
  metaDescription: string;
  /** Extra keyword phrases for <meta name="keywords">. */
  keywords: string[];
}

export const DOMAIN_PAGES: DomainPage[] = [
  /* ------------------- AI & Intelligent Automation ------------------- */
  {
    slug: 'ai-intelligent-automation',
    name: 'AI & Intelligent Automation',
    icon: 'ai',
    gradient: 'from-violet-500 to-fuchsia-500',
    eyebrow: 'Engineering Domain · AI & Automation',
    h1: 'AI & Intelligent Automation Development Services',
    headline: 'Turn repetitive work into intelligent workflows.',
    intro: [
      'Every growing business accumulates the same drag: manual data entry, the same customer questions answered again and again, reports assembled by hand and approvals waiting in inboxes. AI and automation remove that drag — quietly, reliably and at a scale no team can match manually.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, building AI assistants, RAG knowledge systems and workflow automations for businesses that want practical intelligence rather than experiments that never leave the lab.',
      'We integrate with the tools you already use, keep humans in the loop where judgement matters, and design every automation to be observable, adjustable and maintainable long after handover.',
    ],
    trust: [
      'Assistants, agents and automations built around your workflows',
      'Integrations with the tools your team already uses',
      'Human-in-the-loop controls where judgement matters',
      'Delivered remotely from our Ujjain head office',
    ],
    capabilities: [
      { title: 'AI Assistants & Chatbots', blurb: 'Customer-facing and internal assistants that answer, route and act using your own business knowledge.' },
      { title: 'RAG Knowledge Systems', blurb: 'Retrieval-augmented answers grounded in your documents, wikis and databases — with sources, not guesses.' },
      { title: 'Workflow Automation', blurb: 'n8n and API-driven flows that move data between systems and finish repetitive tasks without human hands.' },
      { title: 'AI Agents & Copilots', blurb: 'Task-focused agents that draft, classify, summarise and trigger next steps inside the tools you already run.' },
      { title: 'Document & Data Processing', blurb: 'Extraction, classification and validation of invoices, forms, resumes and PDFs into structured records.' },
      { title: 'Dashboards & Insights', blurb: 'Ask-a-question reporting and anomaly highlights built on top of the data your business already produces.' },
      { title: 'LLM Integrations', blurb: 'OpenAI, Google Gemini and model integrations wrapped with guardrails, logging and cost controls.' },
      { title: 'Automation Maintenance', blurb: 'Monitoring, prompt and rule updates as your processes, models and data change over time.' },
    ],
    useCases: [
      { title: 'Support Deflection', blurb: 'Resolve common enquiries instantly and hand complex cases to your team with the full context attached.' },
      { title: 'Internal Knowledge Assistants', blurb: 'Give employees one place to ask how a process works and get sourced, current answers.' },
      { title: 'Document Pipelines', blurb: 'Turn incoming invoices, forms and resumes into structured records without manual keying.' },
      { title: 'Sales Follow-up', blurb: 'Score, route and follow up on leads with timed, relevant messages across channels.' },
      { title: 'Reporting Automation', blurb: 'Replace manual spreadsheet assembly with scheduled, self-updating reports for every team.' },
      { title: 'Reminders & Routing', blurb: 'Book, remind and re-engage customers across WhatsApp, SMS and email automatically.' },
    ],
    stack: [
      { group: 'AI & intelligence', items: ['OpenAI', 'Google Gemini', 'LLMs', 'RAG', 'Vector Search', 'AI Agents', 'n8n'] },
      { group: 'Application layer', items: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'REST APIs'] },
      { group: 'Data & storage', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis'] },
      { group: 'Cloud & delivery', items: ['AWS', 'Google Cloud', 'Docker', 'Git', 'CI/CD', 'Netlify', 'Render'] },
    ],
    processTitle: 'From Idea to Automation in Production.',
    processIntro:
      'We start with the workflow, not the model — mapping where time is lost, what data exists and where a human must stay in the loop, then build and prove the automation in small, reviewable steps.',
    steps: [
      { title: 'Discovery & workflow mapping', blurb: 'We document the current process, the systems it touches, the failure points and what "done right" looks like.' },
      { title: 'Solution & guardrail design', blurb: 'Model choice, data flow, human approvals, fallbacks and success criteria — agreed before any build starts.' },
      { title: 'Build & integrate', blurb: 'Assistants, pipelines and automations are built against your real systems with logging from day one.' },
      { title: 'Test on real examples', blurb: 'We run real documents, real questions and real edge cases with your team until the output is trustworthy.' },
      { title: 'Deploy, monitor & iterate', blurb: 'Go live with monitoring, then refine prompts, rules and flows as usage reveals what to improve.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — scheduled calls, written updates and shared documentation keep every automation project visible from anywhere.',
    related: [
      { title: 'AI Development', to: '/services/ai-development' },
      { title: 'AI & Business Automation', to: '/services/ai-automations' },
      { title: 'Custom Software Development', to: '/services/business-solutions' },
      { title: 'Cloud & DevOps', to: '/services/cloud-devops' },
      { title: 'ERP Development', to: '/services/erp-development' },
      { title: 'CRM Development', to: '/services/custom-crm-development' },
    ],
    faqs: [
      { q: 'What is intelligent automation?', a: 'Intelligent automation combines software workflows with AI models to handle tasks that used to need manual effort — reading documents, answering questions, routing work and updating systems. It goes beyond simple rule-based scripts by understanding context, while still following rules you define.' },
      { q: 'Can you integrate AI with the software we already use?', a: 'Yes. Most AI value comes from connecting models to the systems you already run — CRM, helpdesk, ERP, shared drives and internal tools — through APIs and secure connectors. We design the integration around your existing stack rather than replacing it.' },
      { q: 'How do you handle our data in AI systems?', a: 'We agree data handling up front: what data is sent to which provider, what is redacted or kept internal, who can access outputs and how it is logged. Provider settings are configured to your requirements, and your data is never used to train public models on our watch.' },
      { q: 'How long does an automation project take?', a: 'It depends on scope. A focused automation on one workflow can take a few weeks; a company-wide assistant with many integrations takes longer. You receive a written scope with features and a timeline before development begins.' },
      { q: 'Do we need our own AI API keys and accounts?', a: 'Typically, yes — so usage, billing and model access stay under your control. We help you set up the accounts and configure them securely as part of the project.' },
      { q: 'Will automation replace our staff?', a: 'Automation removes repetitive tasks so your team can focus on work that needs judgement, relationships and creativity. We design human-in-the-loop checkpoints where your people stay in control of important decisions.' },
      { q: 'Who owns the automation and the code?', a: 'Source-code delivery, intellectual property, documentation and handover are defined in the project agreement, with clear ownership terms for every engagement.' },
    ],
    metaTitle: 'AI & Intelligent Automation Development Services | SoSapient',
    metaDescription:
      'SoSapient builds AI assistants, RAG knowledge systems, chatbots and workflow automations that integrate with the tools your business already uses.',
    keywords: ['AI Development Company', 'Intelligent Automation Services', 'AI Chatbot Development', 'Workflow Automation Company', 'RAG Development Services', 'n8n Automation Experts'],
  },

  /* ------------------ Enterprise Systems & ERP/CRM ------------------- */
  {
    slug: 'enterprise-systems-erp-crm',
    name: 'Enterprise Systems & ERP/CRM',
    icon: 'erp',
    gradient: 'from-blue-500 to-cyan-500',
    eyebrow: 'Engineering Domain · Enterprise Systems',
    h1: 'Enterprise Systems & ERP/CRM Development Services',
    headline: 'Run your whole business on one connected system.',
    intro: [
      'When sales lives in spreadsheets, inventory lives in another tool and finance re-keys everything at month end, the business runs on memory instead of data. Connected enterprise systems fix that — one record, one truth, every team looking at the same numbers.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, building custom ERP and CRM platforms for organisations that have outgrown generic software but do not want to force their processes into someone else’s mould.',
      'We deliver in modules, so you can start where the pain is greatest, integrate the systems you keep, and expand without a disruptive big-bang replacement.',
    ],
    trust: [
      'Custom ERP and CRM built around your actual processes',
      'Modular delivery — start where the pain is greatest',
      'Integrations with the systems you decide to keep',
      'Delivered remotely from our Ujjain head office',
    ],
    capabilities: [
      { title: 'Custom ERP Modules', blurb: 'Order-to-cash, procure-to-pay and operations modules designed around how your business actually runs.' },
      { title: 'CRM & Sales Pipelines', blurb: 'Lead capture, opportunity stages, follow-ups and a customer 360 your sales team will actually use.' },
      { title: 'Inventory & Warehouse', blurb: 'Stock movements, batches, reorder logic and warehouse workflows with real-time visibility across locations.' },
      { title: 'HRMS & Employee Self-Service', blurb: 'Employee records, leave, attendance and approval workflows in one place for your people team.' },
      { title: 'Finance & Invoicing', blurb: 'Invoices, payment tracking, expense flows and accountant-ready records with audit trails.' },
      { title: 'Dashboards & Reporting', blurb: 'Role-based dashboards and scheduled reports that turn operational data into decisions.' },
      { title: 'System Integrations', blurb: 'REST APIs and connections that link your ERP/CRM with accounting, e-commerce, WhatsApp and legacy tools.' },
      { title: 'Legacy Modernisation', blurb: 'Replace ageing spreadsheets and old systems gradually, migrating data safely without stopping the business.' },
    ],
    useCases: [
      { title: 'A Single Source of Truth', blurb: 'One shared record of customers, orders and stock so departments stop arguing about whose number is right.' },
      { title: 'Sales Pipeline Visibility', blurb: 'See every lead, stage and next action — and know exactly where revenue is stalling.' },
      { title: 'Inventory Accuracy', blurb: 'Know what is in stock, what is moving and what needs reordering without a physical count.' },
      { title: 'Employee Lifecycle', blurb: 'From onboarding to leave approvals, run people processes with clear records and accountability.' },
      { title: 'Financial Control', blurb: 'Invoices, payments and expenses flow into reports automatically — no more month-end scramble.' },
      { title: 'Multi-location Operations', blurb: 'Run several branches, warehouses or brands from one system with location-level controls.' },
    ],
    stack: [
      { group: 'Frontend development', items: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'] },
      { group: 'Backend development', items: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'REST APIs'] },
      { group: 'Databases & storage', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis'] },
      { group: 'Cloud & delivery', items: ['AWS', 'Google Cloud', 'Docker', 'Git', 'CI/CD', 'Netlify', 'Render'] },
    ],
    processTitle: 'Modernise Operations Without Stopping Them.',
    processIntro:
      'We map your real processes first, design a modular architecture, then deliver and migrate in phases — so each release delivers value before the next one starts.',
    steps: [
      { title: 'Process discovery', blurb: 'We document how work flows today — departments, handoffs, spreadsheets, bottlenecks and the rules that matter.' },
      { title: 'Modular architecture', blurb: 'A written scope defines modules, data model, integrations, roles and a phased delivery order.' },
      { title: 'Build in phases', blurb: 'Each module ships as a working slice your team can review, use and refine before the next begins.' },
      { title: 'Data migration & validation', blurb: 'Historical data is migrated, reconciled and signed off with your team — nothing moves without checks.' },
      { title: 'Training, launch & support', blurb: 'Handover includes documentation and training, then support while your team settles into the new system.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — structured demos and written status updates keep stakeholders aligned at every phase.',
    related: [
      { title: 'ERP Development', to: '/services/erp-development' },
      { title: 'CRM Development', to: '/services/custom-crm-development' },
      { title: 'Custom Software Development', to: '/services/business-solutions' },
      { title: 'AI & Business Automation', to: '/services/ai-automations' },
      { title: 'Cloud & DevOps', to: '/services/cloud-devops' },
      { title: 'Web Development', to: '/services/frontend-development' },
    ],
    faqs: [
      { q: 'Should we custom-build or buy an off-the-shelf ERP?', a: 'If your processes match standard software closely, an off-the-shelf product can be a good fit. If your competitive edge depends on processes the software cannot express — or you are paying heavily for workarounds — a custom system usually pays back. We help you assess both honestly before you commit.' },
      { q: 'Can it integrate with the systems we already use?', a: 'Yes. We build REST APIs and connections to accounting platforms, e-commerce stores, messaging tools and legacy systems, so your new ERP/CRM works with what you keep instead of replacing everything at once.' },
      { q: 'How do you migrate our existing data?', a: 'We profile and clean the source data, map it to the new model, run trial migrations with reconciliation reports, and only then cut over — with your team validating the numbers at each step.' },
      { q: 'How do you handle roles and data security?', a: 'Role-based access, authentication and audit trails are designed in from the start, so people see only what their role needs and important changes are traceable.' },
      { q: 'How long does an ERP/CRM project take?', a: 'Timelines depend on scope and integration complexity. A focused CRM or single ERP module can take weeks; a multi-module platform takes several months. You receive a written scope with a phased timeline before development starts.' },
      { q: 'How much does an ERP/CRM system cost?', a: 'Cost depends on modules, integrations, data migration and infrastructure. We provide a project-specific estimate after understanding your requirements — there is no fixed price list.' },
      { q: 'Will we own the system?', a: 'Source-code delivery, intellectual property, documentation and handover are defined in the project agreement, with clear ownership terms for every engagement.' },
    ],
    metaTitle: 'Enterprise Systems & ERP/CRM Development | SoSapient',
    metaDescription:
      'SoSapient builds custom ERP and CRM systems — sales pipelines, inventory, HRMS, finance and dashboards — integrated with the tools you already use.',
    keywords: ['ERP Development Company', 'Custom CRM Development', 'Enterprise Software Development', 'ERP CRM Solutions', 'Custom ERP Software', 'Business Management Software'],
  },

  /* -------------------- Web, Cloud & SaaS Engineering ---------------- */
  {
    slug: 'web-cloud-saas-engineering',
    name: 'Web, Cloud & SaaS Engineering',
    icon: 'cloud',
    gradient: 'from-sky-500 to-indigo-500',
    eyebrow: 'Engineering Domain · Web, Cloud & SaaS',
    h1: 'Web, Cloud & SaaS Engineering Services',
    headline: 'Web platforms engineered to scale with your business.',
    intro: [
      'A website is marketing; a platform is the business. Customer portals, SaaS products and internal systems need engineering discipline — clean architecture, sensible data models, security and performance that hold up as usage grows.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, building web applications, cloud architecture and multi-tenant SaaS products for startups and established businesses alike.',
      'We choose technologies to serve a clear purpose — never because they are trending — and hand over documentation and source code so your platform stays maintainable long after launch.',
    ],
    trust: [
      'Web applications, portals and SaaS products built to last',
      'Cloud deployment with performance and security in mind',
      'Documented, maintainable code you fully own',
      'Delivered remotely from our Ujjain head office',
    ],
    capabilities: [
      { title: 'Web Applications', blurb: 'Business portals, dashboards and customer-facing platforms built around real workflows and roles.' },
      { title: 'SaaS Product Engineering', blurb: 'Multi-tenant architecture, subscriptions and onboarding flows for products ready to serve many customers.' },
      { title: 'Cloud Architecture', blurb: 'Infrastructure on AWS or Google Cloud sized for your traffic, with environments, backups and monitoring.' },
      { title: 'APIs & Integrations', blurb: 'REST APIs and third-party connections that make your platform the centre of your tool landscape.' },
      { title: 'Performance Engineering', blurb: 'Asset optimisation, caching and rendering work aimed at fast loads on real devices and networks.' },
      { title: 'DevOps & CI/CD', blurb: 'Automated builds, testing and deployments so releases are routine instead of risky.' },
      { title: 'Security & Access Control', blurb: 'Authentication, authorisation, input protection and audit trails built into the foundation.' },
      { title: 'Maintenance & Support', blurb: 'Monitoring, dependency updates and iterative improvements after your platform is live.' },
    ],
    useCases: [
      { title: 'Launch a SaaS Product', blurb: 'Take an idea to a multi-tenant, subscription-ready product with billing and onboarding built in.' },
      { title: 'Client Portals', blurb: 'Give customers a branded space to view, request, pay and communicate — reducing manual back-and-forth.' },
      { title: 'Scale Traffic Confidently', blurb: 'Re-architect bottlenecks so a marketing spike or growing user base does not break the experience.' },
      { title: 'Move to the Cloud', blurb: 'Migrate from hosting that limits you to cloud infrastructure with proper environments and backups.' },
      { title: 'Integrate the Stack', blurb: 'Connect your website, CRM, payments and operations tools so data flows without manual re-entry.' },
      { title: 'Modernise a Legacy System', blurb: 'Rebuild ageing web software on a modern foundation incrementally, without a risky big-bang rewrite.' },
    ],
    stack: [
      { group: 'Frontend development', items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
      { group: 'Backend development', items: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'REST APIs'] },
      { group: 'Databases & storage', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis'] },
      { group: 'Cloud & deployment', items: ['AWS', 'Google Cloud', 'Docker', 'Git', 'CI/CD', 'Netlify', 'Render'] },
    ],
    processTitle: 'Engineering That Ships, Then Keeps Shipping.',
    processIntro:
      'Architecture first, incremental delivery after — every platform is planned for the traffic, team and changes it will actually face, then released in reviewable slices.',
    steps: [
      { title: 'Requirements & architecture', blurb: 'We define users, roles, data model, integrations and non-functional needs, then agree the technical plan.' },
      { title: 'UX and interface build', blurb: 'Responsive, accessible interfaces are designed and built against the workflows your users depend on.' },
      { title: 'Backend & integrations', blurb: 'APIs, data layer, payments and third-party connections are implemented with tests where they matter.' },
      { title: 'Testing & performance review', blurb: 'Functional, security and performance checks run before release, with findings documented and fixed.' },
      { title: 'Launch, monitor & iterate', blurb: 'Deploy with monitoring in place, then improve in cycles based on real usage and your roadmap.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — scheduled demos and written updates keep distributed stakeholders in step at every release.',
    related: [
      { title: 'Web Development', to: '/services/frontend-development' },
      { title: 'Cloud & DevOps', to: '/services/cloud-devops' },
      { title: 'Custom Software Development', to: '/services/business-solutions' },
      { title: 'AI Development', to: '/services/ai-development' },
      { title: 'AI & Business Automation', to: '/services/ai-automations' },
      { title: 'Mobile App Development', to: '/services/mobile-development' },
    ],
    faqs: [
      { q: 'What is the difference between a website and a web platform?', a: 'A website presents information. A web platform does work — logins, roles, data, transactions and workflows. If your users sign in and act rather than just read, you need platform engineering, and that is where we focus.' },
      { q: 'Can you build a multi-tenant SaaS product?', a: 'Yes. We build tenant isolation, subscription billing, onboarding and admin tooling — the fundamentals a SaaS product needs to serve many customers safely from one codebase.' },
      { q: 'Which cloud provider should we use?', a: 'It depends on your traffic, integrations, team skills and budget. We work with AWS and Google Cloud and recommend a fit based on your requirements — not on a default preference.' },
      { q: 'How do you keep the platform fast?', a: 'Performance work is planned, not accidental: optimised assets, caching, efficient data queries and rendering choices are reviewed as part of development, and we measure against targets agreed in scope.' },
      { q: 'Do you maintain the platform after launch?', a: 'Yes. We offer ongoing support for monitoring, dependency updates, fixes and iterative improvements, defined in a maintenance agreement alongside your project.' },
      { q: 'How do you approach security?', a: 'Authentication, role-based access, input validation, encryption in transit and audit trails are built in from the foundation — and reviewed against the specific risks of your platform before launch.' },
      { q: 'How much does a web platform cost?', a: 'Cost depends on features, integrations, design, security and infrastructure. We provide a project-specific estimate after understanding your requirements — there is no fixed price list.' },
    ],
    metaTitle: 'Web, Cloud & SaaS Engineering Services | SoSapient',
    metaDescription:
      'SoSapient engineers web applications, cloud architecture and multi-tenant SaaS platforms — scalable, secure and maintainable, with source code you own.',
    keywords: ['Web Application Development Company', 'SaaS Development Services', 'Cloud Engineering Services', 'Custom Web Platform Development', 'SaaS Product Development', 'Cloud Migration Company'],
  },

  /* ------------------ E-Commerce, CMS & Marketplaces ----------------- */
  {
    slug: 'ecommerce-cms-marketplaces',
    name: 'E-Commerce, CMS & Marketplaces',
    icon: 'commerce',
    gradient: 'from-orange-500 to-amber-500',
    eyebrow: 'Engineering Domain · Commerce & Content',
    h1: 'E-Commerce, CMS & Marketplace Development Services',
    headline: 'Storefronts, content and marketplaces built to sell.',
    intro: [
      'Commerce software is where design, payments, inventory and content meet — and where small failures cost real revenue. A storefront must be fast on a phone, honest about stock, simple at checkout and easy for your team to run.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, building online stores, content platforms and multi-vendor marketplaces for brands, retailers and entrepreneurs.',
      'From payment gateways and order management to content workflows and replatforming migrations, we build the commercial engine behind your customers’ experience.',
    ],
    trust: [
      'Stores, marketplaces and content platforms end-to-end',
      'Payment and logistics integrations of your choice',
      'Admin tools your team can actually operate',
      'Delivered remotely from our Ujjain head office',
    ],
    capabilities: [
      { title: 'Online Stores', blurb: 'Fast, mobile-first storefronts with product search, filters, carts and checkout tuned for real buyers.' },
      { title: 'Multi-vendor Marketplaces', blurb: 'Seller onboarding, commissions, split orders and vendor dashboards for two-sided marketplaces.' },
      { title: 'Headless & Custom CMS', blurb: 'Content architectures that let marketing publish quickly without engineering tickets.' },
      { title: 'Payment Integrations', blurb: 'Cards, wallets, netbanking and gateway flows through the provider you choose for your market.' },
      { title: 'Order & Inventory Management', blurb: 'Orders, stock, returns and fulfilment workflows that stay accurate across channels.' },
      { title: 'Subscriptions & Billing', blurb: 'Recurring orders, plan changes and dunning flows for subscription-based businesses.' },
      { title: 'Migrations & Replatforming', blurb: 'Move products, customers and orders from an existing platform with data reconciled at every step.' },
      { title: 'Storefront Performance & UX', blurb: 'Page speed, checkout friction and mobile experience treated as revenue infrastructure.' },
    ],
    useCases: [
      { title: 'D2C Brand Store', blurb: 'A branded storefront with campaigns, collections and a checkout that holds up on mobile.' },
      { title: 'B2B Wholesale Portal', blurb: 'Customer-specific pricing, credit workflows and reorder flows for wholesale buyers.' },
      { title: 'Multi-vendor Marketplace', blurb: 'Onboard sellers, split orders and payouts, and give each vendor their own dashboard.' },
      { title: 'Content-led Commerce', blurb: 'Pair editorial content with shopping so discovery and purchase happen in one experience.' },
      { title: 'Subscription Business', blurb: 'Recurring deliveries or memberships with plan management and reliable billing.' },
      { title: 'Regional Payments', blurb: 'Offer the payment methods your customers actually prefer in their market.' },
    ],
    stack: [
      { group: 'Storefront & content', items: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'] },
      { group: 'Backend & commerce logic', items: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'REST APIs'] },
      { group: 'Data & storage', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis'] },
      { group: 'Payments & delivery', items: ['Payment gateways', 'Razorpay', 'Cloud hosting', 'Docker', 'CI/CD', 'Netlify'] },
    ],
    processTitle: 'From Catalogue to Checkout, Built Properly.',
    processIntro:
      'We design the commercial flow first — catalogue, cart, payment, fulfilment, returns — then build the storefront and admin around it so customers and your team both get a smooth ride.',
    steps: [
      { title: 'Commerce discovery', blurb: 'Products, pricing rules, markets, payment methods, logistics and the content workflow are mapped in writing.' },
      { title: 'Experience design', blurb: 'Storefront and admin UX are designed mobile-first, with checkout treated as the priority screen.' },
      { title: 'Build & integrate', blurb: 'Catalogue, cart, payments, orders and integrations are built in reviewable slices with your team involved.' },
      { title: 'Content & catalogue load', blurb: 'Real products, categories and content are loaded, migrated and validated before anything goes live.' },
      { title: 'Launch & optimise', blurb: 'Go live with monitoring, then improve speed, merchandising and flows based on real customer behaviour.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — launch checklists, demos and written updates keep every release controlled.',
    related: [
      { title: 'Custom Software Development', to: '/services/business-solutions' },
      { title: 'Web Development', to: '/services/frontend-development' },
      { title: 'Cloud & DevOps', to: '/services/cloud-devops' },
      { title: 'Digital Marketing', to: '/services/digital-marketing' },
      { title: 'AI & Business Automation', to: '/services/ai-automations' },
      { title: 'Mobile App Development', to: '/services/mobile-development' },
    ],
    faqs: [
      { q: 'Should we build a custom store or use Shopify/WooCommerce?', a: 'If standard platforms cover your catalogue, markets and workflows, they can be a sensible start. When custom pricing, complex fulfilment, unique integrations or a distinct brand experience matter, a custom build fits better. We help you weigh both before you commit.' },
      { q: 'Which payment gateways can you integrate?', a: 'We integrate the gateways that support your market and business model — cards, wallets, netbanking and UPI-style flows — including Razorpay and international providers. The choice of provider stays with you.' },
      { q: 'Can you build a multi-vendor marketplace?', a: 'Yes — seller onboarding, vendor profiles, commission rules, split orders, payouts and vendor dashboards, designed around how your marketplace model actually works.' },
      { q: 'Can you migrate our existing store?', a: 'Yes. Products, customers, orders and content are migrated with trial runs and reconciliation reports, so nothing goes live until the data checks out.' },
      { q: 'Will my store be SEO-friendly?', a: 'We build crawlable structure, clean URLs, metadata, sitemaps and fast pages — the foundations search engines need. Rankings themselves depend on competition and authority, so no one can honestly guarantee position one.' },
      { q: 'How do you handle returns and refunds?', a: 'Return and refund workflows are designed into the order system — states, notifications and admin actions defined around your actual policy.' },
      { q: 'How much does an e-commerce build cost?', a: 'Cost depends on catalogue size, integrations, design and custom functionality. We provide a project-specific estimate after understanding your requirements — there is no fixed price list.' },
    ],
    metaTitle: 'E-Commerce, CMS & Marketplace Development | SoSapient',
    metaDescription:
      'SoSapient builds online stores, multi-vendor marketplaces and content platforms with payment, order and inventory integrations of your choice.',
    keywords: ['E-Commerce Development Company', 'Online Store Development', 'Marketplace Development Services', 'Custom CMS Development', 'WooCommerce Alternative', 'Headless Commerce Development'],
  },

  /* --------------------- Mobile Applications & Design ----------------- */
  {
    slug: 'mobile-applications-design',
    name: 'Mobile Applications & Design',
    icon: 'mobile',
    gradient: 'from-emerald-500 to-teal-500',
    eyebrow: 'Engineering Domain · Mobile',
    h1: 'Mobile Application Design & Development Services',
    headline: 'Mobile apps people keep on their home screen.',
    intro: [
      'A mobile app is the most personal software a business can ship — it lives on the customer’s home screen and judges you with every tap. Success comes from a clear job, an interface that respects the thumb and performance that holds up on real devices.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, designing and building Android, iOS and cross-platform applications for customer-facing and internal use.',
      'From first wireframe to store submission and post-launch updates, we own the whole mobile journey — including the backend that keeps the app honest and fast.',
    ],
    trust: [
      'Android, iOS and cross-platform development',
      'UI/UX design included, not bolted on',
      'Backend APIs and store submission support',
      'Delivered remotely from our Ujjain head office',
    ],
    capabilities: [
      { title: 'Android Development', blurb: 'Native Android applications built for the device range your audience actually uses.' },
      { title: 'iOS Development', blurb: 'iPhone and iPad applications that feel at home in the Apple ecosystem.' },
      { title: 'Cross-platform (React Native)', blurb: 'One codebase for both platforms when speed and shared logic matter more than native-only features.' },
      { title: 'UI/UX Design', blurb: 'Wireframes, prototypes and interface design focused on clarity, accessibility and conversion.' },
      { title: 'App Backends & APIs', blurb: 'Secure APIs, authentication and data sync that keep the app reliable behind the scenes.' },
      { title: 'Push & Messaging', blurb: 'Notifications, reminders and deep links used thoughtfully — helpful, never noisy.' },
      { title: 'Store Submission Support', blurb: 'Build preparation, listing assets and submission guidance for Play Store and App Store.' },
      { title: 'Analytics & Maintenance', blurb: 'Crash reporting, usage analytics and updates after launch to keep the app healthy.' },
    ],
    useCases: [
      { title: 'Customer-facing App', blurb: 'Give customers browsing, booking, ordering and support in one branded experience.' },
      { title: 'Booking & Scheduling', blurb: 'Appointments, classes and reservations with reminders that cut no-shows.' },
      { title: 'Field & Delivery Teams', blurb: 'Offline-tolerant apps for staff on the move — tasks, photos, proofs and status updates.' },
      { title: 'Loyalty & Engagement', blurb: 'Points, offers and messaging that bring customers back without feeling spammy.' },
      { title: 'Internal Operations', blurb: 'Replace paper and chat-group processes with structured mobile workflows.' },
      { title: 'MVP Launch', blurb: 'Ship a focused first version to real users, learn fast and iterate with evidence.' },
    ],
    stack: [
      { group: 'Mobile development', items: ['React Native', 'Kotlin', 'Android', 'iOS'] },
      { group: 'App interfaces', items: ['React.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
      { group: 'Backend for apps', items: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'MySQL'] },
      { group: 'Cloud & delivery', items: ['AWS', 'Google Cloud', 'Docker', 'Git', 'CI/CD'] },
    ],
    processTitle: 'Designed for Thumbs, Engineered for Scale.',
    processIntro:
      'We design the screens and the flows first, prove them with prototypes, then build the app and its backend in parallel so the first release is genuinely usable — not just functional.',
    steps: [
      { title: 'Discovery & user flows', blurb: 'Who uses the app, on what devices, for which jobs — mapped into flows before pixels.' },
      { title: 'UX/UI design', blurb: 'Wireframes and clickable prototypes reviewed with you, then polished interface design.' },
      { title: 'Development', blurb: 'App and backend are built in sprints with working builds to test at every milestone.' },
      { title: 'Testing on real devices', blurb: 'Functional, performance and device-compatibility testing across the screen sizes that matter.' },
      { title: 'Launch & post-launch care', blurb: 'Store submission support, monitoring, crash fixes and iterative updates after release.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — scheduled demo builds and written updates keep you close to progress on every sprint.',
    related: [
      { title: 'Mobile App Development', to: '/services/mobile-development' },
      { title: 'Web Development', to: '/services/frontend-development' },
      { title: 'Custom Software Development', to: '/services/business-solutions' },
      { title: 'AI Development', to: '/services/ai-development' },
      { title: 'Cloud & DevOps', to: '/services/cloud-devops' },
      { title: 'Digital Marketing', to: '/services/digital-marketing' },
    ],
    faqs: [
      { q: 'Native or cross-platform — which should we choose?', a: 'Cross-platform with React Native suits most products: one codebase, both stores, faster delivery. Native is worth it when you depend on deep platform-specific features or extreme performance. We recommend based on your requirements, not a default.' },
      { q: 'Is UI/UX design included?', a: 'Yes. Flows, wireframes and interface design come before development — the app is designed for clarity and real-device use, not assembled from templates.' },
      { q: 'Do you build the backend too?', a: 'Yes. Apps need APIs, authentication and data sync behind them; we build and maintain the full stack so there is one accountable team.' },
      { q: 'Will you publish it to the Play Store and App Store?', a: 'We prepare the build, listing assets and documentation and support you through submission. Final approval always sits with the platform, and we design to their current guidelines to avoid avoidable rejections.' },
      { q: 'How long does an app take?', a: 'Timelines depend on scope and platforms. A focused MVP can take a few weeks; a feature-rich product takes several months. You receive a written scope with a timeline before development starts.' },
      { q: 'How much does mobile app development cost?', a: 'Cost depends on platforms, features, design and backend complexity. We provide a project-specific estimate after understanding your requirements — there is no fixed price list.' },
      { q: 'What happens after launch?', a: 'We monitor crashes and usage, fix issues, and iterate on new versions with you — support terms are defined alongside your project agreement.' },
    ],
    metaTitle: 'Mobile App Design & Development Services | SoSapient',
    metaDescription:
      'SoSapient designs and builds Android, iOS and cross-platform mobile apps — UI/UX, backend APIs, store submission and post-launch support.',
    keywords: ['Mobile App Development Company', 'Android App Development', 'iOS App Development', 'React Native Development', 'App Design Services', 'Cross Platform App Development'],
  },

  /* ------------------ Digital Marketing & Social Media --------------- */
  {
    slug: 'digital-marketing-social-media',
    name: 'Digital Marketing & Social Media',
    icon: 'marketing',
    gradient: 'from-pink-500 to-rose-500',
    eyebrow: 'Engineering Domain · Growth & Marketing',
    h1: 'Digital Marketing & Social Media Services',
    headline: 'Be found, be chosen, and keep the conversation going.',
    intro: [
      'Great products die in silence. Digital marketing is how the right people discover you, trust you and reach out — through search, social, content and campaigns that work together instead of in silos.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, combining technical SEO, content, social media and performance campaigns for businesses that want measurable enquiry flow, not vanity metrics.',
      'Because we build software too, our marketing lands on fast, well-structured websites — and everything we run is measured, reported and adjusted against goals we agree up front.',
    ],
    trust: [
      'SEO, content, social and campaigns under one roof',
      'Technical depth most agencies do not have',
      'Transparent reporting against agreed goals',
      'Delivered remotely from our Ujjain head office',
    ],
    capabilities: [
      { title: 'Search Engine Optimisation', blurb: 'Technical fixes, site structure, metadata and content work aimed at sustainable organic visibility.' },
      { title: 'Local SEO & Listings', blurb: 'Google Business Profile, citations and location pages that help nearby customers find you.' },
      { title: 'Social Media Marketing', blurb: 'Platform-native content and community management for the channels your audience actually uses.' },
      { title: 'Content Strategy & Creation', blurb: 'Topic planning, articles, landing copy and creative that answers what your buyers search for.' },
      { title: 'Performance Campaigns', blurb: 'Paid campaigns with dedicated landing pages, tracked end to end from click to enquiry.' },
      { title: 'Email & Lifecycle Marketing', blurb: 'Newsletters, drip sequences and re-engagement flows that keep warm leads moving.' },
      { title: 'Analytics & Reporting', blurb: 'Clean measurement setup and plain-language reports — what ran, what worked, what changes next.' },
      { title: 'Conversion-focused UX', blurb: 'Landing page and form improvements that remove friction between interest and enquiry.' },
    ],
    useCases: [
      { title: 'Get Discovered Locally', blurb: 'Show up when nearby customers search for what you sell — maps, listings and local pages aligned.' },
      { title: 'Generate Qualified Enquiries', blurb: 'Attract people already looking for your service, with pages built to turn visits into leads.' },
      { title: 'Launch a Campaign', blurb: 'Product, seasonal or event campaigns with creative, landing pages and tracking in one place.' },
      { title: 'Build an Audience', blurb: 'Consistent social content that grows a real following of people who can become customers.' },
      { title: 'Nurture Warm Leads', blurb: 'Email sequences that educate and follow up so leads do not go cold between touchpoints.' },
      { title: 'Measure What Works', blurb: 'Dashboards that connect spend to enquiries, so budget follows evidence instead of habit.' },
    ],
    stack: [
      { group: 'Search & analytics', items: ['Google Search Console', 'Google Analytics', 'Technical SEO', 'Schema markup', 'Sitemaps'] },
      { group: 'Content & social', items: ['Content planning', 'Blog & landing copy', 'Social calendars', 'Creative assets'] },
      { group: 'Campaigns & email', items: ['Paid search', 'Paid social', 'Landing pages', 'Email sequences'] },
      { group: 'The platform underneath', items: ['React.js', 'Next.js', 'Tailwind CSS', 'Performance tuning', 'CI/CD'] },
    ],
    processTitle: 'Goals First, Channels Second.',
    processIntro:
      'We agree what a win looks like — enquiries, calls, sign-ups — then choose channels, build the assets, launch, measure and adjust. No channel runs without a reason and a report.',
    steps: [
      { title: 'Goal & audience definition', blurb: 'What success means, who you sell to, and what they search for and care about — written down.' },
      { title: 'Audit & plan', blurb: 'We audit your current site, listings and channels, then prioritise the work with the clearest path to impact.' },
      { title: 'Build the assets', blurb: 'Pages, content, profiles and creative are produced — technical SEO fixes ship alongside.' },
      { title: 'Launch & track', blurb: 'Campaigns and content go live with measurement in place from day one.' },
      { title: 'Report & refine', blurb: 'Regular plain-language reports, then we double down on what works and stop what does not.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — scheduled reviews and written reports keep marketing decisions transparent.',
    related: [
      { title: 'Digital Marketing', to: '/services/digital-marketing' },
      { title: 'Web Development', to: '/services/frontend-development' },
      { title: 'AI & Business Automation', to: '/services/ai-automations' },
      { title: 'Custom Software Development', to: '/services/business-solutions' },
      { title: 'Cloud & DevOps', to: '/services/cloud-devops' },
      { title: 'AI Development', to: '/services/ai-development' },
    ],
    faqs: [
      { q: 'How long until digital marketing shows results?', a: 'It depends on your starting point, competition and channel. Technical fixes can change quickly; organic authority and audience growth build over months. We set expectations honestly in the plan and report progress from the first month.' },
      { q: 'Do you guarantee first-page rankings?', a: 'No — and you should be sceptical of anyone who does. No agency controls search rankings. We follow proven technical and content practices, measure results and keep improving, which is the only sustainable path to visibility.' },
      { q: 'Which channels should we be on?', a: 'Wherever your customers actually look. We recommend channels based on your audience and goals — not on trends — and are happy to run fewer channels well rather than everything poorly.' },
      { q: 'Do you create the content?', a: 'Yes — strategy, articles, landing copy, social content and creative assets are part of what we do, with your review built into the workflow.' },
      { q: 'How is ad spend handled?', a: 'Media budget is separate from service fees and paid directly to the platforms under your accounts, so you keep full ownership and visibility of spend.' },
      { q: 'How do you report performance?', a: 'Plain-language reporting against the goals we agreed — traffic, enquiries, calls, conversions and cost where applicable — with clear next actions after every review.' },
      { q: 'Do you manage social media accounts?', a: 'Yes. We can plan, create, schedule and engage across your channels, or work alongside your in-house team with a shared calendar and clear responsibilities.' },
    ],
    metaTitle: 'Digital Marketing & Social Media Services | SoSapient',
    metaDescription:
      'SoSapient delivers SEO, local SEO, content, social media and performance campaigns with transparent reporting — measured against goals you agree.',
    keywords: ['Digital Marketing Company', 'SEO Services', 'Social Media Marketing Agency', 'Local SEO Services', 'Content Marketing Company', 'Performance Marketing Services'],
  },

  /* -------------------- Hire Dedicated Developers --------------------- */
  {
    slug: 'hire-dedicated-developers',
    name: 'Hire Dedicated Developers',
    icon: 'hire',
    gradient: 'from-primary-600 to-secondary-600',
    eyebrow: 'Engineering Domain · Team Augmentation',
    h1: 'Hire Dedicated Software Developers',
    headline: 'Extend your team with engineers who deliver.',
    intro: [
      'Hiring is slow, contracts are rigid and the skill you need this quarter is different from last quarter. Dedicated developers close that gap — skilled engineers who plug into your workflow, understand your codebase and ship alongside your team.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, providing dedicated frontend, backend, full-stack, mobile and AI developers for startups and established businesses worldwide.',
      'You get direct communication, transparent work habits and the flexibility to scale the team up or down as priorities shift — without the overhead of traditional hiring.',
    ],
    trust: [
      'Frontend, backend, full-stack, mobile and AI engineers',
      'Direct communication with your developers',
      'Scale up or down as priorities change',
      'Delivered from our Ujjain head office, working in your hours',
    ],
    capabilities: [
      { title: 'Frontend Developers', blurb: 'React, Next.js and TypeScript engineers for interfaces, dashboards and design-system work.' },
      { title: 'Backend Developers', blurb: 'Node.js, Express and API engineers who build the logic your product depends on.' },
      { title: 'Full-stack Developers', blurb: 'End-to-end engineers comfortable owning features from database to interface.' },
      { title: 'Mobile Developers', blurb: 'React Native and Kotlin developers for apps that must perform on real devices.' },
      { title: 'AI Engineers', blurb: 'Developers who integrate LLMs, RAG and automations into production products responsibly.' },
      { title: 'QA & Testing', blurb: 'Manual and automated testing embedded in the team, so quality is not an afterthought.' },
      { title: 'Direct Communication', blurb: 'Talk to the people writing the code — through your tools, in scheduled overlap hours.' },
      { title: 'Flexible Scaling', blurb: 'Add capacity for a crunch, pause when you do not, and grow the team as the product grows.' },
    ],
    useCases: [
      { title: 'Fill a Skill Gap', blurb: 'Bring in expertise you lack internally without a six-month hiring cycle.' },
      { title: 'Accelerate a Roadmap', blurb: 'Add parallel capacity so two features ship at once instead of one after another.' },
      { title: 'Overflow Capacity', blurb: 'Cover sprint commitments when your permanent team is already at full load.' },
      { title: 'Long-term Product Team', blurb: 'Build a stable squad that grows deep knowledge of your product over time.' },
      { title: 'Speed Up a Proof of Concept', blurb: 'Validate an idea quickly with focused engineers before committing to a full build.' },
      { title: 'Extend Your Working Day', blurb: 'With our IST working hours, overlap windows cover APAC, Europe and the Americas.' },
    ],
    stack: [
      { group: 'Frontend developers', items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
      { group: 'Backend developers', items: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'REST APIs'] },
      { group: 'Data & mobile', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'React Native', 'Kotlin'] },
      { group: 'AI & delivery', items: ['OpenAI', 'Google Gemini', 'RAG', 'n8n', 'Docker', 'Git', 'CI/CD'] },
    ],
    processTitle: 'Ramp-up Without the Friction.',
    processIntro:
      'We define the role, match engineers to your stack and workflow, onboard them into your tools and cadence, then keep the engagement transparent with demos and written updates.',
    steps: [
      { title: 'Role & requirement discussion', blurb: 'Skills, seniority, time-zone overlap, tools and how your team works today — captured in writing.' },
      { title: 'Skill matching', blurb: 'We shortlist engineers whose experience fits your stack, with profiles for you to review.' },
      { title: 'Onboarding & access', blurb: 'Repositories, environments and communication channels set up so day one is productive.' },
      { title: 'Sprints & demos', blurb: 'Work runs in your cadence with working software shown at each milestone and decisions documented.' },
      { title: 'Review & scale', blurb: 'Regular performance check-ins, then grow, adjust or reshape the team as priorities change.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — IST working hours overlap with APAC mornings, European afternoons and US evenings.',
    related: [
      { title: 'Custom Software Development', to: '/services/business-solutions' },
      { title: 'Web Development', to: '/services/frontend-development' },
      { title: 'Mobile App Development', to: '/services/mobile-development' },
      { title: 'AI Development', to: '/services/ai-development' },
      { title: 'ERP Development', to: '/services/erp-development' },
      { title: 'Cloud & DevOps', to: '/services/cloud-devops' },
    ],
    faqs: [
      { q: 'How quickly can a developer start?', a: 'After a requirement discussion and agreement on the role, we shortlist engineers and confirm start dates based on availability and fit — timelines are confirmed with you during scoping rather than promised up front.' },
      { q: 'How do the developers communicate with our team?', a: 'Directly — through your chosen tools (Slack, Teams, email, your tracker) with scheduled calls in your overlap hours. You talk to the people writing the code, not an account manager relay.' },
      { q: 'Who manages the developers day to day?', a: 'Either way works: your team can direct them as in-house staff, or we provide structure with our leads. The arrangement is defined in the engagement so responsibilities stay unambiguous.' },
      { q: 'What about confidentiality and intellectual property?', a: 'Non-disclosure and IP terms are part of the project agreement — code, documentation and work product are yours as defined in your contract.' },
      { q: 'Can we hire a full team instead of one developer?', a: 'Yes. Teams can include frontend, backend, mobile, AI and QA, coordinated by a lead if needed — assembled around your roadmap.' },
      { q: 'How does engagement and billing work?', a: 'Engagement models (dedicated monthly capacity or project-based) and commercial terms are defined per agreement after we understand your requirements — there is no one-size rate card.' },
      { q: 'What if the fit is not right?', a: 'Tell us early. We discuss the concern, adjust the matching and reshape the arrangement — the goal is a team you actually want to keep working with.' },
    ],
    metaTitle: 'Hire Dedicated Developers — Team Augmentation | SoSapient',
    metaDescription:
      'Hire dedicated frontend, backend, full-stack, mobile and AI developers from SoSapient — direct communication, flexible scaling, code you own.',
    keywords: ['Hire Dedicated Developers', 'Offshore Development Team', 'Hire React Developer', 'Hire Node.js Developer', 'Team Augmentation Services', 'Hire Full Stack Developer'],
  },
];

/** Explicit route slugs — consumed by src/App.tsx (no catch-all). */
export const DOMAIN_LANDING_SLUGS: string[] = DOMAIN_PAGES.map((d) => d.slug);

export const domainBySlug = (slug: string): DomainPage | undefined =>
  DOMAIN_PAGES.find((d) => d.slug === slug);

/* --------------------------- SEO helpers --------------------------- */

export const domainMetaDescription = (d: DomainPage): string => d.metaDescription;

export const domainKeywords = (d: DomainPage): string =>
  [d.metaTitle.replace(' | SoSapient', ''), ...d.keywords].join(', ');
