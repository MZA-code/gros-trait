/**
 * Contrôle du site construit (dist/) avant la mise en ligne : chaque page a ses métadonnées,
 * tous les liens internes mènent quelque part, le sitemap et la bibliothèque sont complets,
 * et aucune ressource n'est chargée depuis un autre site.
 *
 *   npm run verify        (= check + build + ce contrôle)
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import site from '../src/site.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const errs = [];
const fail = (m) => errs.push(m);

if (!existsSync(DIST)) {
  console.error('dist/ n’existe pas : lancer npm run build.');
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(DIST);
const pub = (f) => '/' + relative(DIST, f).split(sep).join('/').replace(/index\.html$/, '');
const exists = (url) => {
  const clean = decodeURIComponent(url.split(/[?#]/)[0]);
  const p = join(DIST, clean);
  if (!p.startsWith(DIST)) return false;
  if (existsSync(p) && statSync(p).isFile()) return true;
  return existsSync(join(p, 'index.html'));
};

// Les pages
const html = files.filter((f) => f.endsWith('.html'));
const titles = new Map();
for (const f of html) {
  const s = readFileSync(f, 'utf8');
  const path = pub(f);
  const is404 = path === '/404.html';
  const at = (m) => `${path} : ${m}`;
  if (!s.startsWith('<!DOCTYPE html>')) fail(at('doctype manquant'));
  if (!/<html lang="fr">/.test(s)) fail(at('langue absente'));
  const title = (s.match(/<title>([^<]*)<\/title>/) || [])[1];
  if (!title) fail(at('titre absent'));
  else if (titles.has(title)) fail(at(`même titre que ${titles.get(title)}`));
  else titles.set(title, path);
  const desc = (s.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!desc || desc.length < 50) fail(at('description absente ou trop courte'));
  else if (desc.length > 300) fail(at(`description trop longue (${desc.length})`));
  if ((s.match(/<h1[\s>]/g) || []).length !== 1) fail(at('il faut exactement un h1'));
  if (!s.includes('id="contenu"') || !s.includes('href="#contenu"')) fail(at('lien d’évitement manquant'));
  const canon = (s.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  if (is404) {
    if (canon) fail(at('la page 404 ne doit pas avoir d’adresse canonique'));
    if (!s.includes('noindex')) fail(at('la page 404 doit être en noindex'));
  } else if (canon !== site.url + path) fail(at(`adresse canonique ${canon} au lieu de ${site.url + path}`));
  const og = (s.match(/<meta property="og:image" content="([^"]*)"/) || [])[1];
  if (!og || !og.startsWith(site.url) || !exists(og.slice(site.url.length))) fail(at(`image de partage introuvable : ${og}`));
  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const j = JSON.parse(m[1]);
      for (const u of JSON.stringify(j).match(/https:\/\/[^"]+/g) || []) {
        if (u.startsWith(site.url) && !u.includes('{') && !exists(new URL(u).pathname)) fail(at(`JSON-LD : ${u} introuvable`));
      }
    } catch (e) {
      fail(at(`JSON-LD illisible (${e.message})`));
    }
  }
  for (const m of s.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (u.startsWith('#') || u.startsWith('mailto:')) continue;
    if (u.startsWith('/')) {
      if (!exists(u)) fail(at(`lien cassé : ${u}`));
    } else if (!/^https?:/.test(u)) fail(at(`lien relatif (à éviter) : ${u}`));
  }
  // Ressources chargées par la page (scripts, images, styles, polices) : toutes servies par le site.
  for (const m of s.matchAll(/<(?:script|img|source|iframe)[^>]*\ssrc="(https?:[^"]+)"|<link(?=[^>]*rel="(?:stylesheet|preload|icon|apple-touch-icon|modulepreload)")[^>]*href="(https?:[^"]+)"/g)) {
    fail(at(`ressource chargée depuis un autre site : ${m[1] || m[2]}`));
  }
  if (/fonts\.googleapis|fonts\.gstatic|googletagmanager|google-analytics/.test(s)) fail(at('appel à un service Google'));
}

// Sitemap
const sm = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const l of locs) if (!l.startsWith(site.url) || !exists(l.slice(site.url.length))) fail(`sitemap : ${l} introuvable`);
if (locs.length !== html.length - 1) fail(`sitemap : ${locs.length} adresses pour ${html.length - 1} pages`);

// Fichiers attendus
for (const f of ['robots.txt', 'llms.txt', 'llms-full.txt', '.htaccess', 'favicon.svg', 'apple-touch-icon.png', 'icons.json', 'sprite.svg', 'gros-trait.js', 'site.css', 'site.js']) {
  if (!existsSync(join(DIST, f))) fail(`fichier manquant : ${f}`);
}
if (!readFileSync(join(DIST, 'robots.txt'), 'utf8').includes(`${site.url}/sitemap.xml`)) fail('robots.txt : sitemap absent');

// Bibliothèque : le site sert la même que le dépôt
const icons = JSON.parse(readFileSync(join(DIST, 'icons.json'), 'utf8'));
for (const d of ['svg', 'svg-net']) {
  const n = readdirSync(join(DIST, d)).filter((f) => f.endsWith('.svg')).length;
  if (n !== icons.length) fail(`${d}/ : ${n} fichiers pour ${icons.length} emojis`);
}
for (const f of ['gros-trait.js', 'icons.json', 'sprite.svg']) {
  if (readFileSync(join(DIST, f), 'utf8') !== readFileSync(join(ROOT, f), 'utf8')) fail(`${f} : la copie du site diffère de celle du dépôt (relancer npm run build)`);
}
for (const i of icons) if (!exists(`/emoji/${i.slug}/`)) fail(`page manquante pour ${i.slug}`);

if (errs.length) {
  console.error(`${errs.length} problème(s) dans dist/ :\n- ` + errs.slice(0, 60).join('\n- '));
  process.exit(1);
}
console.log(`dist/ : ${html.length} pages, ${files.length} fichiers, ${locs.length} adresses dans le sitemap — tout est en ordre.`);
