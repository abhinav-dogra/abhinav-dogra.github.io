// Clicks every header link for real and checks where it lands.
// Usage: node scripts/check-nav.mjs [origin-with-base]   e.g. http://localhost:4321  (default: serves dist/)
import { chromium } from 'playwright-core';
import { existsSync } from 'node:fs';
import { serve } from './serve.mjs';

const executablePath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));

let origin = process.argv[2];
let server;
if (!origin) ({ server, url: origin } = await serve(4335));
origin = origin.replace(/\/$/, '');

const LINKS = ['Work', 'Experience', 'About', 'Publications', 'Contact'];
const browser = await chromium.launch({ executablePath });
let failures = 0;
const results = [];
const report = (ok, what) => {
  if (!ok) failures++;
  const line = `${ok ? 'PASS' : 'FAIL'}  ${what}`;
  results.push(line);
  console.log(line);
};

/** Where the section's heading sits, relative to the header's bottom edge. */
const landing = (page, id) =>
  page.evaluate((id) => {
    const section = document.getElementById(id);
    const heading = section?.querySelector('h2');
    const header = document.querySelector('[data-header]')?.getBoundingClientRect();
    const r = (heading ?? section)?.getBoundingClientRect();
    if (!r) return null;
    return { top: Math.round(r.top), headerBottom: Math.round(header?.bottom ?? 0), vh: innerHeight, hash: location.hash, path: location.pathname };
  }, id);

/** Waits until the page has stopped scrolling (smooth scroll finished). */
async function settle(page) {
  let last = -1;
  let same = 0;
  for (let i = 0; i < 60 && same < 4; i++) {
    await page.waitForTimeout(100);
    const y = await page.evaluate(() => scrollY);
    same = y === last ? same + 1 : 0;
    last = y;
  }
}

const goodLanding = (l) => l && l.top >= l.headerBottom - 1 && l.top < l.vh * 0.5;

async function run(label, ctxOpts, startPath, viaMenu) {
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  for (const name of LINKS) {
    await page.goto(origin + startPath);
    await page.evaluate(() => document.fonts.ready);
    if (viaMenu && ctxOpts.javaScriptEnabled !== false) {
      await page.getByRole('button', { name: 'Menu' }).click();
      await page.locator('[data-menu] a', { hasText: name }).click();
    } else {
      await page.locator('.header__links a', { hasText: name }).click();
    }
    await page.waitForLoadState();
    await settle(page);
    const id = name.toLowerCase();
    const l = await landing(page, id);
    const menuClosed = viaMenu ? await page.evaluate(() => !document.querySelector('[data-menu]')?.open) : true;
    const current = ctxOpts.javaScriptEnabled === false ? true : await page.evaluate((id) => document.querySelector(`.header__links a[data-section-link="${id}"]`)?.getAttribute('aria-current') === 'true', id);
    const ok = goodLanding(l) && l.hash === `#${id}` && menuClosed && current;
    report(ok, `${label}: ${name.padEnd(12)} -> ${l?.path}${l?.hash}, heading ${l?.top}px from top (header ends ${l?.headerBottom}px)${viaMenu ? `, menu closed: ${menuClosed}` : ''}, marked current: ${current}`);
  }
  if (errors.length) report(false, `${label}: console errors: ${errors.join(' | ')}`);
  await ctx.close();
}

const desktop = { viewport: { width: 1440, height: 900 } };
const phone = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
try {
  await run('desktop, main page', desktop, '/', false);
  await run('desktop, project page', desktop, '/work/muksb/', false);
  await run('phone menu, main page', phone, '/', true);
  await run('phone menu, project page', phone, '/work/llamalens/', true);
  await run('reduced motion', { ...desktop, reducedMotion: 'reduce' }, '/', false);
  await run('no JavaScript, 1024px', { viewport: { width: 1024, height: 800 }, javaScriptEnabled: false }, '/work/sentimentiq/', false);

  // Reduced motion: the jump is instant, so the heading is in place straight after the click.
  const ctx = await browser.newContext({ ...desktop, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(origin + '/');
  await page.locator('.header__links a', { hasText: 'About' }).click();
  await page.waitForTimeout(30);
  report(goodLanding(await landing(page, 'about')), 'reduced motion: About is reached at once, without smooth scrolling');
  await ctx.close();
} finally {
  await browser.close();
  server?.close();
}
console.log(failures ? `\n${failures} check(s) failed` : '\nAll navigation checks passed');
process.exit(failures ? 1 : 0);
