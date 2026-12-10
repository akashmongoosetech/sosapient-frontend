/* Temporary audit: HRMS page + sibling product pages after content expansion.
   Serves dist/ with SPA fallback, scrolls to trigger reveals, then measures
   stuck-invisible elements, horizontal overflow and console errors. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const OUT = 'C:/Users/Hp/AppData/Local/Temp/opencode';

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff', '.xml': 'application/xml', '.json': 'application/json', '.ico': 'image/x-icon' };

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  let file = path.join(dist, url);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(dist, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404); res.end('nf'); return; }
  res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const WHITELIST = ['AI Chatbot'];

const audit = async (browser, route, variant, tag) => {
  const page = await browser.newPage();
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
  await page.setViewport(variant.viewport);
  if (variant.theme) await page.evaluate((t) => localStorage.setItem('theme', t), variant.theme);
  await page.goto(base + route, { waitUntil: 'networkidle2', timeout: 30000 });
  await page.evaluate(() => localStorage.removeItem('theme') || localStorage.setItem('theme', localStorage.getItem('theme') || 'light'));

  // slow scroll down then up to fire every IntersectionObserver
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let y = 0; y <= document.body.scrollHeight; y += step) { window.scrollTo(0, y); await wait(60); }
    for (let y = document.body.scrollHeight; y >= 0; y -= step) { window.scrollTo(0, y); await wait(45); }
    window.scrollTo(0, 0);
    await wait(400);
  });
  await new Promise((r) => setTimeout(r, 1300));

  const m = await page.evaluate((whitelist) => {
    const inv = [];
    document.querySelectorAll('*').forEach((el) => {
      if (el.style.opacity !== '0') return;
      const r = el.getBoundingClientRect();
      const text = (el.textContent || '').trim();
      if (r.height <= 0 || !text) return;
      if (whitelist.some((w) => text.startsWith(w))) return;
      inv.push(`${el.tagName}.${(el.className || '').toString().slice(0, 40)} :: ${text.slice(0, 50)}`);
    });
    const de = document.documentElement;
    const overflowers = [];
    document.querySelectorAll('body *').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.right > de.clientWidth + 1 && r.width > 0 && getComputedStyle(el).position !== 'fixed') {
        overflowers.push(`${el.tagName}.${(el.className || '').toString().slice(0, 50)} right=${Math.round(r.right)}`);
      }
    });
    const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
    const dupIds = ids.filter((id, i) => ids.indexOf(id) !== i);
    return {
      inv,
      overflow: overflowers.slice(0, 6),
      scrollW: de.scrollWidth,
      clientW: de.clientWidth,
      dupIds: [...new Set(dupIds)],
      h1: document.querySelectorAll('h1').length,
      placeholders: document.querySelectorAll('[data-image-id]').length
    };
  }, WHITELIST);

  const shot = path.join(OUT, `hrms-${tag}.png`);
  await page.screenshot({ path: shot, fullPage: true });
  await page.close();
  return { route, variant: tag, ...m, errs: errs.filter((e) => !e.includes('ERR_FAILED') && !e.includes('net::')).slice(0, 5), shot };
};

const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const results = [];

results.push(await audit(browser, '/products/hrms-software', { viewport: { width: 1440, height: 900 }, theme: 'light' }, 'desktop-light'));
results.push(await audit(browser, '/products/hrms-software', { viewport: { width: 1440, height: 900 }, theme: 'dark' }, 'desktop-dark'));
results.push(await audit(browser, '/products/hrms-software', { viewport: { width: 390, height: 844 }, theme: 'light' }, 'mobile-light'));

// sibling product pages must be untouched (no placeholders, no stuck elements)
for (const slug of ['custom-crm', 'enterprise-erp', 'project-management', 'learning-management-system', 'inventory-management', 'real-estate-crm', 'healthcare-management']) {
  results.push(await audit(browser, `/products/${slug}`, { viewport: { width: 1440, height: 900 }, theme: 'light' }, slug));
}

await browser.close();
server.close();

for (const r of results) {
  console.log(`${r.variant.padEnd(18)} inv=${r.inv.length} overflow=${r.overflow.length} (${r.scrollW}/${r.clientW}) dupIds=${r.dupIds.length} h1=${r.h1} ph=${r.placeholders} errs=${r.errs.length}`);
  r.inv.slice(0, 5).forEach((x) => console.log('   INV:', x));
  r.overflow.slice(0, 3).forEach((x) => console.log('   OVF:', x));
  r.errs.slice(0, 3).forEach((x) => console.log('   ERR:', x));
}
