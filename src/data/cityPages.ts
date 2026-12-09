/**
 * Data for the template city landing pages (src/pages/CityLanding.tsx),
 * served at /software-company-in-<slug>.
 *
 * FACTS — never contradict these (see also src/data/locations.ts):
 *   - SoSapient is HEADQUARTERED IN Ujjain (the only office). Every city
 *     in this file is a SERVICE AREA: businesses are served remotely from
 *     Ujjain, but there is no office in any of these cities.
 *   - No invented numbers, awards, ratings, clients, reviews or statistics.
 *   - `economy` lines describe well-known, general local economic facts
 *     only — never specific companies, people or unverifiable claims.
 *
 * Keep slugs in sync with:
 *   - CITY_LANDING_SLUGS usage in src/App.tsx (explicit routes)
 *   - STATIC_ROUTES in scripts/lib/routes.mjs (sitemap + prerender)
 */

export type IndustryKey =
  | 'manufacturing'
  | 'retail'
  | 'education'
  | 'healthcare'
  | 'realestate'
  | 'startups'
  | 'finance'
  | 'tourism'
  | 'logistics'
  | 'agriculture';

export interface CityLandingData {
  /** URL segment: /software-company-in-<slug> */
  slug: string;
  /** City name as displayed, e.g. "Delhi NCR" */
  name: string;
  /** State / region shown in the hero eyebrow, e.g. "Maharashtra" */
  region: string;
  /** Unique H1 for the page. */
  headline: string;
  /** One short, factual paragraph about the local economy. */
  economy: string;
  /** 5–7 industry cards drawn from the shared pool. */
  industries: IndustryKey[];
}

/** Cities served remotely from the Ujjain HQ — in footer display order. */
export const CITY_PAGES: CityLandingData[] = [
  {
    slug: 'bhopal',
    name: 'Bhopal',
    region: 'Madhya Pradesh',
    headline: 'Smart Technology for Bhopal’s Growing Businesses.',
    economy:
      'Bhopal blends state-government administration, education and healthcare with a growing base of manufacturers and service businesses around the capital region.',
    industries: ['education', 'healthcare', 'retail', 'manufacturing', 'realestate', 'finance'],
  },
  {
    slug: 'mumbai',
    name: 'Mumbai',
    region: 'Maharashtra',
    headline: 'Technology That Keeps Mumbai’s Businesses Ahead.',
    economy:
      'Mumbai is India’s financial capital — home to banking, insurance, film, retail and a dense ecosystem of startups and enterprises operating at national scale.',
    industries: ['finance', 'startups', 'retail', 'realestate', 'logistics', 'healthcare'],
  },
  {
    slug: 'pune',
    name: 'Pune',
    region: 'Maharashtra',
    headline: 'Digital Solutions Built for Pune’s Businesses.',
    economy:
      'Pune pairs a large IT and automotive industry with prestigious education institutions and a fast-growing startup and manufacturing scene.',
    industries: ['startups', 'education', 'manufacturing', 'healthcare', 'retail', 'realestate'],
  },
  {
    slug: 'bengaluru',
    name: 'Bengaluru',
    region: 'Karnataka',
    headline: 'A Technology Partner for Bengaluru’s Ambitious Businesses.',
    economy:
      'Bengaluru is India’s technology capital, with a deep startup ecosystem, global technology companies and a highly skilled engineering talent pool.',
    industries: ['startups', 'finance', 'healthcare', 'retail', 'realestate', 'logistics'],
  },
  {
    slug: 'delhi-ncr',
    name: 'Delhi NCR',
    region: 'Delhi & NCR',
    headline: 'Technology for Delhi NCR’s Enterprises and Startups.',
    economy:
      'Delhi NCR is one of India’s largest commercial regions — government, retail, real estate, logistics and technology businesses all operating side by side.',
    industries: ['retail', 'finance', 'realestate', 'logistics', 'education', 'startups', 'healthcare'],
  },
  {
    slug: 'hyderabad',
    name: 'Hyderabad',
    region: 'Telangana',
    headline: 'Building Digital Products for Hyderabad’s Businesses.',
    economy:
      'Hyderabad has become a major hub for pharmaceuticals, IT services and global capability centres, alongside a booming startup ecosystem.',
    industries: ['healthcare', 'startups', 'manufacturing', 'finance', 'education', 'logistics'],
  },
  {
    slug: 'ahmedabad',
    name: 'Ahmedabad',
    region: 'Gujarat',
    headline: 'Technology That Moves Ahmedabad’s Businesses Forward.',
    economy:
      'Ahmedabad is Gujarat’s commercial capital, known for textiles and manufacturing, with fast-growing pharmaceutical, retail and service industries.',
    industries: ['manufacturing', 'retail', 'education', 'healthcare', 'realestate', 'finance'],
  },
  {
    slug: 'dubai',
    name: 'Dubai',
    region: 'United Arab Emirates',
    headline: 'Software & AI Solutions for Businesses in Dubai.',
    economy:
      'Dubai is a global trading, logistics, real estate and tourism hub where businesses compete on speed, presentation and customer experience.',
    industries: ['logistics', 'realestate', 'retail', 'tourism', 'finance', 'startups'],
  },
  {
    slug: 'kolkata',
    name: 'Kolkata',
    region: 'West Bengal',
    headline: 'Digital Transformation for Kolkata’s Businesses.',
    economy:
      'Kolkata is Eastern India’s commercial centre, with strengths in manufacturing, textiles, leather, education, healthcare and tourism.',
    industries: ['manufacturing', 'retail', 'education', 'healthcare', 'tourism', 'logistics'],
  },
  {
    slug: 'chennai',
    name: 'Chennai',
    region: 'Tamil Nadu',
    headline: 'Custom Software for Chennai’s Industries.',
    economy:
      'Chennai is one of South India’s biggest industrial and technology centres — automobiles, healthcare, software services and a large manufacturing base.',
    industries: ['manufacturing', 'healthcare', 'education', 'retail', 'logistics', 'finance'],
  },
  {
    slug: 'surat',
    name: 'Surat',
    region: 'Gujarat',
    headline: 'Technology for Surat’s Traders, Makers and Retailers.',
    economy:
      'Surat is one of India’s fastest-growing cities, driven by textiles and diamond processing with a large trading and retail economy.',
    industries: ['manufacturing', 'retail', 'logistics', 'finance', 'realestate', 'healthcare'],
  },
  {
    slug: 'jaipur',
    name: 'Jaipur',
    region: 'Rajasthan',
    headline: 'Technology for Jaipur’s Tourism, Retail and Beyond.',
    economy:
      'Jaipur’s economy is driven by tourism, jewellery, handicrafts and textiles, supported by education, healthcare and a growing services sector.',
    industries: ['tourism', 'retail', 'education', 'healthcare', 'manufacturing', 'realestate'],
  },
  {
    slug: 'lucknow',
    name: 'Lucknow',
    region: 'Uttar Pradesh',
    headline: 'Smart Software for Lucknow’s Growing Businesses.',
    economy:
      'Lucknow is Uttar Pradesh’s capital, with government, education and healthcare alongside growing manufacturing, retail and food-processing industries.',
    industries: ['manufacturing', 'education', 'healthcare', 'retail', 'agriculture', 'realestate'],
  },
  {
    slug: 'coimbatore',
    name: 'Coimbatore',
    region: 'Tamil Nadu',
    headline: 'Technology for Coimbatore’s Manufacturing Strength.',
    economy:
      'Coimbatore is a manufacturing powerhouse — engineering, textiles and pumps — with a strong agricultural hinterland and education sector.',
    industries: ['manufacturing', 'agriculture', 'education', 'healthcare', 'retail', 'logistics'],
  },
  {
    slug: 'nagpur',
    name: 'Nagpur',
    region: 'Maharashtra',
    headline: 'Digital Systems for Nagpur’s Commerce and Industry.',
    economy:
      'Nagpur sits at India’s geographic centre, making it a natural logistics and trading hub, alongside its well-known orange trade and manufacturing base.',
    industries: ['logistics', 'agriculture', 'manufacturing', 'education', 'healthcare', 'retail'],
  },
  {
    slug: 'visakhapatnam',
    name: 'Visakhapatnam',
    region: 'Andhra Pradesh',
    headline: 'Technology for Visakhapatnam’s Port and Industry.',
    economy:
      'Visakhapatnam is a port city with shipbuilding, steel and petrochemical industries, plus growing IT, education and tourism sectors.',
    industries: ['logistics', 'manufacturing', 'healthcare', 'education', 'tourism', 'retail'],
  },
  {
    slug: 'vadodara',
    name: 'Vadodara',
    region: 'Gujarat',
    headline: 'Software Solutions for Vadodara’s Industries.',
    economy:
      'Vadodara is a long-established industrial city known for chemicals, engineering and manufacturing, with strong education and healthcare institutions.',
    industries: ['manufacturing', 'education', 'healthcare', 'retail', 'realestate', 'finance'],
  },
  {
    slug: 'kochi',
    name: 'Kochi',
    region: 'Kerala',
    headline: 'Digital Technology for Kochi’s Trade and Tourism.',
    economy:
      'Kochi is Kerala’s commercial capital — a historic port and tourism centre with spice trade, healthcare and a growing IT presence.',
    industries: ['tourism', 'logistics', 'healthcare', 'education', 'retail', 'agriculture'],
  },
  {
    slug: 'chandigarh',
    name: 'Chandigarh',
    region: 'Chandigarh',
    headline: 'A Technology Partner for Chandigarh’s Businesses.',
    economy:
      'Chandigarh is a planned city and regional hub for IT, education and government, serving customers across Punjab, Haryana and beyond.',
    industries: ['education', 'startups', 'healthcare', 'retail', 'realestate', 'finance'],
  },
  {
    slug: 'ludhiana',
    name: 'Ludhiana',
    region: 'Punjab',
    headline: 'Software for Ludhiana’s Manufacturing and Retail.',
    economy:
      'Ludhiana is Punjab’s largest city and a major manufacturing centre for hosiery, cycles and light engineering, with a busy agricultural economy.',
    industries: ['manufacturing', 'agriculture', 'retail', 'education', 'healthcare', 'logistics'],
  },
  {
    slug: 'nashik',
    name: 'Nashik',
    region: 'Maharashtra',
    headline: 'Digital Solutions for Nashik’s Agriculture and Industry.',
    economy:
      'Nashik combines agriculture and food processing — including its well-known vineyards — with engineering, healthcare and a growing IT presence.',
    industries: ['agriculture', 'manufacturing', 'education', 'healthcare', 'retail', 'tourism'],
  },
  {
    slug: 'rajkot',
    name: 'Rajkot',
    region: 'Gujarat',
    headline: 'Technology for Rajkot’s Engineering and Commerce.',
    economy:
      'Rajkot is one of Gujarat’s key engineering and manufacturing cities, with strong small-business, trading and automotive-component sectors.',
    industries: ['manufacturing', 'retail', 'education', 'healthcare', 'agriculture', 'logistics'],
  },
  {
    slug: 'bhubaneswar',
    name: 'Bhubaneswar',
    region: 'Odisha',
    headline: 'Digital Growth for Bhubaneswar’s Businesses.',
    economy:
      'Bhubaneswar is Odisha’s capital and a growing education and IT hub, with development focused on technology, institutions and services.',
    industries: ['education', 'startups', 'healthcare', 'tourism', 'retail', 'realestate'],
  },
  {
    slug: 'thiruvananthapuram',
    name: 'Thiruvananthapuram',
    region: 'Kerala',
    headline: 'Software & AI for Thiruvananthapuram’s Businesses.',
    economy:
      'Thiruvananthapuram anchors Kerala’s IT sector through Technopark, alongside strong education, healthcare, tourism and government institutions.',
    industries: ['startups', 'education', 'healthcare', 'tourism', 'retail', 'logistics'],
  },
  {
    slug: 'patna',
    name: 'Patna',
    region: 'Bihar',
    headline: 'Technology for Patna’s Education, Trade and Industry.',
    economy:
      'Patna is Bihar’s capital and a major market for education, agriculture trade, retail and transport serving the state’s large population.',
    industries: ['education', 'agriculture', 'retail', 'healthcare', 'logistics', 'realestate'],
  },
  {
    slug: 'raipur',
    name: 'Raipur',
    region: 'Chhattisgarh',
    headline: 'Digital Systems for Raipur’s Industry and Commerce.',
    economy:
      'Raipur is Chhattisgarh’s capital and a steel and cement hub, with agriculture, education and trading businesses growing around it.',
    industries: ['manufacturing', 'agriculture', 'education', 'healthcare', 'retail', 'logistics'],
  },
  {
    slug: 'kanpur',
    name: 'Kanpur',
    region: 'Uttar Pradesh',
    headline: 'Technology for Kanpur’s Industries and Enterprises.',
    economy:
      'Kanpur is a historic industrial city known for leather, textiles and defence manufacturing, with established education and healthcare institutions.',
    industries: ['manufacturing', 'education', 'healthcare', 'retail', 'logistics', 'agriculture'],
  },
  {
    slug: 'ranchi',
    name: 'Ranchi',
    region: 'Jharkhand',
    headline: 'Software Solutions for Ranchi’s Businesses.',
    economy:
      'Ranchi is Jharkhand’s capital, serving a region built on mining, metals and education with a growing retail and services economy.',
    industries: ['manufacturing', 'education', 'healthcare', 'retail', 'agriculture', 'realestate'],
  },
];

/** Explicit route slugs — consumed by src/App.tsx. */
export const CITY_LANDING_SLUGS: string[] = CITY_PAGES.map((c) => c.slug);

export const cityBySlug = (slug: string): CityLandingData | undefined =>
  CITY_PAGES.find((c) => c.slug === slug);

/* --------------------------- SEO helpers --------------------------- */

export const cityMetaTitle = (c: CityLandingData): string =>
  `Software Development Company in ${c.name} | SoSapient`;

export const cityMetaDescription = (c: CityLandingData): string =>
  `Looking for a software development company in ${c.name}? SoSapient builds custom software, web and mobile apps, ERP, CRM and AI-powered business solutions for growing businesses in ${c.name}.`;

export const cityKeywords = (c: CityLandingData): string =>
  [
    `Software Development Company in ${c.name}`,
    `IT Company in ${c.name}`,
    `Web Development Company in ${c.name}`,
    `AI Development Company in ${c.name}`,
    `Mobile App Development ${c.name}`,
    `Digital Marketing Company in ${c.name}`,
  ].join(', ');

export const cityIntro = (c: CityLandingData): string[] => [
  c.economy,
  `SoSapient serves businesses in ${c.name} from its head office in Ujjain — building custom software, websites, mobile apps, ERP and CRM systems, AI-powered solutions and business automation. Projects run remotely with scheduled calls, written updates and shared documentation, so distance is never a barrier.`,
];

/* ----------------------------- FAQs -------------------------------- */

export const cityFaqs = (name: string): { q: string; a: string }[] => [
  {
    q: `Does SoSapient work with businesses in ${name}?`,
    a: `Yes. SoSapient works with businesses in ${name} from its head office in Ujjain, Madhya Pradesh. Projects are run remotely with scheduled calls, written updates and shared documentation, with the same senior team that builds for our other clients.`,
  },
  {
    q: `What services does SoSapient offer in ${name}?`,
    a: 'Our services include custom software development, website development, mobile app development, AI and automation solutions, ERP and CRM systems, SaaS development, cloud solutions and digital marketing.',
  },
  {
    q: `Can you build custom software for a business in ${name}?`,
    a: 'Yes. We build business-specific applications — CRM, ERP, inventory, billing, booking and industry-specific systems — designed around your actual workflows instead of forcing your process into a predefined package.',
  },
  {
    q: 'Do you provide AI development and chatbot services?',
    a: 'Yes. Our AI work covers intelligent chatbots, LLM integrations, Retrieval-Augmented Generation (RAG) applications, AI assistants and business process automation.',
  },
  {
    q: 'How much does software development cost?',
    a: 'Cost depends on project complexity, functionality, integrations, design requirements and technology. A basic business application requires a smaller investment than a complex ERP or enterprise platform. Contact us for a project-specific estimate.',
  },
  {
    q: 'How long does a project take?',
    a: 'Timelines depend on size and requirements. A smaller application may take a few weeks, while a feature-rich business management system or enterprise platform may take several months. You get a written scope with a timeline before development starts.',
  },
  {
    q: 'Will I own the software you build?',
    a: 'Project ownership, source-code access, intellectual property rights and handover arrangements are defined in the project agreement, with clear ownership and documentation terms for every engagement.',
  },
  {
    q: 'How do I start a project with SoSapient?',
    a: 'Contact us through our website, WhatsApp or email. Share your business requirements, and we will discuss the scope, suitable technologies, estimated timeline and next steps.',
  },
];
