// Checks every internal link and #anchor in dist/. Run after a build: node scripts/check-links.mjs
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { BASE } from '../site.config.mjs';

const base = BASE.endsWith('/') ? BASE : `${BASE}/`;
const pages = [];
const walk = (d) => readdirSync(d).forEach((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : f.endsWith('.html') && pages.push(join(d, f))));
walk('dist');

const fileFor = (path) => {
  const rel = path.slice(base.length);
  const p = join('dist', rel);
  if (existsSync(p) && statSync(p).isFile()) return p;
  if (existsSync(join(p, 'index.html'))) return join(p, 'index.html');
  return null;
};
const idsIn = (file) => new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

let bad = 0;
let count = 0;
const external = new Set();
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const pagePath = base + page.slice(5).replace(/\\/g, '/').replace(/index\.html$/, '');
  for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
    if (/^(mailto:|https?:)/.test(href)) {
      if (href.startsWith('http')) external.add(href);
      continue;
    }
    count++;
    const [path, hash] = href.split('#');
    const target = path ? fileFor(path) : page;
    if (!target) { console.log(`BROKEN  ${pagePath} -> ${href}`); bad++; continue; }
    if (hash && target.endsWith('.html') && !idsIn(target).has(hash)) { console.log(`NO ANCHOR  ${pagePath} -> ${href}`); bad++; }
  }
}
console.log(`${count} internal links in ${pages.length} pages, ${bad} broken`);
console.log(`external links (${external.size}):\n  ${[...external].sort().join('\n  ')}`);
process.exit(bad ? 1 : 0);
