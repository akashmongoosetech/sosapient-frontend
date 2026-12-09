/**
 * Local landing pages (Step 6 of the SEO/GEO plan).
 *
 * One entry per indexable location URL listed in STATIC_ROUTES
 * (scripts/lib/routes.mjs). Keep that list and this file in sync — the
 * sitemap generator and the prerenderer both read the route list, and this
 * file is what actually renders the page.
 *
 * FACTS — never contradict these:
 *   - Ujjain (M.P.) is the ONLY office (HQ), with a published address.
 *   - Indore (M.P.) and Bhopal (M.P.) are SERVICE AREAS ONLY — SoSapient
 *     works with clients in both cities but has no office in either.
 *     Never write copy that implies an office in Indore or Bhopal.
 *   - No invented numbers, awards, ratings, clients or reviews.
 */

export interface LocationFaq {
  q: string;
  a: string;
}

export interface LocationUseCase {
  title: string;
  blurb: string;
}

export interface LocationPage {
  /** URL segment, e.g. "it-company-indore" → https://sosapient.in/it-company-indore */
  slug: string;
  /** City name as displayed, e.g. "Indore" */
  city: string;
  /** true only for Ujjain (HQ) and Indore — never for Bhopal. */
  hasOffice: boolean;
  /** Short label for the office/service-area chip. */
  presenceLabel: string;
  /** Primary keyword phrase this page targets. */
  keyword: string;
  title: string;
  metaDescription: string;
  h1: string;
  /** Two short intro paragraphs under the H1. */
  intro: string[];
  /** Service slugs from src/data/services.ts (names resolved at render). */
  serviceSlugs: string[];
  useCases: LocationUseCase[];
  faqs: LocationFaq[];
  /** Related internal links shown at the bottom (path + label). */
  relatedLinks: { to: string; label: string }[];
}

const COMMON_FAQS: LocationFaq[] = [
  {
    q: 'Does SoSapient work with clients outside this city?',
    a: 'Yes. SoSapient is headquartered in Ujjain and works with clients in Indore, across India and worldwide. Projects are run remotely with scheduled calls, written updates and shared documentation.',
  },
  {
    q: 'What technologies does SoSapient use?',
    a: 'Core work is built on React, Node.js, TypeScript, MongoDB, PostgreSQL and cloud platforms such as AWS and Azure. AI projects use LLM APIs, vector databases for RAG, and workflow-automation tooling — the exact stack is chosen per project during discovery.',
  },
  {
    q: 'How does a project usually start?',
    a: 'A short discovery call to understand goals and constraints, then a written scope with deliverables, timeline and cost. Development runs in visible stages with regular demos, so you review progress before each phase closes.',
  },
  {
    q: 'Do you offer ongoing support after launch?',
    a: 'Yes. Post-launch support covers monitoring, bug fixes, security patches and iterative improvements. Support is agreed as a monthly retainer or per-request basis, depending on the project.',
  },
  {
    q: 'How do I get a quote?',
    a: 'Send a short brief through the contact page or email admin@sosapient.in. You will get a response with clarifying questions first, then a written scope and estimate — no obligation.',
  },
];

export const LOCATIONS: LocationPage[] = [
  /* ---------------------------- INDORE (service area) ---------------------------- */
  {
    slug: 'it-company-indore',
    city: 'Indore',
    hasOffice: false,
    presenceLabel: 'Serving Indore · no office here',
    keyword: 'IT company in Indore',
    title: 'IT Company in Indore | Custom Software & Web Development | SoSapient',
    metaDescription:
      'SoSapient delivers IT services in Indore — custom web apps, cloud solutions and business software for clients in Indore and worldwide, from our head office in Ujjain.',
    h1: 'IT Company in Indore',
    intro: [
      'SoSapient delivers IT services to businesses in Indore, Madhya Pradesh — designing and building custom websites, web applications, cloud infrastructure and business software for local and international clients, from its head office in Ujjain.',
      'From product design through development, testing and deployment, every project is delivered by a senior team with a written scope, staged demos and clear ownership — no hand-offs to junior crews after the sales call.',
    ],
    serviceSlugs: [
      'frontend-development',
      'backend-development',
      'cloud-devops',
      'security-testing',
      'custom-crm-development',
      'saas-product-development',
    ],
    useCases: [
      {
        title: 'Custom business web apps',
        blurb: 'Internal tools, customer portals and dashboards built around your actual workflow instead of forcing the business into off-the-shelf software.',
      },
      {
        title: 'Website builds & rebuilds',
        blurb: 'Fast, accessible marketing sites and e-commerce front-ends with clean performance scores and a content structure search engines can read.',
      },
      {
        title: 'Cloud setup & migration',
        blurb: 'Moving hosting to AWS or Azure with CI/CD pipelines, monitoring and cost controls, so releases stop depending on one developer’s laptop.',
      },
      {
        title: 'Security & performance audits',
        blurb: 'Reviewing an existing codebase for vulnerabilities, slow queries and fragile dependencies, then fixing them in prioritised order.',
      },
    ],
    faqs: COMMON_FAQS,
    relatedLinks: [
      { to: '/services', label: 'All services' },
      { to: '/ai-company-indore', label: 'AI company in Indore' },
      { to: '/software-development-indore', label: 'Software development in Indore' },
      { to: '/software-company-in-indore', label: 'Indore city page' },
      { to: '/contact', label: 'Contact SoSapient' },
    ],
  },
  {
    slug: 'ai-company-indore',
    city: 'Indore',
    hasOffice: false,
    presenceLabel: 'Serving Indore · no office here',
    keyword: 'AI company in Indore',
    title: 'AI Company in Indore | AI Development & Automation | SoSapient',
    metaDescription:
      'SoSapient delivers AI development in Indore — AI assistants, RAG systems, chatbots and workflow automation for businesses in Indore and beyond, run from our head office in Ujjain.',
    h1: 'AI Company in Indore',
    intro: [
      'SoSapient delivers AI development and automation to businesses in Indore, Madhya Pradesh — building AI assistants, retrieval-augmented chatbots, document-processing systems and workflow automation that plug into the tools a business already uses, from its head office in Ujjain.',
      'AI work starts from a concrete business problem, not a demo. We define what “correct” looks like, measure it against your real data, and only then decide whether a model-based approach is actually the right one.',
    ],
    serviceSlugs: [
      'ai-development',
      'ai-automations',
      'chatbot-development',
      'rag-system-integration',
      'ai-solutions',
      'business-solutions',
    ],
    useCases: [
      {
        title: 'Customer support assistants',
        blurb: 'AI chatbots trained on your own documentation that answer consistently, escalate the ambiguous cases to humans and cut first-response time.',
      },
      {
        title: 'Document & data processing',
        blurb: 'Extracting structured information from invoices, forms, contracts and reports so the data lands in your systems without manual re-entry.',
      },
      {
        title: 'Workflow automation',
        blurb: 'Connecting CRM, email, spreadsheets and back-office tools so repetitive multi-step tasks run on rules and schedules instead of people.',
      },
      {
        title: 'Internal knowledge search (RAG)',
        blurb: 'Retrieval systems over your policies, tickets and wikis, with answers that cite the source documents rather than inventing them.',
      },
    ],
    faqs: COMMON_FAQS,
    relatedLinks: [
      { to: '/services/ai-development', label: 'AI development service' },
      { to: '/it-company-indore', label: 'IT company in Indore' },
      { to: '/software-company-in-indore', label: 'Indore city page' },
      { to: '/industries/artificial-intelligence-automation', label: 'AI & automation industries' },
      { to: '/contact', label: 'Contact SoSapient' },
    ],
  },
  {
    slug: 'software-development-indore',
    city: 'Indore',
    hasOffice: false,
    presenceLabel: 'Serving Indore · no office here',
    keyword: 'software development company in Indore',
    title: 'Custom Software Development Company in Indore | SoSapient',
    metaDescription:
      'SoSapient delivers software development in Indore — custom web, mobile and enterprise software delivered in visible stages, from our head office in Ujjain.',
    h1: 'Software Development Company in Indore',
    intro: [
      'SoSapient builds software for businesses in Indore, Madhya Pradesh — custom web applications, mobile apps, CRM and ERP systems and SaaS products from first specification to production, delivered from its head office in Ujjain.',
      'Development runs in staged phases with a demo at the end of each one. You see working software early, priorities can change between stages, and nothing is billed against work you have not reviewed.',
    ],
    serviceSlugs: [
      'frontend-development',
      'backend-development',
      'mobile-development',
      'ui-ux-design',
      'erp-development',
      'business-solutions',
    ],
    useCases: [
      {
        title: 'CRM built around your sales process',
        blurb: 'Custom CRM development for teams whose pipeline doesn’t fit standard tools — stages, approvals, pricing rules and reports that match how you actually sell.',
      },
      {
        title: 'ERP & operations software',
        blurb: 'Inventory, production, finance and HR modules integrated into one system, replacing spreadsheets that have outgrown themselves.',
      },
      {
        title: 'SaaS product development',
        blurb: 'Multi-tenant architecture, billing integration and an admin layer — taking a product from prototype to a maintainable release.',
      },
      {
        title: 'Legacy system modernisation',
        blurb: 'Rebuilding aging applications in stages, with data migration and parallel running so the business never stops while the stack changes.',
      },
    ],
    faqs: COMMON_FAQS,
    relatedLinks: [
      { to: '/services', label: 'All services' },
      { to: '/it-company-indore', label: 'IT company in Indore' },
      { to: '/software-company-in-indore', label: 'Indore city page' },
      { to: '/case-studies', label: 'Case studies' },
      { to: '/contact', label: 'Contact SoSapient' },
    ],
  },
  {
    slug: 'ai-automation-indore',
    city: 'Indore',
    hasOffice: false,
    presenceLabel: 'Serving Indore · no office here',
    keyword: 'AI automation company in Indore',
    title: 'AI Automation Company in Indore | Workflow Automation | SoSapient',
    metaDescription:
      'SoSapient builds AI automation for businesses in Indore — automated workflows, AI agents and integrations that remove repetitive manual work.',
    h1: 'AI Automation Company in Indore',
    intro: [
      'SoSapient builds AI automation for businesses in Indore, Madhya Pradesh — automated workflows, AI agents and system integrations that take repetitive manual work out of daily operations.',
      'Automation projects begin with a process audit: which steps are repeated, which errors cost the most, and where a rule-based fix is enough. AI is only added where it measurably beats the simpler option.',
    ],
    serviceSlugs: [
      'ai-automations',
      'ai-development',
      'rag-system-integration',
      'business-solutions',
      'custom-crm-development',
      'cloud-devops',
    ],
    useCases: [
      {
        title: 'Lead intake & routing',
        blurb: 'Capturing enquiries from forms, email and ads, enriching them, and routing to the right owner with follow-ups tracked automatically.',
      },
      {
        title: 'Approval & reporting cycles',
        blurb: 'Multi-step approvals, status notifications and recurring reports assembled from live data instead of someone rebuilding the same spreadsheet weekly.',
      },
      {
        title: 'AI agents on your tools',
        blurb: 'Agents that read and write across your CRM, helpdesk and docs through their APIs — scoped tightly so they can only do what they are approved to do.',
      },
      {
        title: 'Back-office document flows',
        blurb: 'Classifying, extracting and filing documents, then triggering the next step — quotes, invoices and onboarding packs moving without manual handling.',
      },
    ],
    faqs: COMMON_FAQS,
    relatedLinks: [
      { to: '/services/ai-automations', label: 'AI automations service' },
      { to: '/ai-company-indore', label: 'AI company in Indore' },
      { to: '/software-company-in-indore', label: 'Indore city page' },
      { to: '/blog', label: 'Automation insights' },
      { to: '/contact', label: 'Contact SoSapient' },
    ],
  },

  /* ------------------------------- UJJAIN (HQ) ------------------------------- */
  {
    slug: 'it-company-ujjain',
    city: 'Ujjain',
    hasOffice: true,
    presenceLabel: 'Head office in Ujjain',
    keyword: 'IT company in Ujjain',
    title: 'IT Company in Ujjain | Head Office of SoSapient | Software & Web',
    metaDescription:
      'SoSapient is an IT company headquartered in Ujjain, Madhya Pradesh — custom software, web development and cloud solutions for clients in Ujjain and worldwide.',
    h1: 'IT Company in Ujjain',
    intro: [
      'SoSapient is an IT company headquartered in Ujjain, Madhya Pradesh — where the company was founded in 2022 and where its head office still sits, at Anand Nagar, Vasant Vihar.',
      'The Ujjain team handles custom web development, software engineering, cloud setup and maintenance for clients across India and abroad, working to a written scope with staged demos and direct access to the people building the product.',
    ],
    serviceSlugs: [
      'frontend-development',
      'backend-development',
      'cloud-devops',
      'ui-ux-design',
      'erp-development',
      'digital-marketing',
    ],
    useCases: [
      {
        title: 'Websites & web applications',
        blurb: 'Marketing sites, customer portals and full web apps built for speed and accessibility, with a content structure that search engines and AI crawlers can read.',
      },
      {
        title: 'Business software from scratch',
        blurb: 'Purpose-built systems for operations that standard software handles badly — designed around your data model, not a vendor’s template.',
      },
      {
        title: 'Cloud & DevOps enablement',
        blurb: 'Environment setup, CI/CD, monitoring and backups, so deployments are routine and a single machine failure is not an outage.',
      },
      {
        title: 'Ongoing maintenance',
        blurb: 'Dependency updates, security patches, performance work and small feature changes on a predictable schedule after launch.',
      },
    ],
    faqs: COMMON_FAQS,
    relatedLinks: [
      { to: '/about', label: 'About SoSapient' },
      { to: '/services', label: 'All services' },
      { to: '/ai-company-ujjain', label: 'AI company in Ujjain' },
      { to: '/software-company-in-ujjain', label: 'Ujjain city page' },
      { to: '/contact', label: 'Contact the Ujjain head office' },
    ],
  },
  {
    slug: 'ai-company-ujjain',
    city: 'Ujjain',
    hasOffice: true,
    presenceLabel: 'Head office in Ujjain',
    keyword: 'AI company in Ujjain',
    title: 'AI Company in Ujjain | AI Development, Chatbots & Automation | SoSapient',
    metaDescription:
      'SoSapient is an AI company headquartered in Ujjain — AI development, chatbots, RAG systems and automation for businesses in Ujjain and worldwide.',
    h1: 'AI Company in Ujjain',
    intro: [
      'SoSapient is an AI company headquartered in Ujjain, Madhya Pradesh — building AI assistants, chatbots, retrieval systems and automation for businesses that need results measured against their own data.',
      'Every AI engagement starts by defining what success looks like in numbers — response accuracy, time saved, error rate — so the decision to keep or drop a model feature is made on evidence, not on a demo video.',
    ],
    serviceSlugs: [
      'ai-development',
      'ai-automations',
      'chatbot-development',
      'rag-system-integration',
      'ai-solutions',
      'security-testing',
    ],
    useCases: [
      {
        title: 'AI chatbots with real knowledge',
        blurb: 'Assistants grounded in your policies, catalogues and tickets — answering from source material and handing off cleanly when confidence is low.',
      },
      {
        title: 'Document intelligence',
        blurb: 'Reading invoices, forms and contracts, extracting the fields you need and pushing them into your systems with an audit trail.',
      },
      {
        title: 'Process automation with AI',
        blurb: 'Where rules alone break down — classification, summarisation and prioritisation of incoming work — AI handles the judgement step, humans keep the final call.',
      },
      {
        title: 'AI integration into existing products',
        blurb: 'Adding search, suggestions or assisted drafting to software you already run, through its existing APIs and permission model.',
      },
    ],
    faqs: COMMON_FAQS,
    relatedLinks: [
      { to: '/services/ai-development', label: 'AI development service' },
      { to: '/it-company-ujjain', label: 'IT company in Ujjain' },
      { to: '/software-company-in-ujjain', label: 'Ujjain city page' },
      { to: '/industries/artificial-intelligence-automation', label: 'AI & automation industries' },
      { to: '/contact', label: 'Contact the Ujjain head office' },
    ],
  },
  {
    slug: 'software-development-ujjain',
    city: 'Ujjain',
    hasOffice: true,
    presenceLabel: 'Head office in Ujjain',
    keyword: 'software development company in Ujjain',
    title: 'Software Development Company in Ujjain | SoSapient',
    metaDescription:
      'SoSapient is a software development company headquartered in Ujjain — custom web, mobile, CRM and ERP software built in visible stages.',
    h1: 'Software Development Company in Ujjain',
    intro: [
      'SoSapient is a software development company headquartered in Ujjain, Madhya Pradesh — the base from which the team has been building software for clients since 2022.',
      'Work is delivered in phases with a working demo at the end of each one, a written scope before development starts, and documentation handed over with the code so the product is maintainable after us, not just with us.',
    ],
    serviceSlugs: [
      'backend-development',
      'mobile-development',
      'custom-crm-development',
      'erp-development',
      'saas-product-development',
      'security-testing',
    ],
    useCases: [
      {
        title: 'CRM & ERP systems',
        blurb: 'Sales, support, inventory and finance software shaped to your process, replacing the patchwork of spreadsheets and disconnected tools.',
      },
      {
        title: 'Mobile app development',
        blurb: 'Cross-platform apps sharing one codebase with the web product, so features ship to both at the same time.',
      },
      {
        title: 'SaaS products',
        blurb: 'Multi-tenant builds with billing, roles and an admin layer — from first prototype through to a release you can sell.',
      },
      {
        title: 'API & integration work',
        blurb: 'Connecting payment gateways, ERPs, messaging channels and third-party services behind one documented API layer.',
      },
    ],
    faqs: COMMON_FAQS,
    relatedLinks: [
      { to: '/services', label: 'All services' },
      { to: '/case-studies', label: 'Case studies' },
      { to: '/software-company-in-ujjain', label: 'Ujjain city page' },
      { to: '/about', label: 'About SoSapient' },
      { to: '/contact', label: 'Contact the Ujjain head office' },
    ],
  },

  /* ---------------------------- BHOPAL (service area) ---------------------------- */
  {
    slug: 'it-company-bhopal',
    city: 'Bhopal',
    hasOffice: false,
    presenceLabel: 'Serving Bhopal · no office here',
    keyword: 'IT company in Bhopal',
    title: 'IT Company in Bhopal | Software & Web Development | SoSapient',
    metaDescription:
      'SoSapient delivers IT services in Bhopal — custom software, web development and cloud solutions for businesses in Bhopal, from our head office in Ujjain.',
    h1: 'IT Company in Bhopal',
    intro: [
      'SoSapient delivers IT services to businesses in Bhopal, Madhya Pradesh — custom software, web development, cloud work and maintenance, delivered remotely from its head office in Ujjain.',
      'There is no SoSapient office in Bhopal; engagements run through scheduled calls, written updates and shared documentation, with the same senior team that builds for our other clients.',
    ],
    serviceSlugs: [
      'frontend-development',
      'backend-development',
      'cloud-devops',
      'security-testing',
      'custom-crm-development',
      'saas-product-development',
    ],
    useCases: [
      {
        title: 'Custom web applications',
        blurb: 'Portals, dashboards and internal tools built for your workflow, with the source code and documentation handed over at the end.',
      },
      {
        title: 'Website development',
        blurb: 'Fast, mobile-first websites structured for search — clean markup, proper headings and metadata that crawlers can index.',
      },
      {
        title: 'Cloud hosting & DevOps',
        blurb: 'Setting up and running cloud environments with backups, monitoring and repeatable deployments for teams in Bhopal.',
      },
      {
        title: 'Software maintenance',
        blurb: 'Taking over existing projects — fixing defects, updating dependencies and improving performance on a scheduled retainer.',
      },
    ],
    faqs: COMMON_FAQS,
    relatedLinks: [
      { to: '/services', label: 'All services' },
      { to: '/ai-company-bhopal', label: 'AI services in Bhopal' },
      { to: '/software-company-in-bhopal', label: 'Bhopal city page' },
      { to: '/it-company-ujjain', label: 'IT company in Ujjain (HQ)' },
      { to: '/contact', label: 'Contact SoSapient' },
    ],
  },
  {
    slug: 'ai-company-bhopal',
    city: 'Bhopal',
    hasOffice: false,
    presenceLabel: 'Serving Bhopal · no office here',
    keyword: 'AI company in Bhopal',
    title: 'AI Company in Bhopal | AI Development & Automation | SoSapient',
    metaDescription:
      'SoSapient delivers AI development and automation in Bhopal — chatbots, RAG systems and workflow automation, run from our head office in Ujjain.',
    h1: 'AI Company in Bhopal',
    intro: [
      'SoSapient delivers AI development and automation services to businesses in Bhopal, Madhya Pradesh — chatbots, retrieval systems, document processing and workflow automation, run remotely from its head office in Ujjain.',
      'There is no SoSapient office in Bhopal. Projects start with a short discovery phase to define what “working” means in measurable terms, then run in visible stages with demos you can evaluate against real data.',
    ],
    serviceSlugs: [
      'ai-development',
      'ai-automations',
      'chatbot-development',
      'rag-system-integration',
      'ai-solutions',
      'business-solutions',
    ],
    useCases: [
      {
        title: 'Support chatbots',
        blurb: 'Assistants trained on your own documentation that answer consistently and pass ambiguous cases to a human instead of guessing.',
      },
      {
        title: 'Workflow automation',
        blurb: 'Connecting CRM, email, forms and back-office tools so repetitive multi-step tasks run on rules and schedules.',
      },
      {
        title: 'Document processing',
        blurb: 'Extracting structured data from invoices, forms and contracts so information moves into your systems without re-typing.',
      },
      {
        title: 'Knowledge search over your files',
        blurb: 'RAG systems that answer questions from your policies and wikis and cite the document each answer came from.',
      },
    ],
    faqs: COMMON_FAQS,
    relatedLinks: [
      { to: '/services/ai-development', label: 'AI development service' },
      { to: '/it-company-bhopal', label: 'IT services in Bhopal' },
      { to: '/software-company-in-bhopal', label: 'Bhopal city page' },
      { to: '/ai-company-ujjain', label: 'AI company in Ujjain (HQ)' },
      { to: '/contact', label: 'Contact SoSapient' },
    ],
  },
];

export const locationBySlug = (slug: string): LocationPage | undefined =>
  LOCATIONS.find((l) => l.slug === slug);
