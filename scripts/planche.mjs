/**
 * Planche de contrôle : dessine les emojis côte à côte dans un PNG, pour les relire d'un coup d'œil.
 *
 *   npm run planche                                  → planches/planche-8.png (tout, trait de 8)
 *   npm run planche -- --trait 12                    → au trait le plus épais
 *   npm run planche -- --famille animaux --grand     → une famille, en grand
 *   npm run planche -- --seulement palmier,cle,chat  → quelques emojis
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { loadIcons } from './lib/icons.mjs';
import { libraryCode, evalLibrary } from './lib/library.mjs';
import { sheet } from './lib/raster.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { values: a } = parseArgs({
  options: {
    trait: { type: 'string', default: '8' },
    famille: { type: 'string' },
    seulement: { type: 'string' },
    grand: { type: 'boolean', default: false },
    net: { type: 'boolean', default: false },
    sortie: { type: 'string' },
  },
});
const set = await loadIcons({ strict: false });
const GT = evalLibrary(libraryCode(ROOT, set, { version: 'dev', url: '' }));
let icons = set.icons;
if (a.famille) icons = icons.filter((i) => i.cat === a.famille);
if (a.seulement) {
  const want = a.seulement.split(',').map((s) => s.trim());
  icons = want.map((s) => set.icons.find((i) => i.slug === s)).filter(Boolean);
}
if (!icons.length) {
  console.error('Aucun emoji ne correspond.');
  process.exit(1);
}
const T = parseFloat(a.trait);
const big = a.grand || icons.length <= 12;
const png = sheet(GT, icons, ROOT, { T, cols: big ? 6 : 12, tile: big ? 240 : 130, tremble: !a.net });
const out = a.sortie || join(ROOT, 'planches', `planche-${a.famille || (a.seulement ? 'choix' : 'tout')}-${T}.png`);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, png);
console.log(`${icons.length} emojis → ${out}`);
