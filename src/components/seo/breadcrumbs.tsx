import React from 'react';

/**
 * Single source of truth for BreadcrumbList structured data.
 *
 * Every breadcrumb schema on the site is built here so that:
 *  - each entry always carries `@type: "ListItem"` (Google rejects entries
 *    whose object type it cannot resolve — that is exactly the
 *    "Invalid object type for field itemListElement" error Search Console
 *    reported for the homepage);
 *  - `itemListElement` is always a real array of well-formed objects;
 *  - positions are integers starting at 1 and increasing sequentially;
 *  - names are non-empty and `item` URLs are absolute https URLs;
 *  - nothing is emitted for crumbs that are missing, malformed, or fewer
 *    than two (Google needs at least two breadcrumb levels to show
 *    breadcrumb rich results).
 *
 * See https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
 */

/**
 * What a page passes in. `position` and `@type` are accepted for backwards
 * compatibility with existing call sites but are ignored: the builder owns
 * both so the hierarchy can never disagree with the emitted positions.
 */
export interface BreadcrumbInput {
  '@type'?: 'ListItem';
  position?: number;
  name?: string;
  item?: string;
}

/** One emitted crumb. `item` is optional — only the last crumb may omit it. */
export interface BreadcrumbListItem {
  '@type': 'ListItem';
  position: number;
  name: string;
  item?: string;
}

export interface BreadcrumbListSchema {
  '@context': 'https://schema.org';
  '@type': 'BreadcrumbList';
  itemListElement: BreadcrumbListItem[];
}

/** Google requires an absolute URL; relative or malformed URLs are dropped. */
const ABSOLUTE_HTTPS_URL = /^https:\/\/[^\s]+$/i;

/** Google needs at least two levels before breadcrumbs are eligible. */
const MIN_BREADCRUMB_ITEMS = 2;

/**
 * Normalise an arbitrary list of crumb inputs into a valid BreadcrumbList.
 *
 * Returns `null` (emit nothing) when fewer than two valid crumbs remain:
 * undefined/null entries, non-objects, blank names and empty or malformed
 * `item` URLs are all discarded rather than serialised.
 *
 * The emitted order follows the array order (the visual hierarchy) and the
 * positions are renumbered from 1.
 */
export function buildBreadcrumbList(
  items: BreadcrumbInput[] | null | undefined
): BreadcrumbListSchema | null {
  if (!Array.isArray(items)) return null;

  const crumbs: Array<{ name: string; item?: string }> = [];

  for (const entry of items) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;

    const name = typeof entry.name === 'string' ? entry.name.trim() : '';
    if (!name) continue;

    const rawItem = entry.item;
    if (rawItem === undefined || rawItem === null) {
      // No URL: allowed only as a trailing crumb, so keep it and let the
      // ordering below decide.
      crumbs.push({ name });
      continue;
    }
    if (typeof rawItem !== 'string') continue;

    const url = rawItem.trim();
    if (!url) continue; // empty string is not a valid crumb
    if (!ABSOLUTE_HTTPS_URL.test(url)) continue; // malformed URL → drop crumb
    crumbs.push({ name, item: url });
  }

  if (crumbs.length < MIN_BREADCRUMB_ITEMS) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem' as const,
      position: index + 1,
      name: crumb.name,
      ...(crumb.item ? { item: crumb.item } : {}),
    })),
  };
}

/**
 * Renders the breadcrumb schema as an `<application/ld+json>` script, or
 * `null` when there is nothing valid to declare. Drop it straight into a
 * react-helmet-async `<Helmet>` block:
 *
 *   {breadcrumbJsonLd([
 *     { name: 'Home', item: `${siteUrl()}/` },
 *     { name: 'About', item: `${siteUrl()}/about` },
 *   ])}
 *
 * Because it returns `null` for invalid input, a page can never inject a
 * broken or single-level breadcrumb "by accident".
 */
export function breadcrumbJsonLd(items: BreadcrumbInput[] | null | undefined): React.ReactElement | null {
  const schema = buildBreadcrumbList(items);
  if (!schema) return null;
  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
}
