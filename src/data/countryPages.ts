/**
 * Data for the template country landing pages
 * (src/pages/countries/CountryLanding.tsx), served at /<slug>.
 *
 * Sibling files:
 *   - src/data/countries.ts    → footer registry (display order + `path`
 *                                once a page exists). India is bespoke
 *                                (src/pages/countries/IndiaLanding.tsx).
 *   - src/data/countryPages.ts → THIS file: the 8 template country pages.
 *
 * FACTS — never contradict these:
 *   - SoSapient is HEADQUARTERED IN UJJAIN, MADHYA PRADESH — the only office.
 *     Every country below is a SERVICE AREA served remotely from Ujjain.
 *     Never imply an office, team, warehouse or partner exists abroad.
 *   - No invented numbers, awards, ratings, clients, reviews, revenue or
 *     statistics. No claims about ranking, results or guaranteed outcomes.
 *   - Tax rates, privacy laws and payment providers are well-known public
 *     facts stated as design considerations, never as legal advice or as a
 *     claim that a specific integration has already been delivered. Rules
 *     change — always validate against current requirements before go-live.
 *   - Pricing is deliberately absent: only the India page carries indicative
 *     bands (approved separately). Other countries use "request an estimate".
 *
 * Keep slugs in sync with:
 *   - COUNTRY_LANDING_SLUGS usage in src/App.tsx (explicit routes)
 *   - STATIC_ROUTES in scripts/lib/routes.mjs (sitemap + prerender)
 *   - `path` on the matching entry in src/data/countries.ts (footer link)
 *   - the Country Landing Pages section of public/llms.txt
 */

/** Real /industries/<slug> route, or omit when no matching page exists. */
export type IndustryIconKey =
  | 'realestate'
  | 'logistics'
  | 'tourism'
  | 'retail'
  | 'finance'
  | 'fintech'
  | 'healthcare'
  | 'startups'
  | 'education'
  | 'manufacturing'
  | 'media'
  | 'professional'
  | 'bpo'
  | 'agriculture'
  | 'saas'
  | 'security'
  | 'trading'
  | 'pharma';

export interface CountryMarket {
  name: string;
  blurb: string;
  /** Link only when a real page exists (currently Dubai, for the UAE). */
  to?: string;
}

export interface CountryIndustry {
  title: string;
  blurb: string;
  icon: IndustryIconKey;
  /** Real /industries/<slug> route only — never a guessed URL. */
  to?: string;
}

export interface CountryText {
  title: string;
  blurb: string;
}

export interface CountryLandingData {
  /** URL segment: /<slug> */
  slug: string;
  /** Footer / breadcrumb display name, e.g. "UAE" */
  name: string;
  /** Full name for structured data (areaServed), e.g. "United Arab Emirates" */
  fullName: string;
  /** Region shown next to the hero badge, e.g. "Middle East" */
  region: string;
  /** Hero badge, e.g. "UAE · Serving businesses across the Emirates" */
  eyebrow: string;
  /** Hero sub-headline under the keyword H1. */
  headline: string;
  /** 2 hero paragraphs. */
  intro: string[];
  /** 4 hero trust bullets. */
  trust: string[];
  /** Hero coverage panel rows: markets we deliver into. */
  coverage: { city: string; sub: string }[];
  /** Capability chips under the coverage panel. */
  chips: string[];
  /** Section 2 — local business requirements. Exactly 7 (icon is index-based). */
  localTitle: string;
  localIntro: string;
  localPoints: CountryText[];
  /** Section 3 — cities / business areas we serve. */
  marketsTitle: string;
  marketsIntro: string;
  markets: CountryMarket[];
  /** Plain-text extra markets (linked only where a page exists). */
  extraMarkets: string[];
  /** Section 4 — industries, 6–8 cards. */
  industries: CountryIndustry[];
  /** Section 5 — how we work together (timezone-specific). */
  collaborationTitle: string;
  collaborationIntro: string;
  steps: CountryText[];
  /** Sidebar copy beside the steps (timezone / engagement note). */
  hqNote: string;
  /** Section 6 — FAQs (8, country-specific). */
  faqs: { q: string; a: string }[];
  /** Unique meta description (~150–160 chars). */
  metaDescription: string;
  /** Extra keyword phrases on top of the shared country keyword set. */
  extraKeywords: string[];
}

/** Explicit route slugs — consumed by src/App.tsx. */
export const COUNTRY_PAGES: CountryLandingData[] = [
  /* ------------------------------ UAE ------------------------------ */
  {
    slug: 'uae',
    name: 'UAE',
    fullName: 'United Arab Emirates',
    region: 'Middle East',
    eyebrow: 'UAE · Serving businesses across the Emirates',
    headline: 'Software Built for the Way the UAE Does Business.',
    intro: [
      'The UAE runs on trade, logistics, real estate, tourism and a fast-growing base of free-zone and mainland businesses competing on speed and presentation. Technology here is expected to look as good as it works.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, building custom digital solutions for startups, SMEs and enterprises across the UAE — delivered remotely with scheduled calls, written updates and shared documentation.',
      'From VAT-ready invoicing and regional payment integrations to bilingual interfaces, ERP software and AI-powered platforms, we develop technology that fits how your business actually operates.',
    ],
    trust: [
      'Delivered remotely from our Ujjain head office',
      'English and Arabic interface capability',
      'Custom software, AI and digital solutions',
      'End-to-end development and technical support',
    ],
    coverage: [
      { city: 'Dubai', sub: 'Trade, logistics, real estate & tourism' },
      { city: 'Abu Dhabi', sub: 'Government, energy, finance & healthcare' },
      { city: 'Sharjah', sub: 'Manufacturing, education & media' },
      { city: 'Ajman', sub: 'SMEs, trading & light industry' },
      { city: 'Ras Al Khaimah', sub: 'Manufacturing, tourism & services' },
    ],
    chips: ['VAT-ready invoicing', 'Regional payment gateways', 'Arabic & English', 'WhatsApp workflows'],
    localTitle: 'Software Designed Around the Way the UAE Does Business.',
    localIntro:
      'The UAE has its own tax regime, payment habits, bilingual expectations and free-zone structures. A platform built for another market rarely fits without adaptation — so we plan for these requirements before a line of code is written.',
    localPoints: [
      {
        title: 'VAT & Corporate Compliance',
        blurb:
          'Build systems with UAE VAT (5%) invoice workflows, Tax Registration Number handling and audit-ready records for your accountant — validated against current Federal Tax Authority requirements before go-live.',
      },
      {
        title: 'Regional Payment Integrations',
        blurb:
          'Integrate cards, Apple Pay, cash-on-delivery workflows and regional gateways such as Telr, PayTabs and Network International based on your business model and chosen provider.',
      },
      {
        title: 'Accounting & Invoicing',
        blurb:
          'Connect applications with the accounting platforms UAE businesses rely on — Zoho Books, QuickBooks and Xero — to cut manual re-entry between systems.',
      },
      {
        title: 'WhatsApp Business Communication',
        blurb:
          'Automate enquiries, quotes, order updates and appointment reminders. WhatsApp is central to how UAE customers expect to hear from a business.',
      },
      {
        title: 'Bilingual User Experiences',
        blurb:
          'English and Arabic interfaces with right-to-left layout support where the audience needs it, designed so both languages feel first-class rather than translated afterwards.',
      },
      {
        title: 'Mobile-First Applications',
        blurb:
          'Responsive, lightweight applications that hold up on smartphones, tablets and desktops — the default way customers and teams in the UAE browse and work.',
      },
      {
        title: 'Security & Data Management',
        blurb:
          'Role-based access, authentication, data protection and application security aligned with UAE data protection law and the specific requirements of your project.',
      },
    ],
    marketsTitle: 'Technology Solutions for Businesses Across the UAE.',
    marketsIntro:
      'Great businesses are not confined to one emirate. We work with organisations across the UAE, adapting our approach to their industry, customers and operational realities — from free-zone startups to established mainland groups.',
    markets: [
      {
        name: 'Dubai',
        blurb: 'Global trading, logistics, real estate and tourism businesses competing on speed and customer experience.',
        to: '/software-company-in-dubai',
      },
      { name: 'Abu Dhabi', blurb: 'Government-adjacent services, energy, finance and healthcare organisations with formal procurement needs.' },
      { name: 'Sharjah', blurb: 'Manufacturing, education, publishing and media businesses scaling their operations digitally.' },
      { name: 'Ajman', blurb: 'Growing SMEs, trading houses and light-industry businesses moving off spreadsheets and manual processes.' },
      { name: 'Ras Al Khaimah', blurb: 'Manufacturing, tourism and service businesses building their first serious digital platforms.' },
    ],
    extraMarkets: ['Fujairah', 'Dubai free zones', 'Abu Dhabi free zones', 'Sharjah free zones'],
    industries: [
      { title: 'Real Estate & Property', blurb: 'Property listings, lead management, enquiry pipelines and agent portals.', icon: 'realestate', to: '/industries/proptech-real-estate' },
      { title: 'Logistics & Trade', blurb: 'Shipment visibility, freight workflows, warehouse operations and trade documentation.', icon: 'logistics', to: '/industries/logistics-supply-chain' },
      { title: 'Tourism & Hospitality', blurb: 'Booking systems, concierge workflows, guest communication and venue platforms.', icon: 'tourism', to: '/industries/travel-hospitality-tourism' },
      { title: 'Retail & E-commerce', blurb: 'Online stores, order management, inventory and omnichannel customer engagement.', icon: 'retail', to: '/industries/ecommerce-retail' },
      { title: 'Finance & Fintech', blurb: 'Digital onboarding, dashboards, payment flows and customer management systems.', icon: 'fintech' },
      { title: 'Healthcare', blurb: 'Appointment platforms, clinic management and connected healthcare experiences.', icon: 'healthcare', to: '/industries/healthcare-telehealth' },
      { title: 'Startups & SMEs', blurb: 'MVPs, business portals and automation for teams moving fast with lean resources.', icon: 'startups', to: '/industries/business-process-automation' },
      { title: 'Education', blurb: 'Learning platforms, student portals and institute management systems.', icon: 'education', to: '/industries/education-edtech' },
    ],
    collaborationTitle: 'Distance Should Never Limit Great Collaboration.',
    collaborationIntro:
      'The UAE clock is only 1.5 hours ahead of our head office, so most of your working day overlaps with ours. That makes real-time conversation easy — and everything is still documented so nothing depends on a single call.',
    steps: [
      { title: 'Requirement discussions', blurb: 'Video calls inside your working day, in English or with language support as needed, to understand your goals, users and constraints.' },
      { title: 'Collaborative planning', blurb: 'A written scope covering features, deliverables, milestones and an estimated timeline before development begins.' },
      { title: 'Regular progress updates', blurb: 'Scheduled demos and written status updates so stakeholders across the Emirates always know where the project stands.' },
      { title: 'Testing and demonstrations', blurb: 'Review working software at each milestone and share feedback before anything reaches your customers.' },
      { title: 'Deployment and handover', blurb: 'Agreed deliverables, documentation, access and source-code handover exactly as defined in your project agreement.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — a 1.5-hour time difference from the UAE, so most of your working day overlaps with ours.',
    faqs: [
      {
        q: 'Does SoSapient work with businesses in the UAE?',
        a: 'Yes. We work with businesses across the UAE — Dubai, Abu Dhabi, Sharjah, Ajman and the free zones — from our head office in Ujjain, Madhya Pradesh. Projects run remotely with scheduled calls, written updates and shared documentation.',
      },
      {
        q: 'Do you have an office in Dubai or the UAE?',
        a: 'No. SoSapient has one office: the head office in Ujjain, Madhya Pradesh, India. The UAE is a service area — we deliver projects there remotely. We will never imply a local presence that does not exist.',
      },
      {
        q: 'Can you build VAT-ready invoicing for a UAE business?',
        a: 'We can build invoicing workflows with VAT calculation, Tax Registration Number fields and tax reporting according to your requirements. Tax and accounting rules change, so they should be validated against current Federal Tax Authority requirements before deployment.',
      },
      {
        q: 'Which payment gateways can you integrate in the UAE?',
        a: 'We can integrate supported gateways and payment workflows — including Telr, PayTabs and Network International — plus card, Apple Pay and cash-on-delivery flows, depending on the provider you select and your business model.',
      },
      {
        q: 'Can you build Arabic and English interfaces?',
        a: 'Yes. We build bilingual interfaces with English and Arabic content, including right-to-left layout handling where required, so neither language feels like an afterthought.',
      },
      {
        q: 'How do you handle the time difference?',
        a: 'The UAE is 1.5 hours ahead of our Ujjain head office, so most of your working day overlaps with ours. We schedule calls in your hours and back them with written updates and shared documentation.',
      },
      {
        q: 'How much does software development cost?',
        a: 'Cost depends on functionality, integrations, design, security and infrastructure. We provide a project-specific estimate after understanding your requirements — there is no fixed price list.',
      },
      {
        q: 'Will I own the software you build?',
        a: 'Source-code delivery, intellectual property ownership, documentation and handover are defined in the project agreement, with clear ownership terms for every engagement.',
      },
    ],
    metaDescription:
      'SoSapient builds custom software, mobile apps, ERP and AI solutions for businesses across the UAE — VAT-ready invoicing, regional payment gateways and Arabic-ready interfaces.',
    extraKeywords: ['Software Company in UAE', 'Web Development Dubai', 'AI Company Abu Dhabi'],
  },

  /* -------------------------- United States ------------------------- */
  {
    slug: 'united-states',
    name: 'United States',
    fullName: 'United States',
    region: 'North America',
    eyebrow: 'United States · Serving businesses nationwide',
    headline: 'Software Engineering Built for American Scale.',
    intro: [
      'US businesses buy on proof: clear scope, credible engineering and a partner who can hold their own in a technical conversation. Generic off-the-shelf tools rarely survive contact with real workflows at scale.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, building custom digital solutions for American startups, SMEs and enterprises — delivered remotely with structured communication across time zones.',
      'From SaaS platforms and payment-ready applications to healthcare workflows, ERP systems and AI-powered products, we engineer for the reliability, security and maintainability US stakeholders expect.',
    ],
    trust: [
      'Delivered remotely from our Ujjain head office',
      'English-language projects across US time zones',
      'Custom software, AI and digital solutions',
      'End-to-end development and technical support',
    ],
    coverage: [
      { city: 'New York', sub: 'Finance, media, retail & startups' },
      { city: 'San Francisco Bay Area', sub: 'SaaS, AI & venture-backed products' },
      { city: 'Austin', sub: 'Fast-growing tech & enterprise teams' },
      { city: 'Seattle', sub: 'Cloud, e-commerce & enterprise software' },
      { city: 'Chicago', sub: 'Logistics, manufacturing & professional services' },
      { city: 'Los Angeles', sub: 'Media, entertainment & direct-to-consumer' },
    ],
    chips: ['SaaS & platform builds', 'Payment integrations', 'AI & automation', 'Scalable architecture'],
    localTitle: 'Software Designed Around the Way the US Does Business.',
    localIntro:
      'The US market has its own regulatory patchwork, accounting conventions, channel preferences and compliance expectations. We plan for them up front so your platform fits the business it has to run.',
    localPoints: [
      {
        title: 'Sales Tax & Compliance Records',
        blurb:
          'Sales tax rules differ state by state with no single national rate, so we build configurable tax handling, invoice records and reporting hooks that your finance team and advisors can configure per state.',
      },
      {
        title: 'Payment Integrations',
        blurb:
          'Integrate cards, digital wallets, ACH transfers and subscription billing through providers such as Stripe and PayPal, structured around your pricing model and chosen processor.',
      },
      {
        title: 'Accounting & Business Software',
        blurb:
          'Connect applications with QuickBooks, Xero and the reporting workflows your finance team already uses, reducing duplicate entry between operational systems and the books.',
      },
      {
        title: 'Customer Communication Channels',
        blurb:
          'Automate notifications, confirmations, reminders and support flows across email, SMS and the messaging channels your customers actually use.',
      },
      {
        title: 'English-First, Localization-Ready',
        blurb:
          'Interfaces designed for American English, structured so Spanish or other language variants can be added without rebuilding the application.',
      },
      {
        title: 'Mobile-First Applications',
        blurb:
          'Responsive, fast applications tested across the devices your customers and teams use — smartphones, tablets and desktops alike.',
      },
      {
        title: 'Security & Data Privacy',
        blurb:
          'Role-based access, authentication, audit trails and privacy controls aligned with applicable state privacy laws and sector requirements — validated with your advisors for your specific situation.',
      },
    ],
    marketsTitle: 'Technology Solutions for Businesses Across the United States.',
    marketsIntro:
      'From venture-backed startups to established multi-location businesses, we work with American organisations in every major region — adapting our approach to their industry, team structure and stage of growth.',
    markets: [
      { name: 'New York', blurb: 'Finance, media, retail and professional services businesses with formal delivery expectations.' },
      { name: 'San Francisco Bay Area', blurb: 'SaaS and AI products built for investors, users and enterprise buyers who read the fine print.' },
      { name: 'Austin', blurb: 'Fast-growing technology and enterprise teams scaling products without scaling overhead.' },
      { name: 'Seattle', blurb: 'Cloud, e-commerce and enterprise software teams that expect engineering discipline.' },
      { name: 'Chicago', blurb: 'Logistics, manufacturing and professional services firms modernising core operations.' },
      { name: 'Los Angeles', blurb: 'Media, entertainment and direct-to-consumer brands building customer-facing platforms.' },
    ],
    extraMarkets: ['Boston', 'Denver', 'Miami', 'Atlanta', 'Phoenix', 'San Diego'],
    industries: [
      { title: 'SaaS & Startups', blurb: 'MVPs, subscription platforms, billing systems and scalable product architecture.', icon: 'saas', to: '/industries/custom-enterprise-web-apps' },
      { title: 'Healthcare', blurb: 'Appointment platforms, patient workflows and connected healthcare experiences.', icon: 'healthcare', to: '/industries/healthcare-telehealth' },
      { title: 'Finance & Fintech', blurb: 'Digital onboarding, dashboards, payment flows and customer management systems.', icon: 'fintech' },
      { title: 'Retail & E-commerce', blurb: 'Online stores, order management, inventory and customer engagement.', icon: 'retail', to: '/industries/ecommerce-retail' },
      { title: 'Logistics & Transportation', blurb: 'Fleet visibility, shipment tracking, delivery workflows and automation.', icon: 'logistics', to: '/industries/logistics-supply-chain' },
      { title: 'Professional Services', blurb: 'Client portals, matter tracking, billing and practice management systems.', icon: 'professional', to: '/industries/professional-services-legaltech' },
      { title: 'Media & Entertainment', blurb: 'Content platforms, subscription experiences and audience-facing products.', icon: 'media', to: '/industries/media-entertainment' },
      { title: 'Security & Compliance', blurb: 'Access control, auditability and secure-by-design application architecture.', icon: 'security', to: '/industries/cybersecurity' },
    ],
    collaborationTitle: 'Structured Delivery Across Time Zones.',
    collaborationIntro:
      'US time zones sit behind our head office, so we work with a deliberate overlap window rather than pretending the gap is not there. Everything important is written down, so progress never depends on a single call.',
    steps: [
      { title: 'Requirement discussions', blurb: 'Calls scheduled inside your working day in EST, CST, MST or PST, covering goals, users, constraints and success criteria.' },
      { title: 'Collaborative planning', blurb: 'A written scope with features, milestones and estimated timelines — so your stakeholders can review it asynchronously.' },
      { title: 'Regular progress updates', blurb: 'Scheduled demos and written status updates during the overlap window, with decisions captured in writing afterwards.' },
      { title: 'Testing and demonstrations', blurb: 'Working software to review at each milestone, with structured feedback before anything ships to your users.' },
      { title: 'Deployment and handover', blurb: 'Deliverables, documentation, access and source-code handover as defined in your project agreement.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — we schedule a daily overlap window with US time zones and keep every decision documented.',
    faqs: [
      {
        q: 'Does SoSapient work with businesses in the United States?',
        a: 'Yes. We work with startups, SMEs and enterprises across US time zones from our head office in Ujjain, Madhya Pradesh, India. Projects run remotely with scheduled calls inside your working day, written updates and shared documentation.',
      },
      {
        q: 'Do you have an office in the United States?',
        a: 'No. SoSapient has one office: the head office in Ujjain, Madhya Pradesh, India. The United States is a service area — we deliver projects there remotely and never claim a local presence that does not exist.',
      },
      {
        q: 'How do you handle the time difference with US teams?',
        a: 'We schedule a daily overlap window that matches your time zone — EST, CST, MST or PST — and use written updates, recorded demos and shared documentation so work continues smoothly outside that window.',
      },
      {
        q: 'Can you build payment and subscription billing features?',
        a: 'Yes. We integrate supported gateways and billing flows — including Stripe and PayPal — for one-time payments, subscriptions and ACH, depending on the provider you select and your business model.',
      },
      {
        q: 'Can you work with our existing codebase?',
        a: 'Yes. We can assess an existing application, identify constraints and plan upgrades, integrations, performance work or ongoing maintenance before proposing any change.',
      },
      {
        q: 'How do you handle data privacy requirements?',
        a: 'We build role-based access, authentication, audit trails and privacy controls into the platform. Applicable US privacy and sector rules vary by state and industry, so we work with your advisors to match your specific obligations.',
      },
      {
        q: 'How much does software development cost?',
        a: 'Cost depends on functionality, integrations, design, security and infrastructure. We provide a project-specific estimate after understanding your requirements — there is no fixed price list.',
      },
      {
        q: 'Will I own the software you build?',
        a: 'Source-code delivery, intellectual property ownership, documentation and handover are defined in the project agreement, with clear ownership terms for every engagement.',
      },
    ],
    metaDescription:
      'SoSapient builds custom software, web and mobile apps, ERP, CRM and AI solutions for startups and enterprises across the United States — delivered across US time zones.',
    extraKeywords: ['Software Company in USA', 'Offshore Development Team', 'AI Development Company USA'],
  },

  /* -------------------------- United Kingdom ------------------------ */
  {
    slug: 'united-kingdom',
    name: 'United Kingdom',
    fullName: 'United Kingdom',
    region: 'Europe',
    eyebrow: 'United Kingdom · Serving businesses across the UK',
    headline: 'Practical Software for Ambitious UK Businesses.',
    intro: [
      'UK buyers expect clarity: a defined scope, honest timelines and documentation that survives staff turnover. Compliance is not optional either — VAT records, data protection and accessibility expectations all shape what gets built.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, building custom digital solutions for UK startups, SMEs and enterprises — delivered remotely with structured, documented collaboration.',
      'From GDPR-conscious platforms and payment integrations to ERP systems, SaaS products and AI-powered automation, we build technology your team can operate long after handover.',
    ],
    trust: [
      'Delivered remotely from our Ujjain head office',
      'English-language projects across UK hours',
      'Custom software, AI and digital solutions',
      'End-to-end development and technical support',
    ],
    coverage: [
      { city: 'London', sub: 'Finance, fintech, media & professional services' },
      { city: 'Manchester', sub: 'Digital, retail & media businesses' },
      { city: 'Birmingham', sub: 'Manufacturing, logistics & services' },
      { city: 'Edinburgh', sub: 'Finance, tourism & public services' },
      { city: 'Leeds', sub: 'Healthcare, finance & legal services' },
      { city: 'Bristol', sub: 'Creative, aerospace & technology teams' },
    ],
    chips: ['VAT-ready invoicing', 'Open Banking flows', 'GDPR-conscious builds', 'Documented delivery'],
    localTitle: 'Software Designed Around the Way the UK Does Business.',
    localIntro:
      'The UK combines a mature digital economy with specific tax, privacy and accessibility expectations. We plan for those requirements before development so the platform fits your obligations, not just your feature list.',
    localPoints: [
      {
        title: 'VAT & Records',
        blurb:
          'Build invoicing and record-keeping workflows that handle UK VAT (20%) and support the documentation your accountant needs — validated against current HMRC requirements before go-live.',
      },
      {
        title: 'Payment Integrations',
        blurb:
          'Integrate cards, Open Banking payments, Direct Debit and subscription billing through providers such as Stripe and GoCardless, structured around your pricing and recovery needs.',
      },
      {
        title: 'Accounting & Business Software',
        blurb:
          'Connect applications with Xero, QuickBooks and FreeAgent so operational data reaches your accounts without manual re-keying every month.',
      },
      {
        title: 'Customer Communication',
        blurb:
          'Automate confirmations, reminders, updates and support messages across email, SMS and messaging channels — with consent handling built into the flow.',
      },
      {
        title: 'English-First Interfaces',
        blurb:
          'Interfaces written for UK English, structured so Welsh or other language variants can be added for public-sector or regional audiences when required.',
      },
      {
        title: 'Mobile-First Applications',
        blurb:
          'Fast, responsive applications that work on the phones, tablets and desktops your customers and staff actually use.',
      },
      {
        title: 'Security & Data Protection',
        blurb:
          'Role-based access, authentication, encryption in transit and audit trails designed around UK GDPR expectations and your organisation’s specific obligations.',
      },
    ],
    marketsTitle: 'Technology Solutions for Businesses Across the UK.',
    marketsIntro:
      'From London fintechs to regional manufacturers and public-facing services, we work with organisations across all four nations — adapting our approach to their sector, procurement process and internal teams.',
    markets: [
      { name: 'London', blurb: 'Fintech, financial services, media and professional services with rigorous delivery expectations.' },
      { name: 'Manchester', blurb: 'Digital agencies, retailers and media businesses building customer-facing platforms.' },
      { name: 'Birmingham', blurb: 'Manufacturing, logistics and service businesses moving off legacy systems.' },
      { name: 'Edinburgh', blurb: 'Finance, tourism and public-sector-adjacent organisations with strict documentation needs.' },
      { name: 'Leeds', blurb: 'Healthcare, finance and legal services firms modernising operational workflows.' },
      { name: 'Bristol', blurb: 'Creative, aerospace and technology teams that value engineering craft.' },
    ],
    extraMarkets: ['Glasgow', 'Cardiff', 'Newcastle', 'Sheffield', 'Belfast'],
    industries: [
      { title: 'Finance & Fintech', blurb: 'Onboarding, dashboards, payment flows and regulated workflow tooling.', icon: 'fintech' },
      { title: 'Professional & Legal Services', blurb: 'Client portals, matter tracking, billing and practice management.', icon: 'professional', to: '/industries/professional-services-legaltech' },
      { title: 'Retail & E-commerce', blurb: 'Online stores, order management, inventory and loyalty experiences.', icon: 'retail', to: '/industries/ecommerce-retail' },
      { title: 'Healthcare & Health-Tech', blurb: 'Appointment platforms, patient workflows and connected services.', icon: 'healthcare', to: '/industries/healthcare-telehealth' },
      { title: 'Media & Entertainment', blurb: 'Content platforms, subscription products and audience engagement tools.', icon: 'media', to: '/industries/media-entertainment' },
      { title: 'Real Estate & Property', blurb: 'Listings, lead pipelines, viewings and property management systems.', icon: 'realestate', to: '/industries/proptech-real-estate' },
      { title: 'Logistics & Transport', blurb: 'Shipment visibility, fleet operations and warehouse workflows.', icon: 'logistics', to: '/industries/logistics-supply-chain' },
      { title: 'Education', blurb: 'Learning platforms, student portals and institute management systems.', icon: 'education', to: '/industries/education-edtech' },
    ],
    collaborationTitle: 'Clear Communication, Whatever the Distance.',
    collaborationIntro:
      'The UK sits close to our working day — a few hours ahead of our head office — so conversations happen live, and every decision is written down so your team can review it in its own time.',
    steps: [
      { title: 'Requirement discussions', blurb: 'Calls inside UK working hours covering business goals, users, constraints and what success looks like.' },
      { title: 'Collaborative planning', blurb: 'A written scope with features, milestones, responsibilities and estimated timelines for sign-off.' },
      { title: 'Regular progress updates', blurb: 'Scheduled demos and written status reports, so stakeholders can follow progress without chasing it.' },
      { title: 'Testing and demonstrations', blurb: 'Working software to review at each milestone, with structured feedback before final delivery.' },
      { title: 'Deployment and handover', blurb: 'Deliverables, documentation, access and source-code handover as defined in your project agreement.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — close enough to your working day for live calls, with everything documented for async review.',
    faqs: [
      {
        q: 'Does SoSapient work with businesses in the United Kingdom?',
        a: 'Yes. We work with startups, SMEs and enterprises across the UK — London, Manchester, Birmingham, Edinburgh, Leeds and beyond — from our head office in Ujjain, Madhya Pradesh, India. Projects run remotely with scheduled calls, written updates and shared documentation.',
      },
      {
        q: 'Do you have an office in the UK?',
        a: 'No. SoSapient has one office: the head office in Ujjain, Madhya Pradesh, India. The United Kingdom is a service area — we deliver projects there remotely and never claim a local presence that does not exist.',
      },
      {
        q: 'Can you build VAT-ready invoicing for a UK business?',
        a: 'We can build invoicing and record-keeping workflows that handle UK VAT and produce the documentation your accountant needs. Tax rules change, so they should be validated against current HMRC requirements before deployment.',
      },
      {
        q: 'Can you integrate Open Banking or Direct Debit payments?',
        a: 'We can integrate supported payment methods — cards, Open Banking payments and Direct Debit through providers such as Stripe and GoCardless — depending on your provider choice and business model.',
      },
      {
        q: 'How do you approach UK GDPR?',
        a: 'We design in role-based access, authentication, audit trails, data minimisation and consent handling as part of the platform. Your organisation’s specific obligations should be confirmed with your data protection advisor.',
      },
      {
        q: 'How much does software development cost?',
        a: 'Cost depends on functionality, integrations, design, security and infrastructure. We provide a project-specific estimate after understanding your requirements — there is no fixed price list.',
      },
      {
        q: 'How long does a project take?',
        a: 'Timelines depend on complexity and scope. A smaller application may take a few weeks, while a comprehensive ERP or SaaS platform may take several months. You receive a written scope with a timeline before development starts.',
      },
      {
        q: 'Will I own the software you build?',
        a: 'Source-code delivery, intellectual property ownership, documentation and handover are defined in the project agreement, with clear ownership terms for every engagement.',
      },
    ],
    metaDescription:
      'SoSapient builds custom software, web and mobile applications, ERP, CRM and AI solutions for startups and businesses across the United Kingdom.',
    extraKeywords: ['Software Company in UK', 'Web Development Company London', 'AI Development UK'],
  },

  /* ------------------------------ Canada ---------------------------- */
  {
    slug: 'canada',
    name: 'Canada',
    fullName: 'Canada',
    region: 'North America',
    eyebrow: 'Canada · Serving businesses coast to coast',
    headline: 'Software That Works in Both Official Languages.',
    intro: [
      'Canadian businesses operate across two languages, ten provinces and a federal-provincial tax structure that generic software handles badly. Add privacy expectations and long winters of legacy systems, and the case for purpose-built software is easy to make.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, building custom digital solutions for Canadian startups, SMEs and enterprises — delivered remotely with structured collaboration across time zones.',
      'From bilingual platforms and GST/HST-ready invoicing to e-commerce, ERP systems and AI-powered automation, we build software shaped around how your organisation actually works.',
    ],
    trust: [
      'Delivered remotely from our Ujjain head office',
      'English and French interface capability',
      'Custom software, AI and digital solutions',
      'End-to-end development and technical support',
    ],
    coverage: [
      { city: 'Toronto', sub: 'Finance, SaaS, retail & media' },
      { city: 'Vancouver', sub: 'Games, e-commerce & clean technology' },
      { city: 'Montreal', sub: 'Bilingual products, AI research & media' },
      { city: 'Calgary', sub: 'Energy, logistics & growing startups' },
      { city: 'Ottawa', sub: 'Government services & technology firms' },
    ],
    chips: ['English & French', 'GST/HST-ready invoicing', 'Interac & card payments', 'PIPEDA-aware builds'],
    localTitle: 'Software Designed Around the Way Canada Does Business.',
    localIntro:
      'Two languages, provincial variation and a federal-provincial tax split make Canadian software requirements distinctive. We plan for them before development so your platform fits the business it has to run.',
    localPoints: [
      {
        title: 'GST, HST & PST Handling',
        blurb:
          'Build invoicing that handles the federal GST plus provincial HST or PST combinations, with clean records for your accountant — validated against current CRA requirements before go-live.',
      },
      {
        title: 'Payment Integrations',
        blurb:
          'Integrate Interac transfers, cards and online payment flows through providers such as Stripe, structured around your checkout or billing model and your chosen processor.',
      },
      {
        title: 'Accounting & Business Software',
        blurb:
          'Connect applications with QuickBooks, Xero and Wave so operational data reaches your books without duplicate entry at month end.',
      },
      {
        title: 'Customer Communication',
        blurb:
          'Automate confirmations, reminders and service updates across email, SMS and messaging channels — in the language each customer prefers.',
      },
      {
        title: 'Bilingual User Experiences',
        blurb:
          'English and French interfaces designed as equals — particularly for Quebec and national audiences — rather than a translation bolted on near the end.',
      },
      {
        title: 'Mobile-First Applications',
        blurb:
          'Responsive, lightweight applications that perform on the phones, tablets and desktops your customers and teams use every day.',
      },
      {
        title: 'Security & Privacy',
        blurb:
          'Role-based access, authentication, audit trails and privacy controls aligned with PIPEDA and applicable provincial requirements, confirmed with your advisors for your situation.',
      },
    ],
    marketsTitle: 'Technology Solutions for Businesses Across Canada.',
    marketsIntro:
      'From Toronto fintechs to Vancouver consumer brands and Montreal bilingual products, we work with Canadian organisations in every major region — adapting our approach to their language, sector and stage.',
    markets: [
      { name: 'Toronto', blurb: 'Financial services, SaaS, retail and media businesses with national customer bases.' },
      { name: 'Vancouver', blurb: 'Games, e-commerce and clean-technology teams shipping consumer-facing products.' },
      { name: 'Montreal', blurb: 'Bilingual platforms, AI research spin-outs and media businesses serving French and English audiences.' },
      { name: 'Calgary', blurb: 'Energy, logistics and a fast-growing startup scene modernising core operations.' },
      { name: 'Ottawa', blurb: 'Government-adjacent services and technology firms with formal documentation needs.' },
    ],
    extraMarkets: ['Edmonton', 'Winnipeg', 'Quebec City', 'Halifax', 'Victoria'],
    industries: [
      { title: 'Retail & E-commerce', blurb: 'Online stores, order management, inventory and bilingual customer engagement.', icon: 'retail', to: '/industries/ecommerce-retail' },
      { title: 'Finance & Fintech', blurb: 'Onboarding, dashboards, payment flows and customer management systems.', icon: 'fintech' },
      { title: 'Healthcare', blurb: 'Appointment platforms, clinic workflows and connected care experiences.', icon: 'healthcare', to: '/industries/healthcare-telehealth' },
      { title: 'Education', blurb: 'Learning platforms, student portals and institute management systems.', icon: 'education', to: '/industries/education-edtech' },
      { title: 'Real Estate & Property', blurb: 'Listings, lead pipelines, viewings and property management tools.', icon: 'realestate', to: '/industries/proptech-real-estate' },
      { title: 'Logistics & Transportation', blurb: 'Fleet visibility, shipment tracking and cross-border delivery workflows.', icon: 'logistics', to: '/industries/logistics-supply-chain' },
      { title: 'Professional Services', blurb: 'Client portals, billing, scheduling and practice management systems.', icon: 'professional', to: '/industries/professional-services-legaltech' },
      { title: 'Startups & SaaS', blurb: 'MVPs, subscription platforms and scalable product architecture.', icon: 'saas', to: '/industries/custom-enterprise-web-apps' },
    ],
    collaborationTitle: 'Structured Delivery Across Time Zones.',
    collaborationIntro:
      'Canada sits behind our head office, so we plan a deliberate overlap window for your time zone and keep every decision in writing — progress never depends on one call happening at an awkward hour.',
    steps: [
      { title: 'Requirement discussions', blurb: 'Calls scheduled in your working day — Eastern, Mountain or Pacific — covering goals, users, constraints and success criteria.' },
      { title: 'Collaborative planning', blurb: 'A written scope with features, milestones and estimated timelines your whole team can review asynchronously.' },
      { title: 'Regular progress updates', blurb: 'Scheduled demos and written status updates, with decisions captured for anyone who missed the call.' },
      { title: 'Testing and demonstrations', blurb: 'Working software to review at each milestone, with structured feedback before anything reaches your customers.' },
      { title: 'Deployment and handover', blurb: 'Deliverables, documentation, access and source-code handover as defined in your project agreement.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — we schedule an overlap window for Eastern, Mountain or Pacific time and document every decision.',
    faqs: [
      {
        q: 'Does SoSapient work with businesses in Canada?',
        a: 'Yes. We work with startups, SMEs and enterprises across Canada — Toronto, Vancouver, Montreal, Calgary, Ottawa and beyond — from our head office in Ujjain, Madhya Pradesh, India. Projects run remotely with scheduled calls, written updates and shared documentation.',
      },
      {
        q: 'Do you have an office in Canada?',
        a: 'No. SoSapient has one office: the head office in Ujjain, Madhya Pradesh, India. Canada is a service area — we deliver projects there remotely and never claim a local presence that does not exist.',
      },
      {
        q: 'Can you build bilingual English and French software?',
        a: 'Yes. We build interfaces with English and French content designed together, so both languages feel native — important for Quebec and national audiences.',
      },
      {
        q: 'Can you handle GST, HST and PST in invoicing?',
        a: 'We can build invoicing workflows that handle federal GST and provincial HST or PST combinations with clean reporting. Tax rules change, so they should be validated against current Canada Revenue Agency requirements before deployment.',
      },
      {
        q: 'Which payment methods can you integrate?',
        a: 'We can integrate supported payment flows — Interac transfers, cards and online payments through providers such as Stripe — depending on your provider choice and business model.',
      },
      {
        q: 'How do you approach Canadian privacy requirements?',
        a: 'We build role-based access, authentication, audit trails and privacy controls into the platform. PIPEDA and provincial rules vary, so your specific obligations should be confirmed with your advisors.',
      },
      {
        q: 'How much does software development cost?',
        a: 'Cost depends on functionality, integrations, design, security and infrastructure. We provide a project-specific estimate after understanding your requirements — there is no fixed price list.',
      },
      {
        q: 'Will I own the software you build?',
        a: 'Source-code delivery, intellectual property ownership, documentation and handover are defined in the project agreement, with clear ownership terms for every engagement.',
      },
    ],
    metaDescription:
      'SoSapient builds custom software, web and mobile apps, ERP, CRM and AI solutions for startups and businesses across Canada — bilingual English and French delivery.',
    extraKeywords: ['Software Company in Canada', 'Web Development Toronto', 'Bilingual App Development'],
  },

  /* ---------------------------- Netherlands -------------------------- */
  {
    slug: 'netherlands',
    name: 'Netherlands',
    fullName: 'Netherlands',
    region: 'Europe',
    eyebrow: 'Netherlands · Serving businesses across the Randstad and beyond',
    headline: 'Efficient Software for a Logistically Advanced Economy.',
    intro: [
      'The Netherlands runs on efficiency — ports, supply chains, horticulture and a dense digital economy where processes are expected to be documented, integrated and measured. Software here has to fit into an ecosystem, not sit beside it.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, building custom digital solutions for Dutch startups, SMEs and enterprises — delivered remotely with structured, documented collaboration.',
      'From GDPR-conscious platforms and iDEAL payment flows to logistics systems, ERP software and AI-powered automation, we build technology that plugs into how your organisation already operates.',
    ],
    trust: [
      'Delivered remotely from our Ujjain head office',
      'English-language projects with Dutch support',
      'Custom software, AI and digital solutions',
      'End-to-end development and technical support',
    ],
    coverage: [
      { city: 'Amsterdam', sub: 'Fintech, SaaS, media & e-commerce' },
      { city: 'Rotterdam', sub: 'Port logistics, shipping & industrial' },
      { city: 'The Hague', sub: 'Government, legal & professional services' },
      { city: 'Utrecht', sub: 'Education, healthcare & technology firms' },
      { city: 'Eindhoven', sub: 'Engineering, manufacturing & high-tech' },
    ],
    chips: ['iDEAL & SEPA flows', 'GDPR-conscious builds', 'Dutch & English', 'System integrations'],
    localTitle: 'Software Designed Around the Way the Netherlands Does Business.',
    localIntro:
      'Dutch organisations expect integration, transparency and privacy by design. We plan for those expectations before development so the platform connects cleanly with the rest of your landscape.',
    localPoints: [
      {
        title: 'BTW (VAT) & Records',
        blurb:
          'Build invoicing and record-keeping that handles Dutch BTW (21%) with the documentation your accountant needs — validated against current Belastingdienst requirements before go-live.',
      },
      {
        title: 'Payment Integrations',
        blurb:
          'Integrate iDEAL — the payment method Dutch shoppers expect — plus cards, Bancontact and SEPA Direct Debit through your chosen provider and business model.',
      },
      {
        title: 'Accounting & Business Software',
        blurb:
          'Connect applications with Xero, QuickBooks and Dutch packages such as Exact so operational data reaches your accounts without manual re-entry.',
      },
      {
        title: 'Customer Communication',
        blurb:
          'Automate confirmations, reminders and service updates across email and messaging channels, with consent handling built into the flow.',
      },
      {
        title: 'Dutch & English Interfaces',
        blurb:
          'Interfaces written for Dutch and English audiences, structured so both read naturally rather than as a translation of one another.',
      },
      {
        title: 'Mobile-First Applications',
        blurb:
          'Fast, responsive applications that hold up on the phones, tablets and desktops your customers and teams use daily.',
      },
      {
        title: 'Security & Data Protection',
        blurb:
          'Role-based access, authentication, encryption in transit and audit trails designed around GDPR as implemented in Dutch law and your organisation’s obligations.',
      },
    ],
    marketsTitle: 'Technology Solutions for Businesses Across the Netherlands.',
    marketsIntro:
      'From Amsterdam scale-ups to Rotterdam port businesses and Eindhoven manufacturers, we work with Dutch organisations across the Randstad and the provinces — adapting our approach to their sector and systems landscape.',
    markets: [
      { name: 'Amsterdam', blurb: 'Fintech, SaaS, media and e-commerce businesses shipping products to European customers.' },
      { name: 'Rotterdam', blurb: 'Port logistics, shipping and industrial operations where reliability is non-negotiable.' },
      { name: 'The Hague', blurb: 'Government-adjacent, legal and professional services with strict documentation needs.' },
      { name: 'Utrecht', blurb: 'Education, healthcare and technology firms coordinating complex stakeholder groups.' },
      { name: 'Eindhoven', blurb: 'Engineering, manufacturing and high-tech companies building connected products.' },
    ],
    extraMarkets: ['Groningen', 'Tilburg', 'Breda', 'Haarlem', 'Nijmegen'],
    industries: [
      { title: 'Logistics & Supply Chain', blurb: 'Port operations, shipment visibility, warehouse and fleet workflows.', icon: 'logistics', to: '/industries/logistics-supply-chain' },
      { title: 'Retail & E-commerce', blurb: 'Webshops, order management, inventory and returns handling.', icon: 'retail', to: '/industries/ecommerce-retail' },
      { title: 'Manufacturing & Engineering', blurb: 'Production tracking, quality control and connected shop-floor data.', icon: 'manufacturing', to: '/industries/manufacturing-logistics' },
      { title: 'Finance & Fintech', blurb: 'Onboarding, dashboards, payment flows and reporting platforms.', icon: 'fintech' },
      { title: 'Professional Services', blurb: 'Client portals, matter tracking, billing and scheduling systems.', icon: 'professional', to: '/industries/professional-services-legaltech' },
      { title: 'Healthcare', blurb: 'Appointment platforms, care coordination and connected services.', icon: 'healthcare', to: '/industries/healthcare-telehealth' },
      { title: 'Agriculture & Food', blurb: 'Traceability, yield and inventory data across the supply chain.', icon: 'agriculture' },
      { title: 'Startups & SaaS', blurb: 'MVPs, subscription platforms and scalable product architecture.', icon: 'saas', to: '/industries/custom-enterprise-web-apps' },
    ],
    collaborationTitle: 'Close Hours, Documented Delivery.',
    collaborationIntro:
      'The Netherlands is only 3.5 hours ahead of our head office, so most of your working day overlaps with ours — and every decision is written down so your team can review it on its own schedule.',
    steps: [
      { title: 'Requirement discussions', blurb: 'Calls inside your working day covering business goals, users, integrations and constraints.' },
      { title: 'Collaborative planning', blurb: 'A written scope with features, milestones and estimated timelines before development begins.' },
      { title: 'Regular progress updates', blurb: 'Scheduled demos and written status updates, so progress is visible without chasing it.' },
      { title: 'Testing and demonstrations', blurb: 'Working software to review at each milestone, with structured feedback before final delivery.' },
      { title: 'Deployment and handover', blurb: 'Deliverables, documentation, access and source-code handover as defined in your project agreement.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — a 3.5-hour time difference, so most of your working day overlaps with ours.',
    faqs: [
      {
        q: 'Does SoSapient work with businesses in the Netherlands?',
        a: 'Yes. We work with startups, SMEs and enterprises across the Netherlands — Amsterdam, Rotterdam, The Hague, Utrecht, Eindhoven and beyond — from our head office in Ujjain, Madhya Pradesh, India. Projects run remotely with scheduled calls, written updates and shared documentation.',
      },
      {
        q: 'Do you have an office in the Netherlands?',
        a: 'No. SoSapient has one office: the head office in Ujjain, Madhya Pradesh, India. The Netherlands is a service area — we deliver projects there remotely and never claim a local presence that does not exist.',
      },
      {
        q: 'Can you integrate iDEAL payments?',
        a: 'We can integrate iDEAL alongside cards, Bancontact and SEPA flows through your chosen payment provider, structured around your checkout or billing model.',
      },
      {
        q: 'How do you approach GDPR?',
        a: 'We design in role-based access, authentication, data minimisation, audit trails and consent handling from the start. Your organisation’s specific obligations should be confirmed with your privacy advisor.',
      },
      {
        q: 'Can you integrate with our existing systems?',
        a: 'Yes. We build REST APIs and connections to third-party services, accounting platforms and internal tools so new software fits your existing landscape instead of replacing everything at once.',
      },
      {
        q: 'Can you work in Dutch and English?',
        a: 'Yes. Projects are typically run in English, with Dutch-language interfaces for your users where required — both written to feel native rather than translated.',
      },
      {
        q: 'How much does software development cost?',
        a: 'Cost depends on functionality, integrations, design, security and infrastructure. We provide a project-specific estimate after understanding your requirements — there is no fixed price list.',
      },
      {
        q: 'Will I own the software you build?',
        a: 'Source-code delivery, intellectual property ownership, documentation and handover are defined in the project agreement, with clear ownership terms for every engagement.',
      },
    ],
    metaDescription:
      'SoSapient builds custom software, web and mobile apps, ERP, CRM and AI solutions for startups and businesses across the Netherlands — iDEAL and GDPR-conscious builds.',
    extraKeywords: ['Software Company in Netherlands', 'Web Development Amsterdam', 'Software Ontwikkeling Nederland'],
  },

  /* ----------------------------- Singapore --------------------------- */
  {
    slug: 'singapore',
    name: 'Singapore',
    fullName: 'Singapore',
    region: 'Southeast Asia',
    eyebrow: 'Singapore · Serving businesses island-wide',
    headline: 'Precision Software for Asia’s Business Hub.',
    intro: [
      'Singapore businesses compete on efficiency and trust — a small market with outsized regional ambitions, where the right platform has to serve local customers today and the rest of Asia tomorrow.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, building custom digital solutions for Singapore startups, SMEs and enterprises — delivered remotely with structured, documented collaboration.',
      'From PDPA-conscious platforms and PayNow payment flows to SaaS products, ERP systems and AI-powered automation, we build technology that scales with your expansion plans.',
    ],
    trust: [
      'Delivered remotely from our Ujjain head office',
      'English-language projects with regional reach',
      'Custom software, AI and digital solutions',
      'End-to-end development and technical support',
    ],
    coverage: [
      { city: 'Central Business District', sub: 'Finance, fintech & professional services' },
      { city: 'Jurong', sub: 'Manufacturing, logistics & industrial' },
      { city: 'Tampines', sub: 'Retail, services & regional operations' },
      { city: 'Changi Business Park', sub: 'Technology firms & shared services' },
    ],
    chips: ['PayNow & card flows', 'PDPA-conscious builds', 'English-first products', 'SaaS architecture'],
    localTitle: 'Software Designed Around the Way Singapore Does Business.',
    localIntro:
      'Singapore combines global standards with regional expectations — bilingual audiences, mobile-first habits and strict data expectations. We plan for them before development so the platform is ready on day one.',
    localPoints: [
      {
        title: 'GST & Invoicing',
        blurb:
          'Build invoicing that handles Singapore GST (9%) with the records your accountant and auditors need — validated against current IRAS requirements before go-live.',
      },
      {
        title: 'Payment Integrations',
        blurb:
          'Integrate PayNow, cards and digital wallet flows through your chosen provider, structured around your checkout, billing or QR-based payment model.',
      },
      {
        title: 'Accounting & Business Software',
        blurb:
          'Connect applications with Xero, QuickBooks and the reporting workflows your finance team already uses, removing duplicate entry between systems.',
      },
      {
        title: 'Customer Communication',
        blurb:
          'Automate confirmations, reminders and service updates across the channels Singapore customers expect — email, messaging and WhatsApp.',
      },
      {
        title: 'English-First, Multilingual-Ready',
        blurb:
          'Interfaces built for English first, structured so Chinese, Malay or Tamil variants can be added as your audience grows across the region.',
      },
      {
        title: 'Mobile-First Applications',
        blurb:
          'Responsive, fast applications designed for the phones and desktops your customers and teams use — where mobile is often the primary screen.',
      },
      {
        title: 'Security & Data Protection',
        blurb:
          'Role-based access, authentication, audit trails and privacy controls aligned with Singapore’s PDPA and your organisation’s obligations.',
      },
    ],
    marketsTitle: 'Technology Solutions for Businesses Across Singapore.',
    marketsIntro:
      'From CBD finance firms to Jurong manufacturers and Jurong-free-zone style operations, we work with organisations across the island — and with Singapore businesses expanding into the wider region.',
    markets: [
      { name: 'Central Business District', blurb: 'Financial services, fintech and professional services firms with formal delivery standards.' },
      { name: 'Jurong', blurb: 'Manufacturing, logistics and industrial businesses modernising operations and reporting.' },
      { name: 'Tampines', blurb: 'Retail, services and regional operations teams coordinating distributed workforces.' },
      { name: 'Changi Business Park', blurb: 'Technology firms and shared-service centres building internal platforms and automation.' },
    ],
    extraMarkets: ['One-North', 'Tuas', 'Punggol', 'Regional clients across Southeast Asia'],
    industries: [
      { title: 'Finance & Fintech', blurb: 'Onboarding, dashboards, payment flows and regulated workflow tooling.', icon: 'fintech' },
      { title: 'Trade & Logistics', blurb: 'Shipment visibility, freight workflows and supply-chain documentation.', icon: 'logistics', to: '/industries/logistics-supply-chain' },
      { title: 'Healthcare', blurb: 'Appointment platforms, clinic management and connected care.', icon: 'healthcare', to: '/industries/healthcare-telehealth' },
      { title: 'SaaS & Startups', blurb: 'MVPs, subscription platforms and scalable multi-tenant products.', icon: 'saas', to: '/industries/custom-enterprise-web-apps' },
      { title: 'Retail & E-commerce', blurb: 'Online stores, order management and customer engagement.', icon: 'retail', to: '/industries/ecommerce-retail' },
      { title: 'Professional Services', blurb: 'Client portals, billing, scheduling and practice management.', icon: 'professional', to: '/industries/professional-services-legaltech' },
      { title: 'Security & Compliance', blurb: 'Access control, auditability and secure-by-design architecture.', icon: 'security', to: '/industries/cybersecurity' },
      { title: 'Education', blurb: 'Learning platforms, student portals and institute management.', icon: 'education', to: '/industries/education-edtech' },
    ],
    collaborationTitle: 'Aligned Hours, Regional Ambitions.',
    collaborationIntro:
      'Singapore is only 2.5 hours ahead of our head office, so most of your working day overlaps with ours — and we build for the region you sell into, not just the city you sit in.',
    steps: [
      { title: 'Requirement discussions', blurb: 'Calls inside your working day covering business goals, users, regional requirements and constraints.' },
      { title: 'Collaborative planning', blurb: 'A written scope with features, milestones and estimated timelines before development begins.' },
      { title: 'Regular progress updates', blurb: 'Scheduled demos and written status updates, so stakeholders always know where the project stands.' },
      { title: 'Testing and demonstrations', blurb: 'Working software to review at each milestone, with structured feedback before final delivery.' },
      { title: 'Deployment and handover', blurb: 'Deliverables, documentation, access and source-code handover as defined in your project agreement.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — a 2.5-hour time difference, so most of your working day overlaps with ours.',
    faqs: [
      {
        q: 'Does SoSapient work with businesses in Singapore?',
        a: 'Yes. We work with startups, SMEs and enterprises across Singapore — the CBD, Jurong, Tampines, Changi Business Park and beyond — from our head office in Ujjain, Madhya Pradesh, India. Projects run remotely with scheduled calls, written updates and shared documentation.',
      },
      {
        q: 'Do you have an office in Singapore?',
        a: 'No. SoSapient has one office: the head office in Ujjain, Madhya Pradesh, India. Singapore is a service area — we deliver projects there remotely and never claim a local presence that does not exist.',
      },
      {
        q: 'Can you integrate PayNow payments?',
        a: 'We can integrate PayNow, cards and digital wallet flows through your chosen payment provider, structured around your checkout or billing model and your business requirements.',
      },
      {
        q: 'How do you approach PDPA?',
        a: 'We build role-based access, authentication, audit trails, data minimisation and consent handling into the platform. Your organisation’s specific obligations should be confirmed with your data protection advisor.',
      },
      {
        q: 'Can you build SaaS products for regional expansion?',
        a: 'Yes. We build subscription platforms with multi-tenant architecture, billing integrations and the scalability to serve customers beyond Singapore as you expand.',
      },
      {
        q: 'How much does software development cost?',
        a: 'Cost depends on functionality, integrations, design, security and infrastructure. We provide a project-specific estimate after understanding your requirements — there is no fixed price list.',
      },
      {
        q: 'How long does a project take?',
        a: 'Timelines depend on complexity and scope. A smaller application may take a few weeks, while a comprehensive ERP or SaaS platform may take several months. You receive a written scope with a timeline before development starts.',
      },
      {
        q: 'Will I own the software you build?',
        a: 'Source-code delivery, intellectual property ownership, documentation and handover are defined in the project agreement, with clear ownership terms for every engagement.',
      },
    ],
    metaDescription:
      'SoSapient builds custom software, web and mobile apps, ERP, CRM and AI solutions for startups and enterprises across Singapore — PayNow and PDPA-conscious builds.',
    extraKeywords: ['Software Company in Singapore', 'Web Development Singapore', 'AI Development Singapore'],
  },

  /* ----------------------------- Hong Kong --------------------------- */
  {
    slug: 'hong-kong',
    name: 'Hong Kong',
    fullName: 'Hong Kong',
    region: 'East Asia',
    eyebrow: 'Hong Kong · Serving businesses across the territory',
    headline: 'Fast, Trade-Ready Software for Hong Kong Business.',
    intro: [
      'Hong Kong moves quickly — a trading and financial hub where deals happen in days and customers expect everything to work on a phone. Software here has to be lean, fast and bilingual from the first release.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, building custom digital solutions for Hong Kong startups, SMEs and enterprises — delivered remotely with structured, documented collaboration.',
      'From FPS payment flows and English–Chinese interfaces to trading platforms, ERP systems and AI-powered automation, we build technology that keeps pace with how business is done here.',
    ],
    trust: [
      'Delivered remotely from our Ujjain head office',
      'English and Chinese interface capability',
      'Custom software, AI and digital solutions',
      'End-to-end development and technical support',
    ],
    coverage: [
      { city: 'Central & Admiralty', sub: 'Finance, banking & professional services' },
      { city: 'Kowloon East', sub: 'Technology, media & back-office operations' },
      { city: 'Hong Kong Island East', sub: 'Retail, services & growing SMEs' },
      { city: 'New Territories', sub: 'Logistics, manufacturing & education' },
    ],
    chips: ['FPS & card flows', 'English & Chinese', 'Trade & logistics systems', 'Mobile-first builds'],
    localTitle: 'Software Designed Around the Way Hong Kong Does Business.',
    localIntro:
      'Hong Kong’s tax system is simple, but its customers are demanding — bilingual, mobile-first and impatient with slow tools. We plan for those realities before development so the platform is competitive on day one.',
    localPoints: [
      {
        title: 'Profits Tax Records',
        blurb:
          'Hong Kong has no GST or VAT, so we build invoicing and record-keeping around profits tax documentation and the reports your accountant needs — validated against current Inland Revenue Department requirements before go-live.',
      },
      {
        title: 'Payment Integrations',
        blurb:
          'Integrate the Faster Payment System (FPS), cards, Octopus and digital wallet flows through your chosen provider, structured around your checkout or billing model.',
      },
      {
        title: 'Accounting & Business Software',
        blurb:
          'Connect applications with Xero, QuickBooks and the reporting workflows your finance team already uses, removing duplicate entry between systems.',
      },
      {
        title: 'Customer Communication',
        blurb:
          'Automate confirmations, reminders and service updates across email and messaging channels — the way Hong Kong customers expect to be kept informed.',
      },
      {
        title: 'English & Chinese Interfaces',
        blurb:
          'Bilingual interfaces in English and Traditional Chinese, designed together so both read naturally on first release rather than being added later.',
      },
      {
        title: 'Mobile-First Applications',
        blurb:
          'Responsive, fast applications tuned for the phones your customers carry — often the only device they will ever use to reach you.',
      },
      {
        title: 'Security & Data Management',
        blurb:
          'Role-based access, authentication, audit trails and privacy controls aligned with Hong Kong’s Personal Data (Privacy) Ordinance and your obligations.',
      },
    ],
    marketsTitle: 'Technology Solutions for Businesses Across Hong Kong.',
    marketsIntro:
      'From Central finance firms to Kowloon technology teams and New Territories logistics operations, we work with organisations across the territory — and with Hong Kong businesses trading into mainland China and beyond.',
    markets: [
      { name: 'Central & Admiralty', blurb: 'Banking, finance and professional services firms with strict delivery and documentation standards.' },
      { name: 'Kowloon East', blurb: 'Technology, media and operations teams building internal platforms and automation.' },
      { name: 'Hong Kong Island East', blurb: 'Retail and service businesses modernising customer-facing experiences.' },
      { name: 'New Territories', blurb: 'Logistics, manufacturing and education organisations coordinating distributed teams.' },
    ],
    extraMarkets: ['Kwun Tong', 'Tsuen Wan', 'Shatin', 'Trade links with the Greater Bay Area'],
    industries: [
      { title: 'Trade & Logistics', blurb: 'Freight workflows, shipment visibility and trade documentation.', icon: 'logistics', to: '/industries/logistics-supply-chain' },
      { title: 'Finance & Fintech', blurb: 'Onboarding, dashboards, payment flows and reporting platforms.', icon: 'fintech' },
      { title: 'Retail & E-commerce', blurb: 'Online stores, order management and bilingual customer engagement.', icon: 'retail', to: '/industries/ecommerce-retail' },
      { title: 'Professional Services', blurb: 'Client portals, matter tracking, billing and scheduling systems.', icon: 'professional', to: '/industries/professional-services-legaltech' },
      { title: 'Real Estate & Property', blurb: 'Listings, lead pipelines, viewings and property management.', icon: 'realestate', to: '/industries/proptech-real-estate' },
      { title: 'Tourism & Hospitality', blurb: 'Booking systems, guest communication and venue platforms.', icon: 'tourism', to: '/industries/travel-hospitality-tourism' },
      { title: 'Startups & SMEs', blurb: 'MVPs, business portals and automation for lean teams.', icon: 'startups', to: '/industries/business-process-automation' },
      { title: 'Security & Compliance', blurb: 'Access control, auditability and secure-by-design architecture.', icon: 'security', to: '/industries/cybersecurity' },
    ],
    collaborationTitle: 'Aligned Hours, Documented Delivery.',
    collaborationIntro:
      'Hong Kong shares a time zone with our delivery teams in practice — only 2.5 hours ahead of our head office — so conversations happen live and every decision is written down for async review.',
    steps: [
      { title: 'Requirement discussions', blurb: 'Calls inside your working day covering business goals, users, integrations and constraints.' },
      { title: 'Collaborative planning', blurb: 'A written scope with features, milestones and estimated timelines before development begins.' },
      { title: 'Regular progress updates', blurb: 'Scheduled demos and written status updates, so stakeholders always know where the project stands.' },
      { title: 'Testing and demonstrations', blurb: 'Working software to review at each milestone, with structured feedback before final delivery.' },
      { title: 'Deployment and handover', blurb: 'Deliverables, documentation, access and source-code handover as defined in your project agreement.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — a 2.5-hour time difference, so most of your working day overlaps with ours.',
    faqs: [
      {
        q: 'Does SoSapient work with businesses in Hong Kong?',
        a: 'Yes. We work with startups, SMEs and enterprises across Hong Kong — Central, Kowloon East, Hong Kong Island and the New Territories — from our head office in Ujjain, Madhya Pradesh, India. Projects run remotely with scheduled calls, written updates and shared documentation.',
      },
      {
        q: 'Do you have an office in Hong Kong?',
        a: 'No. SoSapient has one office: the head office in Ujjain, Madhya Pradesh, India. Hong Kong is a service area — we deliver projects there remotely and never claim a local presence that does not exist.',
      },
      {
        q: 'Can you integrate FPS and card payments?',
        a: 'We can integrate the Faster Payment System, cards, Octopus and digital wallet flows through your chosen payment provider, structured around your checkout or billing model.',
      },
      {
        q: 'Can you build English and Chinese interfaces?',
        a: 'Yes. We build bilingual interfaces in English and Traditional Chinese designed together, so neither reads like a translation of the other.',
      },
      {
        q: 'Can you build systems for trading businesses?',
        a: 'Yes. We build trade and logistics platforms — shipment visibility, order workflows, documentation and reporting — designed around how your operation actually runs.',
      },
      {
        q: 'How much does software development cost?',
        a: 'Cost depends on functionality, integrations, design, security and infrastructure. We provide a project-specific estimate after understanding your requirements — there is no fixed price list.',
      },
      {
        q: 'How long does a project take?',
        a: 'Timelines depend on complexity and scope. A smaller application may take a few weeks, while a comprehensive platform may take several months. You receive a written scope with a timeline before development starts.',
      },
      {
        q: 'Will I own the software you build?',
        a: 'Source-code delivery, intellectual property ownership, documentation and handover are defined in the project agreement, with clear ownership terms for every engagement.',
      },
    ],
    metaDescription:
      'SoSapient builds custom software, web and mobile apps, ERP, CRM and AI solutions for startups and businesses across Hong Kong — FPS payments and bilingual builds.',
    extraKeywords: ['Software Company in Hong Kong', 'Web Development Hong Kong', 'Bilingual App Development'],
  },

  /* ---------------------------- Philippines -------------------------- */
  {
    slug: 'philippines',
    name: 'Philippines',
    fullName: 'Philippines',
    region: 'Southeast Asia',
    eyebrow: 'Philippines · Serving businesses nationwide',
    headline: 'Software That Keeps Filipino Businesses Moving.',
    intro: [
      'The Philippines runs on people — a large, English-speaking workforce, a booming services economy and businesses that depend on mobile-first customers paying through wallets rather than cards.',
      'SoSapient is a software development and technology company headquartered in Ujjain, Madhya Pradesh, building custom digital solutions for Filipino startups, SMEs and enterprises — delivered remotely with structured, documented collaboration.',
      'From GCash-ready payment flows and English-first interfaces to BPO tooling, ERP systems and AI-powered automation, we build technology shaped around how your organisation actually operates.',
    ],
    trust: [
      'Delivered remotely from our Ujjain head office',
      'English-language projects with localisation',
      'Custom software, AI and digital solutions',
      'End-to-end development and technical support',
    ],
    coverage: [
      { city: 'Metro Manila', sub: 'Finance, BPO, retail & startups' },
      { city: 'Cebu', sub: 'Services, healthcare & business process' },
      { city: 'Davao', sub: 'Retail, logistics & regional services' },
      { city: 'Clark & Pampanga', sub: 'Manufacturing, logistics & shared services' },
    ],
    chips: ['GCash & Maya flows', 'VAT-ready invoicing', 'English-first products', 'WhatsApp & SMS'],
    localTitle: 'Software Designed Around the Way the Philippines Does Business.',
    localIntro:
      'Wallet-first payments, high mobile usage and a large distributed workforce shape what software has to do here. We plan for those realities before development so the platform fits your operation from day one.',
    localPoints: [
      {
        title: 'VAT & BIR-Ready Records',
        blurb:
          'Build invoicing that handles Philippines VAT (12%) with the records your accountant needs — validated against current Bureau of Internal Revenue requirements before go-live.',
      },
      {
        title: 'Payment Integrations',
        blurb:
          'Integrate GCash, Maya, bank transfers and cards through your chosen provider, structured around your checkout, billing or cash-on-delivery workflow.',
      },
      {
        title: 'Accounting & Business Software',
        blurb:
          'Connect applications with Xero, QuickBooks and the reporting workflows your finance team already uses, removing duplicate entry between systems.',
      },
      {
        title: 'Customer Communication',
        blurb:
          'Automate confirmations, reminders and service updates across SMS, email, WhatsApp and messaging — the channels Filipino customers actually check.',
      },
      {
        title: 'English-First Interfaces',
        blurb:
          'Interfaces written for Filipino English and clear on low-bandwidth connections, structured so Filipino language variants can be added when your audience needs them.',
      },
      {
        title: 'Mobile-First Applications',
        blurb:
          'Lightweight, responsive applications tuned for smartphones — often the only device your customers or field teams will use to reach you.',
      },
      {
        title: 'Security & Data Privacy',
        blurb:
          'Role-based access, authentication, audit trails and privacy controls aligned with the Data Privacy Act and your organisation’s obligations.',
      },
    ],
    marketsTitle: 'Technology Solutions for Businesses Across the Philippines.',
    marketsIntro:
      'From Metro Manila enterprises to Cebu service firms and Davao regional operators, we work with organisations across the archipelago — adapting our approach to their industry, workforce and customers.',
    markets: [
      { name: 'Metro Manila', blurb: 'Financial services, BPO, retail and startups operating at national scale.' },
      { name: 'Cebu', blurb: 'Services, healthcare and business-process firms coordinating distributed teams.' },
      { name: 'Davao', blurb: 'Retail, logistics and regional service businesses moving off manual processes.' },
      { name: 'Clark & Pampanga', blurb: 'Manufacturing, logistics and shared-service operations building internal platforms.' },
    ],
    extraMarkets: ['Iloilo', 'Baguio', 'Cagayan de Oro', 'Bacolod'],
    industries: [
      { title: 'Business Process & Services', blurb: 'Workforce tooling, ticketing, QA systems and client-facing portals.', icon: 'bpo', to: '/industries/professional-services-legaltech' },
      { title: 'Retail & E-commerce', blurb: 'Online stores, order management, inventory and wallet payments.', icon: 'retail', to: '/industries/ecommerce-retail' },
      { title: 'Healthcare', blurb: 'Appointment platforms, clinic management and connected care.', icon: 'healthcare', to: '/industries/healthcare-telehealth' },
      { title: 'Real Estate & Property', blurb: 'Listings, lead pipelines, viewings and property management.', icon: 'realestate', to: '/industries/proptech-real-estate' },
      { title: 'Education', blurb: 'Learning platforms, student portals and institute management.', icon: 'education', to: '/industries/education-edtech' },
      { title: 'Logistics & Transportation', blurb: 'Fleet visibility, shipment tracking and delivery workflows.', icon: 'logistics', to: '/industries/logistics-supply-chain' },
      { title: 'Finance & Fintech', blurb: 'Onboarding, dashboards, wallet flows and reporting platforms.', icon: 'fintech' },
      { title: 'Startups & SMEs', blurb: 'MVPs, business portals and automation for lean teams.', icon: 'startups', to: '/industries/business-process-automation' },
    ],
    collaborationTitle: 'Aligned Hours, Documented Delivery.',
    collaborationIntro:
      'The Philippines is only 2.5 hours ahead of our head office, so most of your working day overlaps with ours — and every decision is written down so your team can review it on its own schedule.',
    steps: [
      { title: 'Requirement discussions', blurb: 'Calls inside your working day covering business goals, users, constraints and success criteria.' },
      { title: 'Collaborative planning', blurb: 'A written scope with features, milestones and estimated timelines before development begins.' },
      { title: 'Regular progress updates', blurb: 'Scheduled demos and written status updates, so stakeholders always know where the project stands.' },
      { title: 'Testing and demonstrations', blurb: 'Working software to review at each milestone, with structured feedback before final delivery.' },
      { title: 'Deployment and handover', blurb: 'Deliverables, documentation, access and source-code handover as defined in your project agreement.' },
    ],
    hqNote:
      'Head office in Ujjain, Madhya Pradesh, India — a 2.5-hour time difference, so most of your working day overlaps with ours.',
    faqs: [
      {
        q: 'Does SoSapient work with businesses in the Philippines?',
        a: 'Yes. We work with startups, SMEs and enterprises across the Philippines — Metro Manila, Cebu, Davao, Clark and beyond — from our head office in Ujjain, Madhya Pradesh, India. Projects run remotely with scheduled calls, written updates and shared documentation.',
      },
      {
        q: 'Do you have an office in the Philippines?',
        a: 'No. SoSapient has one office: the head office in Ujjain, Madhya Pradesh, India. The Philippines is a service area — we deliver projects there remotely and never claim a local presence that does not exist.',
      },
      {
        q: 'Can you integrate GCash and Maya payments?',
        a: 'We can integrate GCash, Maya, bank transfers and card flows through your chosen payment provider, structured around your checkout, billing or cash-on-delivery workflow.',
      },
      {
        q: 'Can you build systems for BPO or service businesses?',
        a: 'Yes. We build workforce tooling, ticketing, quality-monitoring and client-facing portals designed around how your operation actually runs, rather than forcing your process into a predefined package.',
      },
      {
        q: 'Will the application work on slow connections?',
        a: 'We build lightweight, mobile-first applications and optimise assets for real-world bandwidth, so the platform stays usable on the connections your customers and field teams actually have.',
      },
      {
        q: 'How much does software development cost?',
        a: 'Cost depends on functionality, integrations, design, security and infrastructure. We provide a project-specific estimate after understanding your requirements — there is no fixed price list.',
      },
      {
        q: 'How long does a project take?',
        a: 'Timelines depend on complexity and scope. A smaller application may take a few weeks, while a comprehensive ERP or SaaS platform may take several months. You receive a written scope with a timeline before development starts.',
      },
      {
        q: 'Will I own the software you build?',
        a: 'Source-code delivery, intellectual property ownership, documentation and handover are defined in the project agreement, with clear ownership terms for every engagement.',
      },
    ],
    metaDescription:
      'SoSapient builds custom software, web and mobile apps, ERP, CRM and AI solutions for startups and businesses across the Philippines — GCash-ready, English-first builds.',
    extraKeywords: ['Software Company in Philippines', 'Web Development Manila', 'Offshore Development Philippines'],
  },
];

export const countryBySlug = (slug: string): CountryLandingData | undefined =>
  COUNTRY_PAGES.find((c) => c.slug === slug);

/** Explicit route slugs — consumed by src/App.tsx (no catch-all). */
export const COUNTRY_LANDING_SLUGS: string[] = COUNTRY_PAGES.map((c) => c.slug);

/** Full names for Organization.areaServed (src/components/seo/SEOSchema.tsx). */
export const COUNTRY_AREA_SERVED: string[] = COUNTRY_PAGES.map((c) => c.fullName);

/* --------------------------- SEO helpers --------------------------- */

export const countryMetaTitle = (c: CountryLandingData): string =>
  `Software Development Company in ${c.name} | SoSapient`;

export const countryMetaDescription = (c: CountryLandingData): string => c.metaDescription;

export const countryKeywords = (c: CountryLandingData): string =>
  [
    `Software Development Company in ${c.name}`,
    `IT Company in ${c.name}`,
    `Custom Software Development ${c.name}`,
    `Web Development Company ${c.name}`,
    `Mobile App Development ${c.name}`,
    `AI Development Company ${c.name}`,
    `ERP Software Development ${c.name}`,
    ...c.extraKeywords,
  ].join(', ');

/** Hero paragraph set: country intro + the shared remote-delivery sentence. */
export const countryIntro = (c: CountryLandingData): string[] => c.intro;
