#!/usr/bin/env node
/**
 * Generates public/feed.xml (RSS 2.0) from the live blog API so the site
 * has a real syndication feed for readers, aggregators and AI discovery.
 *
 * Shares the API helper with scripts/generate-sitemap.mjs (./lib/routes.mjs)
 * so the feed and the sitemap always agree on which posts are published.
 *
 * Failure policy: never breaks the deploy. If the API is unreachable the
 * script warns and exits 0 — any previously generated feed stays in place.
 *
 * Usage:  node scripts/generate-rss.mjs      (runs BEFORE `vite build`,
 *                                             which copies public/ → dist/)
 * Env:    VITE_BASE_URL  backend origin (default: production backend)
 *         VITE_SITE_URL  site origin   (default: https://sosapient.in)
 */
import { writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { collectAll, SITE } from './lib/routes.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'feed.xml');
const BLOG_BASE = `${SITE}/blog`;

const CHANNEL = {
  title: 'SoSapient Blog',
  link: `${BLOG_BASE}`,
  description:
    'Insights on web development, AI development and automation, CRM/ERP software and digital marketing from SoSapient — an AI-powered software development company based in Ujjain & Indore, India.',
  language: 'en-in',
};

/** XML-escape text/attribute content. */
const esc = (v) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const stripHtml = (html) =>
  String(html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** RSS pubDate must be RFC 822; returns null for unusable dates. */
function rfc822(value) {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d.toUTCString();
}

/** Description fallback chain mirrors resolveBlogSeo() in src/utils/blog.ts. */
function itemDescription(blog) {
  const explicit = String(blog.seo?.metaDescription || '').trim();
  if (explicit) return explicit;
  const excerpt = String(blog.excerpt || '').trim();
  if (excerpt) return excerpt;
  const derived = stripHtml(blog.content || '').slice(0, 300);
  return derived ? `${derived}…` : `${blog.title} — SoSapient blog`;
}

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const blogs = await collectAll('/api/blogs');
  const published = blogs
    .filter((b) => b && b.slug && b.status !== 'draft')
    .sort(
      (a, b) =>
        new Date(b.publishedAt || b.createdAt || 0) -
        new Date(a.publishedAt || a.createdAt || 0),
    );

  if (published.length === 0) {
    console.warn(
      '  ! no published posts returned by the API — keeping any existing feed.xml',
    );
    if (await exists(OUT)) console.log('  existing public/feed.xml left unchanged');
    return;
  }

  const items = published
    .map((b) => {
      const link = `${BLOG_BASE}/${b.slug}`;
      const pub = rfc822(b.publishedAt || b.createdAt);
      const category = String(b.category || '').trim();
      return [
        '    <item>',
        `      <title>${esc(b.title)}</title>`,
        `      <link>${esc(link)}</link>`,
        `      <guid isPermaLink="true">${esc(link)}</guid>`,
        pub ? `      <pubDate>${pub}</pubDate>` : null,
        `      <description>${esc(itemDescription(b))}</description>`,
        category ? `      <category>${esc(category)}</category>` : null,
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${esc(CHANNEL.title)}</title>`,
    `    <link>${esc(CHANNEL.link)}</link>`,
    `    <description>${esc(CHANNEL.description)}</description>`,
    `    <language>${CHANNEL.language}</language>`,
    `    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`,
    `    <atom:link href="${esc(`${SITE}/feed.xml`)}" rel="self" type="application/rss+xml" />`,
    items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  await writeFile(OUT, xml, 'utf8');
  console.log(`  wrote public/feed.xml (${published.length} items)`);
}

main().catch((err) => {
  // Never fail the build over the feed.
  console.warn(`  ! feed generation failed (${err.message}) — continuing`);
  process.exit(0);
});
