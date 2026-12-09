/**
 * Petit serveur pour relire le site construit (dist/) comme il sera en ligne.
 *
 *   npm run build && npm run dev          → http://localhost:4173
 *   PORT=5000 npm run dev
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

async function file(path) {
  try {
    const s = await stat(path);
    if (s.isDirectory()) return file(join(path, 'index.html'));
    return path;
  } catch {
    return null;
  }
}

/** Démarre le serveur ; renvoie l'adresse (port 0 : un port libre au hasard). */
export function serve(port = 4173) {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    const rel = normalize(decodeURIComponent(url.pathname)).replace(/^([/\\])+/, '');
    const target = join(DIST, rel);
    if (!target.startsWith(DIST)) return res.writeHead(403).end();
    // Comme Apache : un dossier sans barre finale est redirigé vers l'adresse avec barre.
    if (!url.pathname.endsWith('/') && !extname(url.pathname)) {
      const s = await stat(target).catch(() => null);
      if (s && s.isDirectory()) return res.writeHead(301, { Location: url.pathname + '/' + url.search }).end();
    }
    const found = await file(target);
    const path = found || join(DIST, '404.html');
    const body = await readFile(path);
    res.writeHead(found ? 200 : 404, { 'Content-Type': TYPES[extname(path)] || 'application/octet-stream' });
    res.end(body);
  });
  return new Promise((resolve) => server.listen(port, '127.0.0.1', () => resolve({ server, url: `http://127.0.0.1:${server.address().port}` })));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === normalize(process.argv[1])) {
  const { url } = await serve(Number(process.env.PORT) || 4173);
  console.log(`Gros Trait : ${url}  (Ctrl+C pour arrêter)`);
}
