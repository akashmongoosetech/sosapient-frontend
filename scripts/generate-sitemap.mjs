#!/usr/bin/env node
/**
 * Build-time sitemap generator for sosapient.in.
 *
 * Netlify serves static files, so the backend's dynamic /sitemap.xml
 * (controllers/seo.controller.js) is never reached. This script rebuilds
 * public/sitemap.xml on every deploy so it always includes:
 *   - static public routes
 *   - service + industry detail pages (slugs parsed from src/data/*.ts)
 *   - published blog posts, case studies, open jobs, trainings (live APIs)
 *   - local location landing pages
 *
 * API failures are non-fatal: the script logs a warning and still writes a
 * sitemap with whatever succeeded, so a cold Render backend never breaks a
 * Netlify deploy.
 *
 * The route list is shared with scripts/prerender.mjs via scripts/lib/routes.mjs
 * so the sitemap and the prerendered HTML always agree.
 *
 * Usage:  node scripts/generate-sitemap.mjs
 * Env:    VITE_BASE_URL (API origin; defaults to the Render deployment)
 *         VITE_SITE_URL (canonical origin; defaults to https://sosapient.in)
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { SITE, STATIC_ROUTES, loadContent } from './lib/routes.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'sitemap.xml');

const today = new Date().toISOString().slice(0, 10);

function escapeXml(v) {
  return String(v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function main() {
  console.log(`Generating sitemap for ${SITE}`);

  const { serviceSlugs, industrySlugs, productSlugs, publishedBlogs, caseStudies, openJobs, publishedTrainings } =
    await loadContent();

  const urls = [];

  const add = (route, changefreq = 'monthly', priority = '0.7') => {
    const loc = route === '/' ? `${SITE}/` : `${SITE}${route}`;
    urls.push({ loc, changefreq, priority });
  };

  for (const [route, cf, pr] of STATIC_ROUTES) add(route, cf, pr);

  for (const slug of serviceSlugs) add(`/services/${slug}`, 'monthly', '0.8');
  for (const slug of industrySlugs) add(`/industries/${slug}`, 'monthly', '0.7');
  for (const slug of productSlugs) add(`/products/${slug}`, 'monthly', '0.9');
  for (const b of publishedBlogs) add(`/blog/${b.slug}`, 'monthly', '0.8');
  for (const c of caseStudies) add(`/case-studies/${c.slug}`, 'monthly', '0.7');
  for (const j of openJobs) add(`/careers/${j.slug || j._id}`, 'monthly', '0.6');
  for (const t of publishedTrainings) add(`/training/${t.slug}`, 'monthly', '0.7');

  // De-duplicate (industry slugs can collide with service slugs, e.g. cloud-devops)
  const seen = new Set();
  const unique = urls.filter((u) => (seen.has(u.loc) ? false : (seen.add(u.loc), true)));

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...unique.map(
      (u) =>
        `  <url><loc>${escapeXml(u.loc)}</loc><lastmod>${today}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`,
    ),
    '</urlset>',
    '',
  ].join('\n');

  await writeFile(OUT, xml, 'utf8');
  console.log(
    `  wrote ${unique.length} URLs -> public/sitemap.xml ` +
      `(static ${STATIC_ROUTES.length}, services ${serviceSlugs.length}, industries ${industrySlugs.length}, ` +
      `products ${productSlugs.length}, blogs ${publishedBlogs.length}, cases ${caseStudies.length}, ` +
      `jobs ${openJobs.length}, trainings ${publishedTrainings.length})`,
  );
}

main().catch((err) => {
  console.error('sitemap generation failed:', err);
  process.exit(1);
});
