/**
 * Shared route discovery for build-time scripts.
 *
 * Used by:
 *   - scripts/generate-sitemap.mjs  (writes public/sitemap.xml)
 *   - scripts/prerender.mjs         (writes prerendered HTML into dist/)
 *
 * Both scripts must agree on the exact set of indexable URLs, otherwise the
 * sitemap could advertise a page that was never prerendered (or vice versa).
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

export const API = String(process.env.VITE_BASE_URL || 'https://sosapient-backend-1ay4.onrender.com').replace(/\/+$/, '');
export const SITE = String(process.env.VITE_SITE_URL || 'https://sosapient.in').replace(/\/+$/, '');

/** Static, always-indexable routes: [path, changefreq, priority] */
export const STATIC_ROUTES = [
  ['/', 'weekly', '1.0'],
  ['/about', 'monthly', '0.8'],
  ['/services', 'weekly', '0.9'],
  ['/products', 'weekly', '0.9'],
  ['/industries', 'monthly', '0.8'],
  ['/blog', 'weekly', '0.9'],
  ['/case-studies', 'monthly', '0.8'],
  // Footer-linked portfolio showcase (route: src/App.tsx path="portfolio")
  ['/portfolio', 'monthly', '0.7'],
  ['/careers', 'monthly', '0.7'],
  ['/training', 'monthly', '0.7'],
  ['/contact', 'monthly', '0.8'],
  ['/privacy', 'yearly', '0.3'],
  ['/terms', 'yearly', '0.3'],
  ['/cookies', 'yearly', '0.3'],
  // Country landing pages (src/pages/countries/ — keep in sync with
  // src/data/countries.ts + src/data/countryPages.ts; add new countries here)
  ['/india', 'monthly', '0.9'],
  ['/uae', 'monthly', '0.8'],
  ['/united-states', 'monthly', '0.8'],
  ['/united-kingdom', 'monthly', '0.8'],
  ['/canada', 'monthly', '0.8'],
  ['/netherlands', 'monthly', '0.8'],
  ['/singapore', 'monthly', '0.8'],
  ['/hong-kong', 'monthly', '0.8'],
  ['/philippines', 'monthly', '0.8'],
  // Engineering domain landing pages (src/pages/domains/ — keep in sync with
  // src/data/domainPages.ts; add new domains here)
  ['/engineering-domains/ai-intelligent-automation', 'monthly', '0.9'],
  ['/engineering-domains/enterprise-systems-erp-crm', 'monthly', '0.9'],
  ['/engineering-domains/web-cloud-saas-engineering', 'monthly', '0.9'],
  ['/engineering-domains/ecommerce-cms-marketplaces', 'monthly', '0.9'],
  ['/engineering-domains/mobile-applications-design', 'monthly', '0.9'],
  ['/engineering-domains/digital-marketing-social-media', 'monthly', '0.9'],
  ['/engineering-domains/hire-dedicated-developers', 'monthly', '0.9'],
  // Local location landing pages (Step 6)
  ['/it-company-indore', 'monthly', '0.9'],
  ['/ai-company-indore', 'monthly', '0.9'],
  ['/software-development-indore', 'monthly', '0.8'],
  ['/ai-automation-indore', 'monthly', '0.8'],
  ['/it-company-ujjain', 'monthly', '0.9'],
  ['/ai-company-ujjain', 'monthly', '0.8'],
  ['/software-development-ujjain', 'monthly', '0.8'],
  ['/it-company-bhopal', 'monthly', '0.8'],
  ['/ai-company-bhopal', 'monthly', '0.8'],
  // Bespoke city landing pages (src/pages/UjjainLanding.tsx, IndoreLanding.tsx)
  ['/software-company-in-ujjain', 'monthly', '0.9'],
  ['/software-company-in-indore', 'monthly', '0.9'],
  // Template city landing pages (src/data/cityPages.ts — keep in sync)
  ['/software-company-in-bhopal', 'monthly', '0.7'],
  ['/software-company-in-mumbai', 'monthly', '0.7'],
  ['/software-company-in-pune', 'monthly', '0.7'],
  ['/software-company-in-bengaluru', 'monthly', '0.7'],
  ['/software-company-in-delhi-ncr', 'monthly', '0.7'],
  ['/software-company-in-hyderabad', 'monthly', '0.7'],
  ['/software-company-in-ahmedabad', 'monthly', '0.7'],
  ['/software-company-in-dubai', 'monthly', '0.7'],
  ['/software-company-in-kolkata', 'monthly', '0.7'],
  ['/software-company-in-chennai', 'monthly', '0.7'],
  ['/software-company-in-surat', 'monthly', '0.7'],
  ['/software-company-in-jaipur', 'monthly', '0.7'],
  ['/software-company-in-lucknow', 'monthly', '0.7'],
  ['/software-company-in-coimbatore', 'monthly', '0.7'],
  ['/software-company-in-nagpur', 'monthly', '0.7'],
  ['/software-company-in-visakhapatnam', 'monthly', '0.7'],
  ['/software-company-in-vadodara', 'monthly', '0.7'],
  ['/software-company-in-kochi', 'monthly', '0.7'],
  ['/software-company-in-chandigarh', 'monthly', '0.7'],
  ['/software-company-in-ludhiana', 'monthly', '0.7'],
  ['/software-company-in-nashik', 'monthly', '0.7'],
  ['/software-company-in-rajkot', 'monthly', '0.7'],
  ['/software-company-in-bhubaneswar', 'monthly', '0.7'],
  ['/software-company-in-thiruvananthapuram', 'monthly', '0.7'],
  ['/software-company-in-patna', 'monthly', '0.7'],
  ['/software-company-in-raipur', 'monthly', '0.7'],
  ['/software-company-in-kanpur', 'monthly', '0.7'],
  ['/software-company-in-ranchi', 'monthly', '0.7'],
];

/** GET JSON from the backend; returns null on any failure (never throws). */
export async function getJson(urlPath, attempt = 1) {
  try {
    const res = await fetch(`${API}${urlPath}`, {
      headers: { Accept: 'application/json' },
      // Render cold starts can take 30-60s, hence the generous timeout.
      signal: AbortSignal.timeout(45000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    if (attempt < 2) {
      console.warn(`  ~ retrying ${urlPath} (${err.message})`);
      return getJson(urlPath, attempt + 1);
    }
    console.warn(`  ! skipped ${urlPath} (${err.message})`);
    return null;
  }
}

/** Pull slug values out of a TS data file without importing TypeScript. */
export async function slugsFrom(relPath) {
  try {
    const src = await readFile(path.join(ROOT, relPath), 'utf8');
    const out = new Set();
    // Matches:  slug: 'frontend-development'  /  slug: "ai-development"
    for (const m of src.matchAll(/^\s*slug:\s*['"]([a-z0-9-]+)['"]/gim)) out.add(m[1]);
    return [...out];
  } catch (err) {
    console.warn(`  ! could not read ${relPath} (${err.message})`);
    return [];
  }
}

/** Paginate a list endpoint until exhausted (max 10 pages, 50 per page). */
export async function collectAll(basePath, totalKey = 'total') {
  const items = [];
  let page = 1;
  let totalPages = 1;
  do {
    const sep = basePath.includes('?') ? '&' : '?';
    const json = await getJson(`${basePath}${sep}page=${page}&limit=50`);
    if (!json || !Array.isArray(json.data)) break;
    items.push(...json.data);
    totalPages = json.pagination?.[totalKey]
      ? Math.ceil(json.pagination[totalKey] / (json.pagination.limit || 50))
      : json.pagination?.totalPages || 1;
    page += 1;
  } while (page <= totalPages && page <= 10);
  return items;
}

/**
 * Fetch every dynamic collection + parse data-file slugs.
 * Individual API failures degrade gracefully to an empty list for that source.
 */
export async function loadContent() {
  const [serviceSlugs, industrySlugs, productSlugs, blogs, cases, jobs, trainings] = await Promise.all([
    slugsFrom('src/data/services.ts'),
    slugsFrom('src/data/industries.ts'),
    slugsFrom('src/data/products.ts'),
    collectAll('/api/blogs'),
    collectAll('/api/case-studies/public'),
    collectAll('/api/jobs?status=open'),
    collectAll('/api/trainings/public'),
  ]);

  const publishedBlogs = blogs.filter((b) => b && b.slug && b.status !== 'draft');
  const caseStudies = cases.filter((c) => c && c.slug);
  const openJobs = jobs.filter((j) => j && (j.slug || j._id));
  const publishedTrainings = trainings.filter((t) => t && t.slug);

  return { serviceSlugs, industrySlugs, productSlugs, publishedBlogs, caseStudies, openJobs, publishedTrainings };
}

/**
 * Build the deduplicated list of indexable routes ("/", "/about", ...).
 * @returns {Promise<string[]>}
 */
export async function buildRouteList() {
  const c = await loadContent();
  const routes = [];

  for (const [route] of STATIC_ROUTES) routes.push(route);
  for (const slug of c.serviceSlugs) routes.push(`/services/${slug}`);
  for (const slug of c.industrySlugs) routes.push(`/industries/${slug}`);
  for (const slug of c.productSlugs) routes.push(`/products/${slug}`);
  for (const b of c.publishedBlogs) routes.push(`/blog/${b.slug}`);
  for (const cs of c.caseStudies) routes.push(`/case-studies/${cs.slug}`);
  for (const j of c.openJobs) routes.push(`/careers/${j.slug || j._id}`);
  for (const t of c.publishedTrainings) routes.push(`/training/${t.slug}`);

  return [...new Set(routes)];
}
