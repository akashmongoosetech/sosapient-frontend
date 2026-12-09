/**
 * Registry of country landing pages — one entry per country we publish a page
 * for. Used by the footer ("Markets we serve") so a country chip becomes a
 * link the moment its page exists.
 *
 * PAGE DIRECTORY: src/pages/countries/
 *   - IndiaLanding.tsx    → /india                (bespoke, 15 sections)
 *   - CountryLanding.tsx  → /<slug> for the 8 below (shared template;
 *                           content from src/data/countryPages.ts)
 *
 * To add a new country page:
 *   1. Add the record to src/data/countryPages.ts (content + SEO)
 *   2. Add a lazy import + explicit <Route> loop in src/App.tsx (no catch-all)
 *   3. Add ['/<slug>', 'monthly', '0.9'] to STATIC_ROUTES in scripts/lib/routes.mjs
 *   4. Set `path` on the matching entry here so the footer links to it
 *   5. Add the URL to the Country Landing Pages section of public/llms.txt
 *
 * FACTS: Ujjain is the only office. Every country/city page describes service
 * delivered from the Ujjain head office — never claim an office or team
 * location that does not exist. No invented numbers, ratings or reviews.
 */
export interface CountryPage {
  /** Display name, e.g. "India" */
  name: string;
  /** Route path — set only when a real page exists. */
  path?: string;
}

/** Footer display order. Countries without a page stay plain chips. */
export const COUNTRY_PAGES: CountryPage[] = [
  { name: 'India', path: '/india' },
  { name: 'UAE', path: '/uae' },
  { name: 'United States', path: '/united-states' },
  { name: 'United Kingdom', path: '/united-kingdom' },
  { name: 'Canada', path: '/canada' },
  { name: 'Netherlands', path: '/netherlands' },
  { name: 'Singapore', path: '/singapore' },
  { name: 'Hong Kong', path: '/hong-kong' },
  { name: 'Philippines', path: '/philippines' },
];
