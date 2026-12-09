/**
 * Contrôle d'accessibilité du site construit (dist/) avec axe-core, dans Chrome :
 * pages types, en thème clair et sombre, plus un contrôle de débordement à 320 px de large.
 *
 *   npm run build && npm run a11y
 *   npm run a11y -- --captures      → enregistre aussi des captures dans planches/captures/
 *
 * Chrome est cherché aux emplacements habituels ; sinon, indiquer son chemin dans CHROME_PATH.
 */
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { serve } from './serve.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const captures = process.argv.includes('--captures');
const require = createRequire(import.meta.url);
const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const CHROMES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);
const executablePath = CHROMES.find((p) => existsSync(p));
if (!executablePath) {
  console.error('Chrome introuvable : indiquer son chemin dans la variable CHROME_PATH.');
  process.exit(1);
}
if (!existsSync(join(ROOT, 'dist', 'index.html'))) {
  console.error('Le site n’est pas construit : lancer d’abord npm run build.');
  process.exit(1);
}

const PAGES = ['/', '/famille/animaux/', '/emoji/chat/', '/emoji/chapeau-de-sorciere/', '/exemples/', '/agents/', '/mentions-legales/', '/confidentialite/', '/accessibilite/', '/page-qui-n-existe-pas'];
const { server, url } = await serve(0);
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
let fautes = 0;
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()); });
  for (const path of PAGES) {
    for (const theme of ['light', 'dark']) {
      await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }]);
      await page.setViewport({ width: 1280, height: 900 });
      errors.length = 0;
      await page.goto(url + path, { waitUntil: 'networkidle0' });
      await page.evaluate(AXE);
      const res = await page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }));
      const label = `${path} (${theme === 'light' ? 'clair' : 'sombre'})`;
      for (const v of res.violations) {
        fautes++;
        console.log(`✗ ${label} — ${v.id} : ${v.help} (${v.nodes.length})`);
        for (const n of v.nodes.slice(0, 3)) console.log(`    ${n.target.join(' ')} — ${n.failureSummary.split('\n').slice(1, 2).join('').trim()}`);
      }
      for (const e of errors) {
        if (path.includes('n-existe-pas') && /status of 404/.test(e)) continue; // la page 404 elle-même
        fautes++;
        console.log(`✗ ${label} — erreur dans la console : ${e}`);
      }
      if (captures) {
        mkdirSync(join(ROOT, 'planches', 'captures'), { recursive: true });
        const name = (path.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'accueil') + '-' + theme;
        await page.screenshot({ path: join(ROOT, 'planches', 'captures', name + '.png') });
      }
      // Petit écran : rien ne doit dépasser en largeur.
      if (theme === 'light') {
        await page.setViewport({ width: 320, height: 800 });
        const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (over > 0) {
          fautes++;
          console.log(`✗ ${path} — à 320 px de large, la page déborde de ${over} px`);
        }
        if (captures) {
          const name = (path.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'accueil') + '-320';
          await page.screenshot({ path: join(ROOT, 'planches', 'captures', name + '.png'), fullPage: false });
        }
      }
    }
  }
  // Les fonctions du script : recherche (champ et adresse ?q=), réglage du trait.
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto(url + '/', { waitUntil: 'networkidle0' });
  await page.type('#q', 'grenouille');
  const vus = await page.$$eval('#grid > li', (lis) => lis.filter((li) => !li.hidden).length);
  if (vus !== 1) { fautes++; console.log(`✗ recherche « grenouille » : ${vus} résultats au lieu de 1`); }
  await page.goto(url + '/?q=coeur', { waitUntil: 'networkidle0' });
  const coeurs = await page.$$eval('#grid > li', (lis) => lis.filter((li) => !li.hidden).length);
  if (!(coeurs >= 2 && coeurs < 40)) { fautes++; console.log(`✗ recherche par l’adresse ?q=coeur : ${coeurs} résultats`); }
  await page.goto(url + '/emoji/chat/', { waitUntil: 'networkidle0' });
  await page.$eval('#trait', (r) => { r.value = '11'; r.dispatchEvent(new Event('input')); });
  const trait = await page.$eval('.big gt-emoji', (g) => g.getAttribute('trait'));
  if (trait !== '11') { fautes++; console.log('✗ le réglage du trait ne s’applique pas au grand dessin'); }
  const rendu = await page.$eval('.big gt-emoji', (g) => !!g.querySelector('svg path'));
  if (!rendu) { fautes++; console.log('✗ le composant <gt-emoji> ne dessine pas'); }
} finally {
  await browser.close();
  server.close();
}
if (fautes) {
  console.error(`\n${fautes} problème(s) d’accessibilité.`);
  process.exit(1);
}
console.log(`Accessibilité : ${PAGES.length} pages × 2 thèmes, aucune erreur axe-core, rien ne déborde à 320 px.`);
