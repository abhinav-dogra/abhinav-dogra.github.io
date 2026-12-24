// Minimal static server for dist/, honouring the configured base path. Used by the check scripts.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { BASE } from '../site.config.mjs';

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2',
  '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json', '.pdf': 'application/pdf', '.ico': 'image/x-icon',
};

export function serve(port = 4329, root = 'dist') {
  const base = BASE.endsWith('/') ? BASE : `${BASE}/`;
  const server = createServer(async (req, res) => {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (!path.startsWith(base)) return res.writeHead(404).end('not found');
    path = join(root, path.slice(base.length));
    try {
      if ((await stat(path)).isDirectory()) path = join(path, 'index.html');
    } catch {
      if (!extname(path)) path += '.html';
    }
    try {
      const body = await readFile(path);
      res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' }).end(body);
    } catch {
      const notFound = await readFile(join(root, '404.html')).catch(() => 'not found');
      res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' }).end(notFound);
    }
  });
  return new Promise((resolve) => server.listen(port, () => resolve({ server, url: `http://localhost:${port}${base.replace(/\/$/, '')}` })));
}
