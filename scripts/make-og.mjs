// Draws public/og.png (1200x630): the name in Geist over the woven social-share picture
// (scripts/assets/social-share.jpg), faded so the words read first. Run: node scripts/make-og.mjs
import { chromium } from 'playwright-core';
import { existsSync, readFileSync } from 'node:fs';

const font = `data:font/woff2;base64,${readFileSync('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2').toString('base64')}`;
// Read the name and statement from the data file, so the image never drifts from the site.
const src = readFileSync('src/data/profile.ts', 'utf8');
const name = src.match(/name: '([^']+)'/)[1];
const statement = src.match(/statement:\s*'([^']+)'/)[1];
const bgFile = 'scripts/assets/social-share.jpg';
const bg = existsSync(bgFile) ? `url(data:image/jpeg;base64,${readFileSync(bgFile).toString('base64')})` : 'none';

const html = `<!doctype html><html><head><style>
@font-face { font-family: Geist; src: url('${font}') format('woff2'); font-weight: 100 900; }
html, body { margin: 0; width: 1200px; height: 630px; background: #1b1d33; color: #fbf7f2; font-family: Geist; }
body { background-image: linear-gradient(to top, rgba(22,23,42,0.92) 0%, rgba(22,23,42,0.55) 45%, rgba(22,23,42,0.35) 100%), ${bg}; background-size: cover; background-position: center; }
main { box-sizing: border-box; height: 100%; padding: 88px 96px; display: flex; flex-direction: column; justify-content: flex-end; }
h1 { margin: 0 0 28px; font-size: 128px; font-weight: 500; letter-spacing: -0.045em; line-height: 1; }
p { margin: 0; font-size: 34px; line-height: 1.3; letter-spacing: -0.01em; color: #e4e1ec; max-width: 24em; }
</style></head><body><main><h1>${name}</h1><p>${statement}</p></main></body></html>`;

const executablePath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og.png' });
await browser.close();
console.log('wrote public/og.png');
