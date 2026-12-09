#!/usr/bin/env node
/**
 * Post-build prerenderer for the sosapient.in SPA.
 *
 * The site is a client-side React app: until now every URL served the same
 * ~5 KB HTML shell, so crawlers that do not execute JavaScript (and several
 * that do, only after a delay) saw the homepage snippet on every page and
 * could not read any JSON-LD. This script renders the built app in headless
 * Chrome and writes the resulting HTML to dist/<route>/index.html.
 *
 * Netlify serves those files in front of the /* SPA fallback (its redirect
 * engine does not shadow existing files unless the rule is forced with "!"),
 * so visitors keep the exact same SPA experience while crawlers get real
 * content, per-page <title>/meta/canonical and JSON-LD.
 *
 * Two things the stock renderer does not do for us:
 *
 *  1. CORS. The prerender server runs on 127.0.0.1, which is NOT in the
 *     backend's CORS allowlist, so every data fetch would fail and API-backed
 *     pages (blog posts, case studies, jobs, trainings) would be captured
 *     empty. We intercept those requests in the browser and fulfil them from
 *     Node, adding `access-control-allow-origin` to the response we hand back.
 *
 *  2. Analytics. GTM/GA would otherwise record ~80 fake page views from the
 *     build machine, so analytics requests are aborted during prerendering.
 *
 * Usage:  node scripts/prerender.mjs        (must run AFTER `vite build`)
 * Env:    VITE_BASE_URL  API origin used by the app while rendering
 *
 * Failure policy: never breaks the deploy. If headless Chrome cannot start
 * (e.g. missing system libraries on the build image) the script logs a loud
 * warning and exits 0 so the SPA still ships; individual route failures are
 * skipped and reported.
 */
import { mkdir, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import Prerenderer from '@prerenderer/prerenderer';
import PuppeteerRenderer from '@prerenderer/renderer-puppeteer';
import { buildRouteList, API } from './lib/routes.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

/** Routes rendered per batch; a failed batch is retried one route at a time. */
const BATCH_SIZE = 12;
/** Grace period after the page settles so React can paint fetched data. */
const SETTLE_MS = 1500;
/** Never spend longer than this waiting for a page's API calls. */
const API_WAIT_MS = 45000;

/** Analytics/telemetry — must not run during prerendering. */
const BLOCK_RE =
  /googletagmanager\.com|google-analytics\.com|analytics\.google\.com|lumberjack|doubleclick\.net|googlesyndication/i;
/** Any backend API call, whatever origin the app was built with. */
const API_RE = /\/api\//;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Maps a route ("/blog/x") to the file it must be written to. */
function outputPathFor(route) {
  const clean = route.split('?')[0].split('#')[0].replace(/\/+$/, '');
  if (!clean || clean === '/') return path.join(DIST, 'index.html');
  const parts = clean.replace(/^\/+/, '').split('/');
  // Never let a slug escape dist/ (slug values come from the CMS).
  if (parts.some((p) => p === '..' || p === '')) return null;
  return path.join(DIST, ...parts, 'index.html');
}

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

/** Origin of the prerender static server — filled in after initialize(). */
let localOrigin = '';

/**
 * Answer one API request straight from Node, so the browser never has to
 * satisfy CORS against an origin the backend does not allow.
 */
async function fulfillApi(page, url, req) {
  const target =
    localOrigin && url.startsWith(localOrigin) ? API + url.slice(localOrigin.length) : url;
  try {
    const res = await fetch(target, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(45000),
    });
    const headers = {};
    res.headers.forEach((v, k) => {
      headers[String(k).toLowerCase()] = v;
    });
    // The body we read is already decompressed — drop the encoding headers
    // or the browser would try to decode it a second time.
    delete headers['content-encoding'];
    delete headers['content-length'];
    delete headers['transfer-encoding'];
    delete headers['content-security-policy'];
    delete headers['content-security-policy-report-only'];
    headers['access-control-allow-origin'] = '*';
    const body = Buffer.from(await res.arrayBuffer());
    await req.respond({ status: res.status, headers, body });
  } catch (err) {
    // Answer with a JSON error rather than a network failure so React Query
    // settles instead of hanging on the request forever.
    try {
      await req.respond({
        status: 504,
        headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' },
        body: JSON.stringify({ success: false, message: `prerender fetch failed: ${err.message}` }),
      });
    } catch {
      /* request already handled — nothing to do */
    }
  }
}

async function main() {
  if (!(await exists(path.join(DIST, 'index.html')))) {
    console.error('dist/index.html not found — run `vite build` first.');
    process.exit(1);
  }

  const routes = await buildRouteList();
  console.log(`Prerendering ${routes.length} routes from ${DIST}`);

  const rendererOptions = {
    headless: true,
    maxConcurrentRoutes: 4,
    timeout: 60000,
    renderAfterTime: SETTLE_MS,
    viewport: { width: 1440, height: 900 },
    // Chrome sandbox is unavailable/unreliable in most CI containers.
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
    consoleHandler: (_route, msg) => {
      if (msg.type() === 'error') console.warn(`  [browser] ${msg.text()}`);
    },

    /**
     * Runs before navigation. The renderer has already installed its own
     * request listener (a plain `continue()`), so we replace it with one
     * that answers API calls itself and blocks analytics.
     */
    pageSetup: async (page) => {
      page._apiCalls = 0;
      page.removeAllListeners('request');
      page.on('request', (req) => {
        const url = req.url();
        if (BLOCK_RE.test(url)) {
          void req.abort().catch(() => {});
          return;
        }
        if (API_RE.test(url)) {
          page._apiCalls += 1;
          fulfillApi(page, url, req)
            .catch(() => {})
            .finally(() => {
              page._apiCalls -= 1;
            });
          return;
        }
        void req.continue().catch(() => {});
      });
    },

    /**
     * Runs after navigation: wait for React to mount and for every API call
     * this page started to finish, so data-backed pages are captured with
     * their real content instead of a loading skeleton.
     */
    pageHandler: async (page) => {
      await page.waitForSelector('#root h1, #root h2', { timeout: 15000 }).catch(() => {});
      const start = Date.now();
      let quiet = 0;
      while (Date.now() - start < API_WAIT_MS) {
        if ((page._apiCalls || 0) === 0) {
          quiet += 1;
          // ~600 ms with nothing in flight, and at least 1.5 s elapsed.
          if (quiet >= 6 && Date.now() - start > 1500) break;
        } else {
          quiet = 0;
        }
        await sleep(100);
      }
      // Helmet commits synchronously (see src/main.tsx), but guard against a
      // page whose React tree mounted without emitting any head tags: wait
      // (interval polling — rAF is unreliable for background tabs) until at
      // least one Helmet-managed tag exists, then capture.
      await page
        .waitForFunction(() => document.querySelectorAll('[data-rh]').length > 0, {
          polling: 100,
          timeout: 8000,
        })
        .catch(() => {});
      await sleep(200);
    },
  };

  const prerenderer = new Prerenderer({
    staticDir: DIST,
    renderer: PuppeteerRenderer,
    rendererOptions,
  });

  try {
    await prerenderer.initialize();
  } catch (err) {
    console.warn(
      '\n!! Prerendering SKIPPED — headless Chrome could not start.\n' +
        `!! ${err.message}\n` +
        '!! The SPA will still deploy and work; only the crawler-visible\n' +
        '!! static HTML benefit is lost. Check that puppeteer downloaded\n' +
        '!! Chrome during `npm install` on this build image.\n',
    );
    process.exit(0);
  }

  const opts = prerenderer.getOptions();
  localOrigin = `http://${opts.server.host}:${opts.server.port}`;

  // Results are collected in memory and written to disk only AFTER every
  // route has rendered. Writing per batch would replace dist/index.html
  // with Home's baked output mid-run, and every later SPA-fallback request
  // would then serve that baked page instead of the pristine shell.
  const results = [];
  const written = [];
  const failed = [];

  function collect(rendered) {
    for (const r of rendered) results.push(r);
  }

  try {
    for (let i = 0; i < routes.length; i += BATCH_SIZE) {
      const batch = routes.slice(i, i + BATCH_SIZE);
      try {
        collect(await prerenderer.renderRoutes(batch));
      } catch (err) {
        console.warn(`  ! batch failed (${err.message}) — retrying routes individually`);
        for (const route of batch) {
          try {
            collect(await prerenderer.renderRoutes([route]));
          } catch (routeErr) {
            failed.push(route);
            console.warn(`    ! skipped ${route} (${routeErr.message})`);
          }
        }
      }
      process.stdout.write(`  ${Math.min(i + BATCH_SIZE, routes.length)}/${routes.length}\r`);
    }
  } finally {
    await prerenderer.destroy().catch(() => {});
  }

  // Write every captured page to dist/<route>/index.html.
  const noHelmet = [];
  const dupCanonical = [];
  for (const r of results) {
    const out = outputPathFor(r.route);
    if (!out) {
      failed.push(r.route);
      continue;
    }
    await mkdir(path.dirname(out), { recursive: true });
    await writeFile(out, r.html, 'utf8');
    written.push(r.route);
    if (!r.html.includes('data-rh')) noHelmet.push(r.route);
    if ((r.html.match(/rel="canonical"/g) || []).length > 1) dupCanonical.push(r.route);
  }
  if (noHelmet.length) {
    console.warn(
      `  ! ${noHelmet.length} route(s) captured without Helmet head tags: ${noHelmet.join(', ')}`,
    );
  }
  if (dupCanonical.length) {
    console.warn(`  ! duplicate canonical tags in: ${dupCanonical.join(', ')}`);
  }

  console.log(`\n  prerendered ${written.length}/${routes.length} routes into dist/`);
  if (failed.length) console.log(`  skipped ${failed.length}: ${failed.join(', ')}`);

  // Sanity checks: real content must be in the written files, not just the shell.
  const home = await readFileSafe(path.join(DIST, 'index.html'));
  if (home && !home.includes('<h1')) {
    console.warn('  ! dist/index.html has no <h1> — prerender may not have captured React output.');
  } else if (home) {
    console.log('  verified dist/index.html contains rendered content (<h1> present)');
  }

  const blogDir = path.join(DIST, 'blog');
  if (await exists(path.join(blogDir, 'index.html'))) {
    const list = await readFileSafe(path.join(blogDir, 'index.html'));
    if (list && !list.includes('<article')) {
      console.warn('  ! dist/blog/index.html has no <article> cards — API fulfilment may have failed.');
    } else if (list) {
      console.log('  verified dist/blog/index.html contains rendered post cards');
    }
  }
}

async function readFileSafe(p) {
  try {
    const { readFile } = await import('node:fs/promises');
    return await readFile(p, 'utf8');
  } catch {
    return null;
  }
}

main().catch((err) => {
  // Never fail the build over prerendering.
  console.warn(`!! prerender failed (${err.message}) — continuing with the plain SPA build.`);
  process.exit(0);
});
