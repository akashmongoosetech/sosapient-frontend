/**
 * Products catalogue — single source of truth for the Products section.
 *
 * Consumed by:
 *   - src/pages/products/ProductsPage.tsx        (/products)
 *   - src/pages/products/ProductDetail.tsx       (/products/:slug)
 *   - src/components/Layout/Header.tsx           (Products dropdown)
 *   - src/components/Layout/Footer.tsx           (Products column)
 *   - scripts/lib/routes.mjs                     (sitemap + prerender slugs)
 *
 * Design note: content lives here (not in page components) so product copy,
 * features and FAQs can be updated without touching layout code.
 * Mockups are code-rendered illustrations — no external images, no stock photos.
 */

export type ProductHeroLayout = 'split' | 'split-reverse' | 'centered' | 'bento';
export type ProductFeatureStyle = 'grid' | 'bento' | 'split';

export interface ProductFaq {
  q: string;
  a: string;
}

export interface ProductFeature {
  icon: string;
  title: string;
  text: string;
}

export interface ProductStep {
  step: string;
  title: string;
  text: string;
}

export interface ProductKpi {
  label: string;
  value: string;
  delta?: string;
}

export interface ProductRow {
  name: string;
  meta: string;
  status: string;
}

export interface ProductStage {
  title: string;
  count: string;
  cards: { title: string; meta: string }[];
}

export interface ProductMockup {
  variant: 'people' | 'pipeline' | 'modules' | 'listings' | 'calendar' | 'courses' | 'stock' | 'kanban';
  windowTitle: string;
  nav: string[];
  kpis: ProductKpi[];
  rows?: ProductRow[];
  stages?: ProductStage[];
  bars?: { label: string; pct: number }[];
  tiles?: { label: string; value: string }[];
  cards?: { title: string; meta: string; tag?: string }[];
  slots?: { time: string; who: string; kind: string }[];
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  heroHeading: string;
  heroDescription: string;
  icon: string;
  gradient: string;
  heroLayout: ProductHeroLayout;
  featureStyle: ProductFeatureStyle;
  overview: string[];
  features: ProductFeature[];
  benefits: string[];
  howItWorks: ProductStep[];
  useCases: string[];
  industries: string[];
  integrations?: string[];
  faqs: ProductFaq[];
  related: string[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  mockup: ProductMockup;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'hrms-software',
    name: 'HRMS Software',
    shortName: 'HRMS',
    tagline: 'Complete employee and HR management.',
    heroHeading: 'Smarter HR Management. Better Employee Experiences.',
    heroDescription:
      'Manage your entire workforce with an integrated HRMS platform that simplifies employee management, attendance, payroll, performance, and everyday HR operations.',
    icon: 'ClipboardCheck',
    gradient: 'from-[#5727B2] to-[#8B5CF6]',
    heroLayout: 'split',
    featureStyle: 'grid',
    overview: [
      'HR teams should spend their time on people, not on chasing spreadsheets. Our HRMS brings employee records, attendance, leave, payroll inputs, performance and communication into one platform — so every process from offer letter to appraisal runs on the same, trusted data.',
      'Employees get a self-service portal for attendance, leave, documents and updates; managers get approvals, team dashboards and review cycles; leadership gets a live view of headcount, attrition and workforce trends without waiting for a monthly report.',
      'Built on a modular architecture, the platform starts with the modules you need most and grows into a complete employee lifecycle system — with role-based access keeping personal data visible only to the people who should see it.',
    ],
    features: [
      { icon: 'Users', title: 'Employee Management', text: 'Central profiles with documents, org structure, onboarding checklists and full employment history.' },
      { icon: 'ClipboardCheck', title: 'Attendance & Leave', text: 'Shifts, leave types, live balances and multi-level approval chains configured to your policy.' },
      { icon: 'MapPin', title: 'Live Employee Tracking', text: 'Consent-based location check-ins for field and on-site teams with visit history.' },
      { icon: 'Smartphone', title: 'Selfie-Based Attendance', text: 'Photo-verified check-in and check-out that ends buddy punching and proxy marks.' },
      { icon: 'Wallet', title: 'Payroll Management', text: 'Salary structures, variable pay and verified attendance feeding payroll-ready exports.' },
      { icon: 'Trophy', title: 'Performance Management', text: 'Goals, continuous feedback and structured review cycles with 360° inputs.' },
      { icon: 'CheckCircle', title: 'Projects & Tasks', text: 'Assign work to teams, track progress and connect effort to attendance records.' },
      { icon: 'BookOpen', title: 'Learning & Development', text: 'Courses, skill matrices and training records tied to each employee profile.' },
      { icon: 'MessageSquare', title: 'Internal Communication', text: 'Announcements, feeds, polls and document sharing that keep everyone aligned.' },
      { icon: 'BarChart3', title: 'HR Dashboard & Analytics', text: 'Headcount, attrition, attendance and review analytics in one reporting layer.' },
    ],
    benefits: [
      'One employee record from onboarding to exit',
      'Attendance and leave without manual reconciliation',
      'Payroll inputs verified before every cycle',
      'Review cycles that run on time, every time',
      'Self-service reduces HR ticket volume',
      'Field-team check-ins with photo and location proof',
      'Live workforce analytics for leadership',
      'Role-based privacy for sensitive employee data',
    ],
    howItWorks: [
      { step: '01', title: 'Map HR Workflows', text: 'We document your policies — leave types, approval chains, review cycles and payroll inputs — before configuring anything.' },
      { step: '02', title: 'Configure the Platform', text: 'Org structure, roles, modules and dashboards are set up to mirror how your HR team actually operates.' },
      { step: '03', title: 'Integrate & Migrate', text: 'Existing employee data is cleansed and migrated, and attendance, payroll and chat tools are connected.' },
      { step: '04', title: 'Pilot & Train', text: 'A pilot department goes live first with guided training for HR, managers and employees.' },
      { step: '05', title: 'Roll Out & Improve', text: 'Company-wide rollout with adoption tracking, support and iterative module additions.' },
    ],
    useCases: [
      'Onboarding and employee records',
      'Shift, field and remote attendance',
      'Leave and approval workflows',
      'Payroll input verification',
      'Performance review cycles',
      'Learning and development tracking',
    ],
    industries: ['IT & Technology', 'Healthcare', 'Education', 'Manufacturing', 'Retail & E-commerce', 'Professional Services'],
    integrations: ['Payroll and accounting tools', 'Biometric and mobile attendance', 'Email and calendar', 'Business chat platforms', 'ERP and CRM systems', 'Custom APIs'],
    faqs: [
      { q: 'What is an HRMS and how is it different from HR software?', a: 'An HRMS connects the full employee lifecycle — records, attendance, leave, payroll inputs, performance and development — in one system with shared data, instead of separate tools that must be reconciled manually.' },
      { q: 'Can it handle multiple locations, shifts and policies?', a: 'Yes — locations, shift patterns, holiday calendars and leave policies are configurable per entity, department or team, with consolidated reporting across all of them.' },
      { q: 'Do employees need an app to use it?', a: 'No — the employee portal works from any browser and is fully mobile-friendly, including selfie check-in, leave requests and profile updates. Native apps can be added later if your rollout requires them.' },
      { q: 'How is sensitive employee data protected?', a: 'Role-based access controls who sees what, sensitive fields are restricted by permission, all changes are audit-logged, and data is encrypted in transit and at rest.' },
      { q: 'How long does HRMS implementation take?', a: 'A core rollout — records, attendance, leave and self-service — typically takes 8–12 weeks, with payroll, performance and learning modules phased afterwards.' },
      { q: 'What is SoSapient HRMS Software?', a: 'SoSapient HRMS is an all-in-one workforce management solution that combines employee management, attendance, payroll, leave management, performance tracking, project management, communication, and employee learning.' },
      { q: 'Can administrators manage employees and departments?', a: 'Yes. Administrators can manage employee records, user accounts, departments, teams, and organizational information through a centralized dashboard.' },
      { q: 'Does SoSapient HRMS support live employee tracking?', a: 'Yes. The platform includes employee location tracking, GPS-based attendance verification, and selfie-based punch-in and punch-out functionality.' },
      { q: 'Does it include payroll and leave management?', a: 'Yes. It provides payroll administration, employee leave management, leave requests, and holiday management.' },
      { q: 'Does the HRMS include employee training?', a: 'Yes. Its integrated Learning Management System allows administrators to create and manage courses while employees can access learning materials.' },
      { q: 'Can employees communicate through the HRMS?', a: 'Yes. Employees and management can communicate using real-time chat, image and document sharing, audio messages, audio calls, and video calls.' },
      { q: 'Does SoSapient HRMS support project management?', a: 'Yes. It includes client management, project management, ticket management, and to-do management for organizing employee responsibilities and business operations.' },
    ],
    related: ['enterprise-erp', 'project-management', 'custom-crm', 'learning-management-system'],
    seoTitle: 'SoSapient HRMS Software | Complete Employee & HR Management System',
    seoDescription:
      'Manage employees, attendance, payroll, leaves, live tracking, projects, performance, learning, and team communication with SoSapient HRMS Software.',
    keywords: [
      'HRMS Software',
      'Human Resource Management Software',
      'Employee Management System',
      'Employee Attendance Management Software',
      'HR and Payroll Software',
      'Employee Live Tracking Software',
      'Employee Performance Management',
      'Learning Management System',
      'Workforce Management Software',
      'Employee Communication Software',
      'HRMS Software Development Company',
      'Attendance and Payroll Software',
    ],
    mockup: {
      variant: 'people',
      windowTitle: 'HRMS · Workforce Dashboard',
      nav: ['Dashboard', 'Employees', 'Attendance', 'Payroll', 'Performance', 'Reports'],
      kpis: [
        { label: 'Total Employees', value: '248', delta: '+12 this quarter' },
        { label: 'Present Today', value: '92%', delta: '+3.4% vs last week' },
        { label: 'On Leave', value: '11' },
        { label: 'Open Roles', value: '6' },
      ],
      rows: [
        { name: 'Aarav Sharma', meta: 'Senior Developer · Engineering', status: 'Present' },
        { name: 'Priya Nair', meta: 'HR Executive · People Ops', status: 'Present' },
        { name: 'Rohan Mehta', meta: 'Sales Lead · Revenue', status: 'Work From Home' },
        { name: 'Sneha Iyer', meta: 'Designer · Product', status: 'On Leave' },
        { name: 'Karan Patel', meta: 'Support Agent · Operations', status: 'Late' },
      ],
    },
  },
  {
    slug: 'custom-crm',
    name: 'Custom CRM',
    shortName: 'Custom CRM',
    tagline: 'Manage customers, leads, and sales.',
    heroHeading: 'Build Stronger Customer Relationships with Custom CRM Software',
    heroDescription:
      'Centralize customer information, automate sales processes, manage leads, and gain better visibility into your entire customer lifecycle.',
    icon: 'Users',
    gradient: 'from-[#5727B2] to-[#39269B]',
    heroLayout: 'bento',
    featureStyle: 'bento',
    overview: [
      'Every customer interaction — a call, an email, a demo, a quote — either moves the deal forward or gets lost. Our custom CRM captures the full relationship in one place: contacts, conversations, pipeline stages, tasks and forecasts, shaped around how your team actually sells.',
      'Unlike rigid off-the-shelf CRMs, this one follows your process. Your stages, your fields, your automation rules, your reports. Leads from your website, ads and chatbots flow in automatically, reps work from a single prioritized queue, and managers see a pipeline they can finally trust.',
      'Because it is built for you, it connects to everything else you run — billing, support, marketing tools and ERP — so customer data stays consistent across the business, and AI features like lead scoring can be layered on when you are ready.',
    ],
    features: [
      { icon: 'Target', title: 'Lead Management', text: 'Capture leads from forms, ads, chat and referrals with source tagging and automatic routing.' },
      { icon: 'Users', title: 'Contact & Customer Management', text: 'Complete customer records with companies, contacts, history and relationship notes.' },
      { icon: 'GitBranch', title: 'Sales Pipeline Management', text: 'Custom stages, exit criteria and visual pipelines per team, product or region.' },
      { icon: 'Trophy', title: 'Deal & Opportunity Tracking', text: 'Value, probability, next steps and close dates feeding an accurate forecast.' },
      { icon: 'Bell', title: 'Task & Follow-up Automation', text: 'Sequences, reminders and escalation rules so no enquiry goes cold.' },
      { icon: 'Mail', title: 'Customer Communication History', text: 'Emails, calls and meetings logged against each contact for full context.' },
      { icon: 'BarChart3', title: 'Reports & Analytics', text: 'Conversion, velocity and rep performance dashboards built on your definitions.' },
      { icon: 'KeyRound', title: 'Team & Role Management', text: 'Territories, permissions and approval flows matching your org structure.' },
      { icon: 'Plug', title: 'Third-Party Integrations', text: 'Ads, WhatsApp, email, billing and helpdesk tools connected both ways.' },
      { icon: 'Code', title: 'Custom CRM Development', text: 'Bespoke modules and workflows built as your sales motion evolves.' },
    ],
    benefits: [
      'Every lead in one pipeline with its source',
      'Stages and fields shaped to your process',
      'Automated follow-ups and reminders',
      'Forecasting built on real activity',
      'Full communication history per customer',
      'No per-seat fees as your team grows',
      'Integrations with ads, chat and billing',
      'AI-ready foundation for scoring and summaries',
    ],
    howItWorks: [
      { step: '01', title: 'Sales Process Discovery', text: 'We map your funnel — stages, handoffs, fields and the reports leadership actually asks for.' },
      { step: '02', title: 'CRM Design', text: 'Pipeline structure, roles and automation rules are designed and reviewed with your team before build.' },
      { step: '03', title: 'Build & Integrate', text: 'The CRM is developed in iterations, connected to your website, ad platforms and existing tools.' },
      { step: '04', title: 'Data Migration & Testing', text: 'Existing contacts and deals are imported, deduplicated and verified against your records.' },
      { step: '05', title: 'Launch & Adoption', text: 'Team training, phased go-live and follow-up tuning until the pipeline is the single source of truth.' },
    ],
    useCases: [
      'B2B sales pipelines',
      'Inbound lead follow-up',
      'Quoting and deal approvals',
      'Account management and renewals',
      'Channel and partner sales',
      'Sales forecasting and reporting',
    ],
    industries: ['IT & Technology', 'Real Estate', 'Professional Services', 'Healthcare', 'Manufacturing', 'Enterprises & Startups'],
    integrations: ['Meta and Google ad leads', 'WhatsApp Business', 'Email and calendar', 'Billing and invoicing', 'Helpdesk tools', 'Custom REST APIs'],
    faqs: [
      { q: 'How is a custom CRM different from Salesforce or Zoho?', a: 'Those platforms are powerful but fixed. A custom CRM mirrors your exact stages, fields and rules with no per-seat licensing, and it is shaped around your process instead of your process being bent around the software.' },
      { q: 'Can we migrate data from our current CRM or spreadsheets?', a: 'Yes — contacts, companies, deals and activities are migrated with deduplication and validation, so your team starts from clean, complete records.' },
      { q: 'Does it work on mobile?', a: 'Yes — the CRM is fully responsive, so reps can update deals, log calls and check tasks from any device in the field.' },
      { q: 'Can workflows and approvals be automated?', a: 'Lead assignment, follow-up sequences, stage triggers, discount approvals and notifications are all configurable without code changes.' },
      { q: 'How long does a custom CRM take to build?', a: 'A focused CRM — pipeline, contacts, automation and reports — typically takes 8–14 weeks, with additional modules phased after launch.' },
    ],
    related: ['enterprise-erp', 'real-estate-crm', 'hrms-software', 'healthcare-management'],
    seoTitle: 'Custom CRM Software Development | Lead & Sales Management | SoSapient',
    seoDescription:
      'Custom CRM software — lead capture, sales pipelines, deal tracking, follow-up automation and reporting designed around how your team sells.',
    keywords: ['Custom CRM Software Development', 'CRM Software', 'Lead Management Software', 'Sales Pipeline CRM'],
    mockup: {
      variant: 'pipeline',
      windowTitle: 'CRM · Sales Pipeline',
      nav: ['Dashboard', 'Leads', 'Pipeline', 'Contacts', 'Tasks', 'Reports'],
      kpis: [
        { label: 'New Leads', value: '64', delta: '+18% this month' },
        { label: 'Pipeline Value', value: '₹42.6L', delta: '+9% vs last month' },
        { label: 'Win Rate', value: '31%' },
        { label: 'Avg Cycle', value: '19d' },
      ],
      stages: [
        { title: 'New', count: '18', cards: [{ title: 'Nexora Labs', meta: 'Website form · ₹3.2L' }, { title: 'Brightpath Ed', meta: 'Meta Ads · ₹1.8L' }] },
        { title: 'Qualified', count: '12', cards: [{ title: 'Meridian Realty', meta: 'Referral · ₹6.5L' }, { title: 'Corex Health', meta: 'Google Ads · ₹4.1L' }] },
        { title: 'Proposal', count: '7', cards: [{ title: 'Tanvi Foods', meta: 'Demo done · ₹8.0L' }, { title: 'Hexa Logistics', meta: 'Quote sent · ₹5.4L' }] },
        { title: 'Won', count: '4', cards: [{ title: 'Arka Textiles', meta: '₹7.2L · signed' }, { title: 'Vento Motors', meta: '₹3.9L · signed' }] },
      ],
    },
  },
  {
    slug: 'enterprise-erp',
    name: 'Enterprise ERP Solution',
    shortName: 'Enterprise ERP',
    tagline: 'Connect and manage business operations.',
    heroHeading: 'One Connected Platform to Manage Your Entire Business',
    heroDescription:
      'Bring your business operations together with a flexible ERP solution designed to connect departments, streamline workflows, and improve organizational visibility.',
    icon: 'Factory',
    gradient: 'from-[#4A1F99] to-[#7442C4]',
    heroLayout: 'centered',
    featureStyle: 'split',
    overview: [
      'When finance, inventory, sales and HR each run in separate systems, the business spends as much time reconciling data as acting on it. Month-end becomes an export exercise, stock numbers disagree with sales, and decisions wait on manual consolidations.',
      'Our enterprise ERP connects those departments on one platform with one dataset. Transactions flow naturally — a sales order reserves stock, triggers procurement when levels drop, posts to the ledger and updates the dashboard — so every department works from the same truth in real time.',
      'Modular by design, the ERP starts with the domains that hurt most and expands over time, with role-based access, approval workflows and audit trails keeping control as the organization grows.',
    ],
    features: [
      { icon: 'Scale', title: 'Finance & Accounting', text: 'Ledger, payables, receivables, budgets and closing reports with full traceability.' },
      { icon: 'Package', title: 'Inventory & Warehouse', text: 'Stock levels, batches, reorder points and valuation across locations in real time.' },
      { icon: 'Truck', title: 'Procurement & Supply Chain', text: 'Purchase orders, supplier management, lead times and goods-received workflows.' },
      { icon: 'ShoppingCart', title: 'Sales & Order Management', text: 'Quotes to invoices with pricing rules, credit limits and order status tracking.' },
      { icon: 'Users', title: 'Human Resources', text: 'Employee records, attendance and leave feeding payroll and cost centers.' },
      { icon: 'Factory', title: 'Manufacturing & Operations', text: 'Bills of material, work orders and production status for make-to-stock or make-to-order.' },
      { icon: 'BarChart3', title: 'Business Intelligence', text: 'Cross-department dashboards for revenue, margins, stock turns and utilization.' },
      { icon: 'Workflow', title: 'Workflow Automation', text: 'Approval chains, triggers and alerts that move work without manual chasing.' },
      { icon: 'KeyRound', title: 'Role-Based Access Control', text: 'Module and field-level permissions with complete audit logs of every change.' },
      { icon: 'Plug', title: 'ERP Integrations', text: 'E-commerce, banking, logistics and legacy tools connected through APIs.' },
    ],
    benefits: [
      'One dataset across every department',
      'Month-end close without spreadsheet merges',
      'Stock and finance always in agreement',
      'Approval workflows with full audit trails',
      'Live margins, cash and utilization views',
      'Modular rollout — start where it hurts most',
      'Permissions that scale with your organization',
      'Lower total cost than per-module licensed ERPs',
    ],
    howItWorks: [
      { step: '01', title: 'Process & Domain Audit', text: 'We map how each department works today, where data breaks down and which modules deliver value first.' },
      { step: '02', title: 'Blueprint & Architecture', text: 'Module scope, data model, integrations and rollout phases are agreed as a written blueprint.' },
      { step: '03', title: 'Iterative Build', text: 'Modules are developed and demoed in cycles, with your team validating real transactions as they land.' },
      { step: '04', title: 'Migration & UAT', text: 'Master data and opening balances are migrated, and departments run parallel until figures reconcile.' },
      { step: '05', title: 'Go-Live & Continuous Improvement', text: 'Phased deployment, role-based training and a support cadence that keeps improving the system.' },
    ],
    useCases: [
      'Multi-department operations',
      'Inventory-heavy distribution',
      'Manufacturing bill of materials',
      'Finance consolidation and reporting',
      'Procurement approval chains',
      'Growing companies outgrowing spreadsheets',
    ],
    industries: ['Manufacturing', 'Retail & E-commerce', 'Enterprises & Startups', 'Healthcare', 'Professional Services', 'IT & Technology'],
    integrations: ['E-commerce storefronts', 'Banking and payment gateways', 'Logistics and shipping partners', 'Existing accounting tools', 'BI and data warehouses', 'Custom REST APIs'],
    faqs: [
      { q: 'Is this a ready product or custom-built?', a: 'It is a productized ERP core — proven finance, inventory, sales and HR modules — that is configured and extended to your processes, so you get product speed with custom fit.' },
      { q: 'Can we implement it module by module?', a: 'Yes — most teams start with one or two domains, prove the value, then expand. Each phase delivers usable capability on its own.' },
      { q: 'How does ERP data stay accurate?', a: 'Transactions post to a single database with validation rules, approval workflows and audit logs, so figures reconcile by construction instead of by reconciliation effort.' },
      { q: 'Can it integrate with our existing software?', a: 'Yes — e-commerce, banking, logistics and legacy systems connect through APIs and scheduled syncs, with error monitoring on every connection.' },
      { q: 'How long does an ERP implementation take?', a: 'A first domain typically goes live in 10–16 weeks; full multi-department rollouts are phased over several months based on module complexity and data migration.' },
    ],
    related: ['inventory-management', 'hrms-software', 'custom-crm', 'project-management'],
    seoTitle: 'Enterprise ERP Solution | Connected Business Management Platform | SoSapient',
    seoDescription:
      'Enterprise ERP solution connecting finance, inventory, procurement, sales, HR and manufacturing with workflows, analytics and role-based control.',
    keywords: ['Enterprise ERP Solutions', 'ERP Software Development', 'Business Management Software', 'ERP for Manufacturing'],
    mockup: {
      variant: 'modules',
      windowTitle: 'ERP · Enterprise Command Center',
      nav: ['Overview', 'Finance', 'Inventory', 'Sales', 'Procurement', 'HR'],
      kpis: [
        { label: 'Revenue MTD', value: '₹1.84Cr', delta: '+12% vs last month' },
        { label: 'Open Orders', value: '312' },
        { label: 'Stock Value', value: '₹36.2L' },
        { label: 'Pending Approvals', value: '9' },
      ],
      tiles: [
        { label: 'Finance', value: 'Ledger · AP · AR' },
        { label: 'Inventory', value: '4 warehouses' },
        { label: 'Sales', value: '312 open' },
        { label: 'Procurement', value: '27 POs' },
        { label: 'HR', value: '248 staff' },
        { label: 'Manufacturing', value: '14 WIP' },
      ],
      bars: [
        { label: 'Revenue plan', pct: 78 },
        { label: 'Order fulfilment', pct: 91 },
        { label: 'Procurement cycle', pct: 64 },
      ],
    },
  },
  {
    slug: 'real-estate-crm',
    name: 'Real Estate CRM Solution',
    shortName: 'Real Estate CRM',
    tagline: 'Simplify property and lead management.',
    heroHeading: 'Manage Properties, Capture Leads, and Close More Deals',
    heroDescription:
      'A centralized real estate CRM solution to manage property listings, customer inquiries, site visits, brokers, sales activities, and property transactions.',
    icon: 'Building2',
    gradient: 'from-[#5727B2] to-[#D946EF]',
    heroLayout: 'split-reverse',
    featureStyle: 'grid',
    overview: [
      'In real estate, the cost of a missed follow-up is a lost booking. Enquiries arrive from portals, ads, walk-ins and brokers — often faster than a sales team can organize them in spreadsheets. By the time a lead is called twice, the buyer has moved on.',
      'This CRM is built for the property sales cycle: every lead captured with its source and requirement, routed to the right rep automatically, and moved through a pipeline of calls, site visits and negotiations with reminders at each stage. Live inventory means reps never quote a unit that is already sold.',
      'Around the pipeline sit the tools property teams need — project and tower inventory, broker and channel-partner records with commission tracking, WhatsApp-first communication, and source-wise analytics that tell marketing which portals actually produce bookings.',
    ],
    features: [
      { icon: 'Building2', title: 'Property Listing Management', text: 'Projects, towers, unit types and media organized in a searchable inventory.' },
      { icon: 'Megaphone', title: 'Lead Capture & Distribution', text: 'Portal, ad, website and walk-in leads captured with source and auto-assigned.' },
      { icon: 'Users', title: 'Customer Management', text: 'Buyer profiles with budget, requirement, feedback and full interaction history.' },
      { icon: 'Calendar', title: 'Site Visit Scheduling', text: 'Book visits, assign executives and trigger follow-ups after every visit.' },
      { icon: 'Briefcase', title: 'Broker & Agent Management', text: 'Channel-partner records, deals and commission terms in one place.' },
      { icon: 'GitBranch', title: 'Sales Pipeline', text: 'Stages from enquiry to booking to registration with probability and next steps.' },
      { icon: 'Bell', title: 'Follow-up Automation', text: 'Call tasks, WhatsApp reminders and escalation rules that run themselves.' },
      { icon: 'Layers', title: 'Property Availability', text: 'Real-time unit availability and pricing per project, floor and type.' },
      { icon: 'Wallet', title: 'Commission Management', text: 'Deal-linked payout terms and calculations with dispute-free records.' },
      { icon: 'BarChart3', title: 'Sales Reports & Analytics', text: 'Source-wise conversion, rep performance and project-level dashboards.' },
    ],
    benefits: [
      'Every lead captured with its source',
      'Instant routing to the right sales rep',
      'Site visits tracked as a managed stage',
      'Live inventory ends double-selling',
      'Broker payouts documented per deal',
      'WhatsApp-first follow-up workflows',
      'Rep and source-wise performance views',
      'Mobile-ready for on-site teams',
    ],
    howItWorks: [
      { step: '01', title: 'Sales Cycle Mapping', text: 'We map your enquiry sources, stages, inventory structure and broker network before configuration.' },
      { step: '02', title: 'Pipeline & Inventory Setup', text: 'Projects, units, stages and automation rules are configured to mirror your sales process.' },
      { step: '03', title: 'Integrations', text: 'Portals, website forms, ad platforms and WhatsApp are connected so leads flow in automatically.' },
      { step: '04', title: 'Data Load & Pilot', text: 'Existing leads and inventory are imported, and one project or team goes live first.' },
      { step: '05', title: 'Roll Out & Optimise', text: 'Full adoption with rep training, follow-up tuning and monthly source-conversion reviews.' },
    ],
    useCases: [
      'Residential project sales',
      'Commercial leasing',
      'Broker and channel networks',
      'Premium and pre-launch projects',
      'Land and plot sales',
      'Rental and resale desks',
    ],
    industries: ['Real Estate', 'Professional Services', 'Retail & E-commerce', 'Enterprises & Startups'],
    integrations: ['Property portal leads', 'Meta and Google ad leads', 'WhatsApp Business', 'Website enquiry forms', 'Email and calendars', 'Custom REST APIs'],
    faqs: [
      { q: 'How is this different from a general CRM?', a: 'Property inventory, site-visit workflows, portal-lead ingestion, broker records and commission tracking are built in — the data model starts from a real estate deal, not a generic sales process.' },
      { q: 'Can it manage multiple projects and towers?', a: 'Yes — inventory is structured by project, tower, floor, unit type and status, with availability and pricing visible to reps during calls.' },
      { q: 'Does it capture leads from property portals?', a: 'Yes — portal, website, ad and walk-in leads are captured automatically with their source, so channel-wise conversion is measurable.' },
      { q: 'Can we track broker commissions?', a: 'Channel partners have records, linked deals and payout terms, so every commission is calculated from a documented agreement.' },
      { q: 'How long does implementation take?', a: 'A focused rollout — leads, pipeline, inventory and follow-ups — typically takes 8–14 weeks, with broker and commission modules phased in.' },
    ],
    related: ['custom-crm', 'inventory-management', 'project-management', 'enterprise-erp'],
    seoTitle: 'Real Estate CRM Software | Property & Lead Management | SoSapient',
    seoDescription:
      'Real estate CRM software — property listings, lead capture and distribution, site visits, broker management and sales analytics in one platform.',
    keywords: ['Real Estate CRM Software', 'Property Management CRM', 'Real Estate Lead Management', 'Broker Management Software'],
    mockup: {
      variant: 'listings',
      windowTitle: 'Real Estate CRM · Projects & Leads',
      nav: ['Dashboard', 'Projects', 'Leads', 'Site Visits', 'Brokers', 'Reports'],
      kpis: [
        { label: 'New Leads', value: '87', delta: '+21% this week' },
        { label: 'Site Visits', value: '34' },
        { label: 'Bookings', value: '9' },
        { label: 'Live Units', value: '142' },
      ],
      cards: [
        { title: 'Skyline Residences', meta: '2 & 3 BHK · 46 units left', tag: '₹78L onward' },
        { title: 'Green Vista Enclave', meta: 'Plots · Phase 2 open', tag: '₹32L onward' },
        { title: 'Metro Business Park', meta: 'Commercial · 12 suites', tag: '₹1.2Cr onward' },
      ],
      rows: [
        { name: 'Ananya Deshmukh', meta: 'Portal lead · 3 BHK budget ₹90L', status: 'Visit Scheduled' },
        { name: 'Vikram Joshi', meta: 'Meta Ads · budget ₹45L', status: 'Follow-up Today' },
        { name: 'Falcon Realty (Broker)', meta: 'Metro Business Park', status: 'Negotiation' },
        { name: 'Meera Krishnan', meta: 'Website form · plots', status: 'New' },
      ],
    },
  },
  {
    slug: 'healthcare-management',
    name: 'Healthcare Management Solution',
    shortName: 'Healthcare',
    tagline: 'Manage patients, appointments, and clinics.',
    heroHeading: 'Connected Healthcare Management for Better Patient Experiences',
    heroDescription:
      'Streamline healthcare operations with an integrated platform for patient administration, appointments, clinical workflows, and healthcare management.',
    icon: 'Stethoscope',
    gradient: 'from-[#5727B2] to-[#6366F1]',
    heroLayout: 'split',
    featureStyle: 'bento',
    overview: [
      'Clinic and hospital operations depend on handoffs — reception books, front desk registers, clinicians consult, lab processes, pharmacy dispenses, billing collects. When those handoffs live on paper or disconnected tools, patients wait longer and revenue leaks at the seams.',
      'Our healthcare management platform connects the operational layer end to end: appointment scheduling with reminders, structured patient records with instant search, department workflows with clear statuses, and billing tied directly to the services delivered.',
      'Sensitive data demands discipline, so access design leads the architecture — role-based permissions down to the module level, complete audit trails of who viewed or changed a record, and encryption in transit and at rest.',
    ],
    features: [
      { icon: 'FileText', title: 'Patient Registration', text: 'Quick intake with demographics, contacts, documents and unique patient IDs.' },
      { icon: 'Calendar', title: 'Appointment Scheduling', text: 'Doctor-wise calendars, buffers, walk-ins and automated reminders that cut no-shows.' },
      { icon: 'Users', title: 'Doctor & Staff Management', text: 'Rosters, departments, duties and performance views for clinical and admin staff.' },
      { icon: 'Building2', title: 'Clinic & Hospital Administration', text: 'Multi-department operations — OPD, diagnostics, wards — on one system.' },
      { icon: 'Database', title: 'Electronic Medical Records', text: 'Visit history, prescriptions, notes and reports with fast, permissioned search.' },
      { icon: 'Wallet', title: 'Billing & Payments', text: 'Service-linked invoices, discounts, payments and due tracking without disputes.' },
      { icon: 'Package', title: 'Pharmacy & Inventory', text: 'Medicine stock, batches, expiry tracking and dispensing records.' },
      { icon: 'BarChart3', title: 'Reports & Analytics', text: 'Footfall, department throughput, collections and utilisation dashboards.' },
      { icon: 'MessageSquare', title: 'Patient Communication', text: 'Appointment reminders, follow-up messages and report notifications.' },
      { icon: 'ShieldCheck', title: 'Data Security & Access', text: 'Role-based permissions, audit logs and encryption for sensitive records.' },
    ],
    benefits: [
      'Fewer no-shows with automated reminders',
      'Patient history retrieved in seconds',
      'Billing that matches services delivered',
      'Departments coordinated with clear statuses',
      'Audit trails for every record access',
      'Pharmacy stock visible in real time',
      'Operational dashboards for administrators',
      'Faster registration and shorter waiting lines',
    ],
    howItWorks: [
      { step: '01', title: 'Operational Discovery', text: 'We map patient flow, department handoffs, billing steps and the data you already hold.' },
      { step: '02', title: 'Solution Design', text: 'Modules, roles and record structures are designed around your specialty and facility size.' },
      { step: '03', title: 'Build & Connect', text: 'The platform is developed in phases and integrated with lab, pharmacy and payment systems.' },
      { step: '04', title: 'Migration & Parallel Run', text: 'Existing records are migrated carefully, and departments run parallel until data reconciles.' },
      { step: '05', title: 'Go-Live & Training', text: 'Staged rollout with role-based training for reception, clinicians and back office.' },
    ],
    useCases: [
      'Outpatient department management',
      'Appointment-heavy specialty clinics',
      'Diagnostic lab coordination',
      'Multi-department hospital administration',
      'Patient follow-up programs',
      'Pharmacy and consumable inventory',
    ],
    industries: ['Healthcare', 'Professional Services', 'Enterprises & Startups', 'Education'],
    integrations: ['Laboratory information systems', 'Pharmacy and inventory tools', 'Payment and billing systems', 'Appointment reminder channels', 'Insurance and TPA workflows', 'Custom REST APIs'],
    faqs: [
      { q: 'Is this electronic medical records (EMR) software?', a: 'It covers the operational record layer — patient demographics, visit history, documents, prescriptions and billing — structured around your clinical documentation model.' },
      { q: 'How is patient privacy protected?', a: 'Role-based access limits every user to their scope, sensitive fields are permission-locked, all views and changes are audit-logged, and data is encrypted in transit and at rest.' },
      { q: 'Can it connect with labs and pharmacy?', a: 'Yes — lab orders and results, and pharmacy stock and dispensing, are built into the department workflow so information moves with the patient.' },
      { q: 'Does it send appointment reminders?', a: 'Yes — automated reminders through SMS, email and WhatsApp reduce no-shows, with confirmations and reschedules flowing back into the calendar.' },
      { q: 'How long does implementation take?', a: 'A core system — scheduling, records and billing — usually takes 12–20 weeks depending on integrations and the number of departments.' },
    ],
    related: ['custom-crm', 'hrms-software', 'enterprise-erp', 'learning-management-system'],
    seoTitle: 'Healthcare Management Software | Clinic & Patient Management | SoSapient',
    seoDescription:
      'Healthcare management software — patient records, appointment scheduling, billing, pharmacy inventory and department workflows with secure access control.',
    keywords: ['Healthcare Management Software', 'Clinic Management Software', 'Hospital Management System', 'Patient Appointment Software'],
    mockup: {
      variant: 'calendar',
      windowTitle: 'Healthcare · Appointments & Patients',
      nav: ['Dashboard', 'Appointments', 'Patients', 'Doctors', 'Billing', 'Pharmacy'],
      kpis: [
        { label: 'Appointments Today', value: '58', delta: '+6 vs yesterday' },
        { label: 'Doctors On Duty', value: '12' },
        { label: 'In Waiting Room', value: '7' },
        { label: 'Billing Due', value: '₹1.8L' },
      ],
      slots: [
        { time: '09:30', who: 'R. Kulkarni · Follow-up', kind: 'Consultation' },
        { time: '10:15', who: 'S. Ahmed · New patient', kind: 'Registration' },
        { time: '11:00', who: 'P. Verma · Lab review', kind: 'Diagnostics' },
        { time: '12:30', who: 'M. Fernandes · Review', kind: 'Consultation' },
      ],
      rows: [
        { name: 'Aarohi Clinic · Room 3', meta: 'Dr. Sen · OPD', status: 'In Session' },
        { name: 'Diagnostics Wing', meta: '14 samples queued', status: 'Processing' },
        { name: 'Pharmacy Counter', meta: '6 prescriptions pending', status: 'Awaiting Stock' },
        { name: 'Billing Desk', meta: '3 discharges to settle', status: 'Due' },
      ],
    },
  },
  {
    slug: 'learning-management-system',
    name: 'Learning Management System',
    shortName: 'LMS',
    tagline: 'Manage courses, students, and learning.',
    heroHeading: 'Create, Manage, and Deliver Better Learning Experiences',
    heroDescription:
      'An intelligent LMS platform that helps educational institutions and businesses create courses, manage learners, deliver training, and track learning outcomes.',
    icon: 'GraduationCap',
    gradient: 'from-[#7442C4] to-[#A855F7]',
    heroLayout: 'bento',
    featureStyle: 'grid',
    overview: [
      'Selling courses is easy; delivering them well is the hard part. Content scattered across drives, assessments tracked in sheets and progress invisible to instructors means learners lose momentum exactly when they need it.',
      'This LMS fixes the delivery layer: structured courses with modules and lessons, quizzes with instant feedback, cohorts with schedules, and dashboards that show where every learner stands — and where they stall. Instructors intervene early instead of at the end of term.',
      'It is also a platform you own: your content, your learner data, your branding and your pricing rules — with APIs ready for mobile apps, live classrooms or AI tutoring when you choose to add them.',
    ],
    features: [
      { icon: 'BookOpen', title: 'Course Creation & Management', text: 'Modules, lessons, media and prerequisites arranged in a clear learning path.' },
      { icon: 'Users', title: 'Student & Learner Management', text: 'Enrollment, cohorts, groups and profiles with bulk administration tools.' },
      { icon: 'AppWindow', title: 'Online Learning Delivery', text: 'Responsive lessons with video, documents and embedded content on any device.' },
      { icon: 'ClipboardCheck', title: 'Quiz & Assessment Management', text: 'Question banks, timed tests, auto-grading and rubric-based assignments.' },
      { icon: 'BadgeCheck', title: 'Certificates & Achievements', text: 'Automatic certificates on completion with verifiable completion codes.' },
      { icon: 'CheckCircle', title: 'Progress Tracking', text: 'Lesson-level completion, streaks and at-risk learner indicators in real time.' },
      { icon: 'BarChart3', title: 'Learning Analytics', text: 'Completion rates, score distributions and cohort comparison dashboards.' },
      { icon: 'GraduationCap', title: 'Instructor & Admin Management', text: 'Roles for instructors, reviewers and administrators with scoped permissions.' },
      { icon: 'Video', title: 'Live Learning & Communication', text: 'Live session links, announcements, discussions and one-to-one messaging.' },
      { icon: 'Wallet', title: 'Monetization Options', text: 'One-time purchases, subscriptions or bundled cohorts with integrated payments.' },
    ],
    benefits: [
      'One home for every course and asset',
      'Learners study from any device',
      'Auto-graded assessments at scale',
      'Early visibility into drop-off risk',
      'Certificates issued automatically',
      'Your branding, your learner data',
      'No per-seat platform fees',
      'APIs ready for mobile and AI features',
    ],
    howItWorks: [
      { step: '01', title: 'Learning Model Workshop', text: 'We define your delivery style — cohorts, self-paced, blended — and the outcomes you measure.' },
      { step: '02', title: 'Platform Configuration', text: 'Course structures, assessment rules, branding and roles are configured to your program.' },
      { step: '03', title: 'Content Migration', text: 'Existing courses, media and learner records are imported and organized into learning paths.' },
      { step: '04', title: 'Pilot Cohort', text: 'One cohort runs through the full journey — enroll, learn, assess, certify — with feedback loops.' },
      { step: '05', title: 'Launch & Iterate', text: 'Full rollout with instructor training and iterative improvements based on learner analytics.' },
    ],
    useCases: [
      'Corporate training and onboarding',
      'Coaching and certification programs',
      'School and college e-learning',
      'Customer and partner education',
      'Skill development cohorts',
      'Compliance refresher training',
    ],
    industries: ['Education', 'IT & Technology', 'Healthcare', 'Professional Services', 'Manufacturing'],
    integrations: ['Video conferencing tools', 'Payment gateways', 'Email and notification services', 'Single sign-on providers', 'Content and SCORM packages', 'Custom REST APIs'],
    faqs: [
      { q: 'What content types can the LMS deliver?', a: 'Video lessons, documents, embedded content, live-session links, quizzes, assignments and structured learning paths — organized into modules your learners can follow.' },
      { q: 'Can learners use it on mobile?', a: 'Yes — the platform is fully responsive, so learners study on phones, tablets and desktops without needing a separate app.' },
      { q: 'Can we sell courses through it?', a: 'Yes — one-time purchases, subscriptions or cohort pricing can be built in, with payments handled through established providers.' },
      { q: 'How is learner data protected?', a: 'Role-based access keeps learners, instructors and admins in their own scope, with encrypted transport and storage plus audit trails on sensitive actions.' },
      { q: 'How long does an LMS take to build?', a: 'A first release with courses, quizzes, enrollment and progress typically takes 10–16 weeks, with payments and live learning phased around it.' },
    ],
    related: ['hrms-software', 'project-management', 'healthcare-management', 'custom-crm'],
    seoTitle: 'Learning Management System | LMS Platform for Courses & Training | SoSapient',
    seoDescription:
      'Custom learning management system — course creation, learner management, quizzes, certificates, progress tracking and learning analytics.',
    keywords: ['Learning Management System Development', 'LMS Software', 'Online Course Platform', 'Corporate Training Software'],
    mockup: {
      variant: 'courses',
      windowTitle: 'LMS · Courses & Learners',
      nav: ['Dashboard', 'Courses', 'Learners', 'Quizzes', 'Certificates', 'Reports'],
      kpis: [
        { label: 'Active Learners', value: '1,240', delta: '+86 this month' },
        { label: 'Courses Live', value: '36' },
        { label: 'Completion Rate', value: '78%', delta: '+5% vs last cohort' },
        { label: 'Avg Score', value: '84%' },
      ],
      cards: [
        { title: 'Full-Stack Web Development', meta: '42 lessons · 6 modules', tag: '72% complete' },
        { title: 'Digital Marketing Fundamentals', meta: '28 lessons · 4 modules', tag: '91% complete' },
        { title: 'Data Analytics with Python', meta: '35 lessons · 5 modules', tag: '54% complete' },
      ],
      bars: [
        { label: 'Cohort A completion', pct: 86 },
        { label: 'Cohort B completion', pct: 71 },
        { label: 'Quiz pass rate', pct: 92 },
      ],
    },
  },
  {
    slug: 'inventory-management',
    name: 'Inventory Management Software',
    shortName: 'Inventory',
    tagline: 'Track stock, products, and orders.',
    heroHeading: 'Take Control of Your Inventory with Real-Time Visibility',
    heroDescription:
      'Track stock, manage warehouses, monitor product movement, and streamline inventory operations with a centralized inventory management platform.',
    icon: 'Package',
    gradient: 'from-[#39269B] to-[#5727B2]',
    heroLayout: 'centered',
    featureStyle: 'split',
    overview: [
      'Inventory is money sitting on shelves. When stock counts live in spreadsheets, businesses either tie up cash in excess inventory or lose sales to stock-outs they saw too late. Oversells, dead stock and cycle-count chaos all trace back to the same root: no single, real-time view of what is actually there.',
      'This platform gives you that view. Every product, SKU and batch tracked across warehouses with live balances; every movement — purchase, sale, transfer, return, adjustment — recorded against an auditable trail; and alerts firing before stock hits critical levels.',
      'From barcode scanning on the floor to purchase orders with suppliers and analytics on turnover and dead stock, the system turns inventory from a monthly guessing exercise into a daily operating advantage.',
    ],
    features: [
      { icon: 'ShoppingCart', title: 'Product & SKU Management', text: 'Variants, units, barcodes, categories and pricing in one product catalogue.' },
      { icon: 'Layers', title: 'Stock Tracking', text: 'Live balances with reserved, available and in-transit quantities per location.' },
      { icon: 'Building2', title: 'Warehouse Management', text: 'Zones, bins and put-away rules that keep the floor organized and findable.' },
      { icon: 'Truck', title: 'Purchase & Supplier Management', text: 'Purchase orders, lead times, supplier performance and goods-received checks.' },
      { icon: 'FileText', title: 'Sales & Order Tracking', text: 'Orders reserved against stock with fulfilment status from pick to dispatch.' },
      { icon: 'Bell', title: 'Stock Alerts & Notifications', text: 'Reorder points, expiry warnings and low-stock alerts before problems hit.' },
      { icon: 'Barcode', title: 'Barcode & QR Support', text: 'Scan-based receiving, picking and counting that eliminates manual entry.' },
      { icon: 'RefreshCw', title: 'Stock Transfers', text: 'Warehouse-to-warehouse movements with in-transit visibility and approval.' },
      { icon: 'BarChart3', title: 'Inventory Reports & Analytics', text: 'Turnover, dead stock, valuation and shrinkage reports for every period.' },
      { icon: 'Factory', title: 'Multi-Warehouse Management', text: 'Unlimited locations with consolidated or per-site stock views.' },
    ],
    benefits: [
      'Real-time stock across all locations',
      'Stock-outs and oversells prevented',
      'Barcode speed on the warehouse floor',
      'Purchase decisions driven by data',
      'Expiry and reorder alerts automatic',
      'Every movement in an audit trail',
      'Cash freed from dead and excess stock',
      'Cycle counts without closing the store',
    ],
    howItWorks: [
      { step: '01', title: 'Catalogue & Flow Analysis', text: 'We map products, SKUs, warehouses and movement types, then clean the master data.' },
      { step: '02', title: 'System Configuration', text: 'Locations, bins, reorder rules, units and roles are configured to your operations.' },
      { step: '03', title: 'Build & Integrate', text: 'The platform is built and connected to your sales, accounting or e-commerce systems.' },
      { step: '04', title: 'Stock Migration & Verification', text: 'Opening balances are loaded and verified through a guided physical count.' },
      { step: '05', title: 'Go-Live & Train', text: 'Floor staff are trained on scanning workflows, with support through the first cycles.' },
    ],
    useCases: [
      'Multi-warehouse stock control',
      'Retail and e-commerce fulfilment',
      'Distribution and wholesale',
      'Expiry-sensitive goods',
      'Spares and consumables tracking',
      'Procurement planning and reordering',
    ],
    industries: ['Retail & E-commerce', 'Manufacturing', 'Healthcare', 'IT & Technology', 'Enterprises & Startups'],
    integrations: ['E-commerce storefronts', 'Accounting and billing tools', 'Barcode and label printers', 'Shipping and logistics partners', 'POS systems', 'Custom REST APIs'],
    faqs: [
      { q: 'Can it handle multiple warehouses?', a: 'Yes — unlimited locations with per-site or consolidated views, plus transfers between them with in-transit visibility.' },
      { q: 'Does it support barcodes and QR codes?', a: 'Yes — receiving, picking, counting and transfers can all run on scanned input using standard barcode or QR labels.' },
      { q: 'How do low-stock alerts work?', a: 'You set reorder points per SKU or category; the system notifies the right people and can generate draft purchase orders automatically.' },
      { q: 'Can it connect with our sales and accounting systems?', a: 'Yes — orders, invoices and purchase receipts sync with e-commerce, POS and accounting tools so stock and finance stay in agreement.' },
      { q: 'How long does implementation take?', a: 'A single-warehouse rollout typically takes 6–10 weeks including data cleanup and a verification count; multi-site deployments are phased.' },
    ],
    related: ['enterprise-erp', 'real-estate-crm', 'project-management', 'custom-crm'],
    seoTitle: 'Inventory Management Software | Real-Time Stock & Warehouse Tracking | SoSapient',
    seoDescription:
      'Inventory management software — SKU tracking, multi-warehouse stock, barcode scanning, purchase orders, low-stock alerts and analytics.',
    keywords: ['Inventory Management Software', 'Stock Management System', 'Warehouse Management Software', 'Barcode Inventory System'],
    mockup: {
      variant: 'stock',
      windowTitle: 'Inventory · Stock Control Center',
      nav: ['Dashboard', 'Products', 'Stock', 'Warehouses', 'Purchases', 'Reports'],
      kpis: [
        { label: 'SKUs Tracked', value: '3,412', delta: '+128 this month' },
        { label: 'Stock Value', value: '₹58.4L' },
        { label: 'Low Stock Items', value: '18', delta: '6 critical' },
        { label: 'Pending POs', value: '12' },
      ],
      bars: [
        { label: 'Main warehouse capacity', pct: 82 },
        { label: 'Secondary warehouse', pct: 57 },
        { label: 'In-transit to store', pct: 34 },
      ],
      rows: [
        { name: 'SKU-4821 · Wireless Headset', meta: 'Main WH · 6 units left', status: 'Reorder Now' },
        { name: 'SKU-1170 · Cotton T-Shirt (L)', meta: '3 warehouses · 412 units', status: 'Healthy' },
        { name: 'SKU-9034 · Laptop Battery', meta: 'Main WH · 11 units left', status: 'Low Stock' },
        { name: 'SKU-2256 · Packaging Rolls', meta: 'Secondary WH · 88 units', status: 'Healthy' },
      ],
    },
  },
  {
    slug: 'project-management',
    name: 'Project Management Software',
    shortName: 'Project Management',
    tagline: 'Manage projects, teams, and tasks.',
    heroHeading: 'Plan Projects. Align Teams. Deliver Better Results.',
    heroDescription:
      'Manage projects, assign tasks, track progress, collaborate with teams, and deliver work efficiently through one centralized project management platform.',
    icon: 'CheckCircle',
    gradient: 'from-[#5727B2] to-[#7C3AED]',
    heroLayout: 'split-reverse',
    featureStyle: 'grid',
    overview: [
      'Teams do not miss deadlines because they work slowly — they miss them because work is invisible. Priorities live in chat threads, status lives in someone’s head, and by the time a slip is visible, the deadline is already gone.',
      'This project management platform makes delivery transparent: projects planned with milestones, tasks broken into assignable subtasks, boards and timelines that show exactly where work stands, and time logged against the plan so estimates improve with every cycle.',
      'Collaboration happens on the work itself — comments, files and decisions attached to tasks — while notifications and role-based views keep executives informed without another status meeting.',
    ],
    features: [
      { icon: 'FileText', title: 'Project Creation & Planning', text: 'Scopes, milestones, budgets and phases set up with templates you reuse.' },
      { icon: 'CheckCircle', title: 'Task & Subtask Management', text: 'Assignees, priorities, dependencies and checklists down to the smallest unit.' },
      { icon: 'MessageSquare', title: 'Team Collaboration', text: 'Comments, mentions and decisions attached to the work they belong to.' },
      { icon: 'LayoutGrid', title: 'Kanban Boards & Workflows', text: 'Custom columns and WIP limits that match how each team delivers.' },
      { icon: 'Calendar', title: 'Timeline & Gantt Views', text: 'Dependencies and milestones on one schedule with drag-to-reschedule.' },
      { icon: 'Clock', title: 'Time & Resource Tracking', text: 'Logged and planned hours per person and project for realistic staffing.' },
      { icon: 'Send', title: 'File & Document Sharing', text: 'Versioned files and deliverables stored with the tasks they belong to.' },
      { icon: 'Bell', title: 'Notifications & Reminders', text: 'Digest alerts for due work, blockers and mentions — never noise.' },
      { icon: 'BarChart3', title: 'Project Reports & Analytics', text: 'Burndown, velocity, utilisation and on-time delivery dashboards.' },
      { icon: 'KeyRound', title: 'Role-Based Permissions', text: 'Client-safe views, internal lanes and admin control per project.' },
    ],
    benefits: [
      'One source of truth for project status',
      'Boards and timelines for every methodology',
      'Workload views before people burn out',
      'Client portals scoped to what they see',
      'Time logs that improve estimates',
      'Fewer status meetings, more delivery',
      'Templates that start projects faster',
      'Reports generated, not assembled',
    ],
    howItWorks: [
      { step: '01', title: 'Delivery Process Discovery', text: 'We map how your teams plan, approve and deliver — sprint, phase or hybrid.' },
      { step: '02', title: 'Workflow Design', text: 'Project templates, boards, timelines and permission model are designed with your leads.' },
      { step: '03', title: 'Build & Integrate', text: 'The platform is developed in iterations and connected to chat, email and repos.' },
      { step: '04', title: 'Migration & Pilot', text: 'Active projects are imported and one team pilots the full workflow end to end.' },
      { step: '05', title: 'Roll Out & Improve', text: 'Company-wide adoption with training, templates and reporting tuned per team.' },
    ],
    useCases: [
      'Client project delivery',
      'Sprint-based product teams',
      'Construction and site projects',
      'Marketing campaign production',
      'Internal process initiatives',
      'Retainer and support workflows',
    ],
    industries: ['IT & Technology', 'Professional Services', 'Manufacturing', 'Education', 'Enterprises & Startups'],
    integrations: ['Team chat platforms', 'Code repositories', 'Email and calendars', 'Time-tracking tools', 'File storage', 'Custom REST APIs'],
    faqs: [
      { q: 'Which methodologies does it support?', a: 'Sprint-based agile, kanban, phase-based waterfall and hybrids — boards, fields and workflows are configured around how each team already plans work.' },
      { q: 'Can we migrate from Jira, Asana or spreadsheets?', a: 'Yes — active projects, tasks, owners and histories are imported where the source allows, and teams run in parallel until confident.' },
      { q: 'Can clients see project progress?', a: 'Optional client views show selected projects, milestones and deliverables — scoped so internal discussion and commercial data stay internal.' },
      { q: 'Does it handle resource planning?', a: 'Workload views show assignments across projects, highlight over-allocation and compare planned versus actual hours.' },
      { q: 'How long does implementation take?', a: 'A focused first release — projects, tasks, boards, notifications and permissions — typically takes 8–12 weeks, with timesheet and resource modules phased next.' },
    ],
    related: ['hrms-software', 'custom-crm', 'inventory-management', 'learning-management-system'],
    seoTitle: 'Project Management Software | Tasks, Teams & Timelines | SoSapient',
    seoDescription:
      'Custom project management software — project planning, tasks and subtasks, Kanban boards, Gantt timelines, time tracking and team collaboration.',
    keywords: ['Project Management Software', 'Task Management Tool', 'Kanban Board Software', 'Team Collaboration Platform'],
    mockup: {
      variant: 'kanban',
      windowTitle: 'Projects · Delivery Board',
      nav: ['Dashboard', 'Projects', 'Board', 'Timeline', 'Team', 'Reports'],
      kpis: [
        { label: 'Active Projects', value: '12', delta: '4 shipping this month' },
        { label: 'Tasks Completed', value: '216', delta: '+38 this week' },
        { label: 'Overdue', value: '3', delta: '-5 vs last week' },
        { label: 'Team Members', value: '24' },
      ],
      stages: [
        { title: 'To Do', count: '18', cards: [{ title: 'Onboarding flow copy', meta: 'Mobile App · due Fri' }, { title: 'Vendor API review', meta: 'ERP Phase 2 · due Mon' }] },
        { title: 'In Progress', count: '11', cards: [{ title: 'Dashboard charts', meta: 'Analytics · Arjun' }, { title: 'Attendance module QA', meta: 'HRMS · Sneha' }] },
        { title: 'Review', count: '6', cards: [{ title: 'Checkout redesign', meta: 'E-commerce · awaiting UAT' }, { title: 'Invoice templates', meta: 'Finance · 2 comments' }] },
        { title: 'Done', count: '24', cards: [{ title: 'Lead scoring pilot', meta: 'CRM · shipped' }, { title: 'Report exports', meta: 'ERP · shipped' }] },
      ],
    },
  },
];

export const productBySlug = (slug: string): Product | undefined =>
  PRODUCTS.find((p) => p.slug === slug);

export const PRODUCT_SLUGS: string[] = PRODUCTS.map((p) => p.slug);

/* --------------------------- /products page data --------------------------- */

export const PRODUCT_WHY_CHOOSE: { icon: string; title: string; text: string }[] = [
  { icon: 'Briefcase', title: 'Business-Focused Development', text: 'Every product is designed around real operating workflows, not feature checklists.' },
  { icon: 'Rocket', title: 'Scalable Architecture', text: 'Cloud-ready systems that grow from a pilot team to organization-wide rollout.' },
  { icon: 'Settings', title: 'Customizable Functionality', text: 'Modules, fields and workflows configured to how your business actually works.' },
  { icon: 'ShieldCheck', title: 'Secure & Reliable Systems', text: 'Role-based access, audit trails and encryption built into the foundation.' },
  { icon: 'Palette', title: 'Modern User Experience', text: 'Clean, fast interfaces your team understands without a training manual.' },
  { icon: 'Brain', title: 'AI-Ready Integrations', text: 'Data structures and APIs ready for scoring, summaries and assistants later.' },
  { icon: 'Workflow', title: 'Automation Capabilities', text: 'Approvals, alerts and handoffs that run themselves instead of relying on memory.' },
  { icon: 'HelpCircle', title: 'Dedicated Technical Support', text: 'A team that already knows your codebase when you need help or improvements.' },
];

export const PRODUCT_APPROACH: { step: string; title: string; text: string }[] = [
  { step: '01', title: 'Understand Business Requirements', text: 'We start with your workflows, pain points and goals to define what the software must achieve.' },
  { step: '02', title: 'Plan and Design', text: 'Architecture, module scope and UX are designed and validated before a line of code is written.' },
  { step: '03', title: 'Development and Integration', text: 'Iterative builds with working demos each cycle, connected to your existing tools and data.' },
  { step: '04', title: 'Testing and Quality Assurance', text: 'Functional, performance and security testing against real scenarios before release.' },
  { step: '05', title: 'Deployment and Implementation', text: 'Staged rollout with data migration, role-based training and parallel runs where needed.' },
  { step: '06', title: 'Continuous Support and Improvement', text: 'Monitoring, fixes and feature iterations guided by how your team actually uses the product.' },
];

export const PRODUCT_INDUSTRIES: { icon: string; name: string; text: string }[] = [
  { icon: 'Cpu', name: 'IT & Technology', text: 'Delivery teams, SaaS operations and internal tooling.' },
  { icon: 'HeartPulse', name: 'Healthcare', text: 'Clinics, diagnostics and patient-facing operations.' },
  { icon: 'GraduationCap', name: 'Education', text: 'Institutions, cohorts and corporate training.' },
  { icon: 'Building2', name: 'Real Estate', text: 'Developers, brokers and property sales teams.' },
  { icon: 'Factory', name: 'Manufacturing', text: 'Production, inventory and supply-chain workflows.' },
  { icon: 'ShoppingCart', name: 'Retail & E-commerce', text: 'Catalogues, orders, stock and fulfilment.' },
  { icon: 'Scale', name: 'Professional Services', text: 'Client projects, billing and knowledge work.' },
  { icon: 'Rocket', name: 'Enterprises & Startups', text: 'Scaling operations without scaling chaos.' },
];

