/**
 * Fabrication de Gros Trait à partir de src/.
 *
 *   npm run build:lib   → la bibliothèque, à la racine du dépôt : gros-trait.js, icons.json,
 *                         svg/, svg-net/, sprite.svg et apercu.png (pour le README et npm)
 *   npm run build       → la bibliothèque, puis le site complet dans dist/ (à envoyer tel quel
 *                         sur l'hébergement : il contient aussi le .htaccess)
 */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadIcons } from './lib/icons.mjs';
import { writeLibrary } from './lib/library.mjs';
import { placed, render, sheet, TREMBLE_FILTER } from './lib/raster.mjs';
import { agentsJson, esc, htaccess, llms, llmsFull, pages, robots, sitemap } from './lib/site.mjs';
import site from '../src/site.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const libOnly = process.argv.includes('--lib');
const t0 = Date.now();

let set;
try {
  set = await loadIcons();
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
const { version } = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const meta = { root: ROOT, version, url: site.url };

// 1. La bibliothèque, à la racine
const { GT, code } = writeLibrary(ROOT, set, meta);
writeFileSync(join(ROOT, 'apercu.png'), sheet(GT, set.icons, ROOT, { T: 8, cols: 18, tile: 110 }));
console.log(`Bibliothèque : ${set.icons.length} emojis → gros-trait.js (${Math.round(code.length / 1024)} ko), svg/, svg-net/, sprite.svg, icons.json, apercu.png`);
if (libOnly) process.exit(0);

// 2. Le site
rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
writeLibrary(DIST, set, meta);
const write = (rel, content) => {
  const f = join(DIST, rel);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, content);
};

// Polices, servies par le site lui-même
const fonts = {
  'titan-one-400.woff2': '@fontsource/titan-one/files/titan-one-latin-400-normal.woff2',
  'rubik-400.woff2': '@fontsource/rubik/files/rubik-latin-400-normal.woff2',
  'rubik-500.woff2': '@fontsource/rubik/files/rubik-latin-500-normal.woff2',
  'rubik-700.woff2': '@fontsource/rubik/files/rubik-latin-700-normal.woff2',
};
mkdirSync(join(DIST, 'fonts'), { recursive: true });
for (const [to, from] of Object.entries(fonts)) cpSync(join(ROOT, 'node_modules', from), join(DIST, 'fonts', to));
cpSync(join(ROOT, 'assets', 'fonts', 'OFL-Rubik.txt'), join(DIST, 'fonts', 'OFL-Rubik.txt'));
cpSync(join(ROOT, 'assets', 'fonts', 'OFL-TitanOne.txt'), join(DIST, 'fonts', 'OFL-TitanOne.txt'));

// Feuille de style et script ; la version dans l'adresse suit leur contenu (cache long sans risque)
const css = readFileSync(join(ROOT, 'src', 'site', 'site.css'), 'utf8');
const js = readFileSync(join(ROOT, 'src', 'site', 'site.js'), 'utf8');
write('site.css', css);
write('site.js', js);
const hash = createHash('sha256').update(css).update(js).update(code).digest('hex').slice(0, 10);

const count = Object.fromEntries(set.families.map((f) => [f.id, set.icons.filter((i) => i.cat === f.id).length]));
const ctx = {
  icons: set.icons,
  families: set.families,
  famName: Object.fromEntries(set.families.map((f) => [f.id, f.name])),
  count,
  version: hash,
  kb: Math.round(code.length / 1024),
};
const all = pages(ctx);
for (const [file, html] of all) write(file, html);

// Icônes d'onglet
const logo = set.icons.find((i) => i.slug === site.logo);
write('favicon.svg', GT.toSvg(logo.slug, { tremble: false }) + '\n');
const touch = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"><rect width="180" height="180" fill="${logo.bg}"/><defs>${TREMBLE_FILTER}</defs>${placed(GT, logo, 20, 20, 140, 8, false)}</svg>`;
write('apple-touch-icon.png', render(touch, ROOT));

// Images de partage (1200 × 630)
const W = 1200;
const H = 630;
const titre = (text, x, y, size, fill = '#FFC93C') =>
  `<text x="${x}" y="${y}" font-family="Titan One" font-size="${size}" fill="${fill}" stroke="#161616" stroke-width="${Math.round(size * 0.16)}" stroke-linejoin="round" paint-order="stroke fill">${esc(text)}</text>`;
const sous = (text, x, y, size = 34) => `<text x="${x}" y="${y}" font-family="Rubik" font-weight="500" font-size="${size}" fill="#161616">${esc(text)}</text>`;
const og = (body, bg = '#FFF6E8') => render(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${TREMBLE_FILTER}</defs><rect width="${W}" height="${H}" fill="${bg}"/>${body}</svg>`, ROOT);
const vignette = (ic, x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * 0.16}" fill="${ic.bg}" stroke="#161616" stroke-width="10"/>${placed(GT, ic, x + s * 0.1, y + s * 0.1, s * 0.8)}`;
const pick = (slugs) => slugs.map((s) => set.icons.find((i) => i.slug === s)).filter(Boolean);

let accueil = titre('GROS TRAIT', 70, 170, 120) + sous(`${set.icons.length} emojis SVG gratuits, au gros trait`, 74, 240, 40);
pick(['chat', 'coeur', 'pizza', 'fusee', 'soleil', 'grenouille', 'avion', 'football', 'licorne', 'cactus']).forEach((ic, k) => {
  accueil += vignette(ic, 70 + (k % 5) * 216, 300 + Math.floor(k / 5) * 160, 140);
});
write('og/accueil.png', og(accueil));
for (const f of set.families) {
  const list = set.icons.filter((i) => i.cat === f.id);
  let body = titre(f.name, 70, 160, f.name.length > 16 ? 84 : 104) + sous(`${list.length} emojis SVG gratuits · ${site.nom}`, 74, 230, 38);
  list.slice(0, 10).forEach((ic, k) => {
    body += vignette(ic, 70 + (k % 5) * 216, 290 + Math.floor(k / 5) * 160, 140);
  });
  write(`og/famille-${f.id}.png`, og(body));
}
/** Coupe un nom en lignes qui tiennent dans la largeur (Titan One : ~0,7 × la taille par lettre). */
function lignes(text, width) {
  for (let size = 100; size >= 48; size -= 4) {
    const max = Math.floor(width / (size * 0.7));
    const out = [];
    for (const w of text.split(' ')) {
      if (out.length && (out[out.length - 1] + ' ' + w).length <= max) out[out.length - 1] += ' ' + w;
      else out.push(w);
    }
    if (out.length <= 3 && out.every((l) => l.length <= max)) return { size, out };
  }
  return { size: 48, out: [text] };
}
for (const ic of set.icons) {
  const { size, out } = lignes(ic.name, 540);
  const top = 300 - (out.length - 1) * size * 0.55;
  const nom = out.map((l, k) => titre(l, 610, top + k * size * 1.1, size)).join('');
  const y = top + (out.length - 1) * size * 1.1;
  const body = vignette(ic, 70, 75, 480) + nom + sous('Emoji SVG gratuit', 614, y + 80, 38) + sous(`${site.nom} · ${site.domaine}`, 614, y + 135, 30);
  write(`og/${ic.slug}.png`, og(body));
}

// Fichiers pour les robots et l'hébergement
const today = new Date().toISOString().slice(0, 10);
write('robots.txt', robots());
write('sitemap.xml', sitemap(all.map((p) => p[2]).filter(Boolean), today));
write('llms.txt', llms(ctx));
write('llms-full.txt', llmsFull(ctx));
write('agents.json', agentsJson(ctx));
write('.htaccess', htaccess());

console.log(`Site : ${all.length} pages, ${set.icons.length + set.families.length + 1} images de partage → dist/ (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
