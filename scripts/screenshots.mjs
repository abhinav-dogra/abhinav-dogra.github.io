// Screenshots of the built site in both themes.
// Usage: npm run build && node scripts/screenshots.mjs [path] [widths, comma separated] [--full]
import { chromium } from 'playwright-core';
import { existsSync, mkdirSync } from 'node:fs';
import { serve } from './serve.mjs';

const path = process.argv[2] ?? '/';
const widths = (process.argv[3] ?? '1440,390').split(',').map(Number);
const full = process.argv.includes('--full');
mkdirSync('shots', { recursive: true });

const executablePath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((p) => p && existsSync(p));

const { server, url } = await serve();
const browser = await chromium.launch({ executablePath });
const slug = path.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home';
try {
  for (const colorScheme of ['light', 'dark']) {
    for (const width of widths) {
      const phone = width < 768;
      const ctx = await browser.newContext({
        viewport: { width, height: phone ? 844 : width >= 1280 ? 900 : 1024 },
        deviceScaleFactor: phone ? 2 : 1,
        isMobile: phone,
        hasTouch: phone,
        colorScheme,
        reducedMotion: 'reduce',
      });
      const page = await ctx.newPage();
      await page.goto(url + path, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      if (full) {
        // Scroll through once so lazy images load before a full-page shot.
        for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 600) {
          await page.evaluate((top) => window.scrollTo(0, top), y);
          await page.waitForTimeout(60);
        }
        await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
        await page.evaluate(() =>
          Promise.race([
            Promise.all([...document.images].map((i) => i.decode().catch(() => {}))),
            new Promise((r) => setTimeout(r, 5000)),
          ]),
        );
        await page.evaluate(() => window.scrollTo(0, 0));
      }
      const file = `shots/${slug}-${width}-${colorScheme}${full ? '-full' : ''}.png`;
      await page.screenshot({ path: file, fullPage: full });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      console.log(`${file}  overflow ${overflow}px`);
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
