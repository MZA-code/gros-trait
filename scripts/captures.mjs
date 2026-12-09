/**
 * Captures d'écran du README (docs/captures/), prises dans Chrome sur le site construit (dist/).
 *
 *   npm run build && npm run captures
 *
 * Chrome est cherché aux emplacements habituels ; sinon, indiquer son chemin dans CHROME_PATH.
 */
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { serve } from './serve.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'docs', 'captures');

const CHROMES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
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

// [fichier, page, largeur, hauteur, défilement]
const SHOTS = [
  ['accueil.png', '/', 1280, 800, 0],
  ['catalogue.png', '/', 1280, 800, 640],
  ['emoji.png', '/emoji/chat/', 1280, 800, 0],
  ['exemples.png', '/exemples/', 1280, 1000, 0],
  ['agents.png', '/agents/', 1280, 800, 0],
  ['mobile.png', '/', 390, 800, 0],
];

mkdirSync(OUT, { recursive: true });
const { server, url } = await serve(0);
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
try {
  const page = await browser.newPage();
  await page.emulateMediaFeatures([
    { name: 'prefers-color-scheme', value: 'light' },
    { name: 'prefers-reduced-motion', value: 'reduce' },
  ]);
  for (const [file, path, width, height, y] of SHOTS) {
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await page.goto(url + path, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    if (y) await page.evaluate((top) => window.scrollTo(0, top), y);
    await new Promise((r) => setTimeout(r, 300));
    await page.screenshot({ path: join(OUT, file) });
  }
  console.log(`${SHOTS.length} captures → docs/captures/`);
} finally {
  await browser.close();
  server.close();
}
