/**
 * Recadrage automatique : pour chaque dessin qui touche le bord au trait de 12,
 * calcule le zoom qui le ramène dans la grille et l'écrit dans src/icons/<famille>.mjs.
 *
 *   node scripts/marges.mjs            → applique
 *   node scripts/marges.mjs --essai    → affiche seulement
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadIcons } from './lib/icons.mjs';
import { libraryCode, evalLibrary } from './lib/library.mjs';
import { measure } from './lib/raster.mjs';
import { transformPath } from './lib/path.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const essai = process.argv.includes('--essai');
const set = await loadIcons({ strict: false });
const GT = evalLibrary(libraryCode(ROOT, set, { version: 'marges', url: '' }));
const sources = {};
for (const ic of set.icons) {
  if (measure(GT, ic, 12, { edgeOnly: true }).edge === 0) continue;
  let z = 1;
  for (; z > 0.7; z -= 0.01) {
    const parts = ic.parts.map((p) => [p[0], transformPath(p[1], z), ...p.slice(2)]);
    if (measure(GT, { ...ic, parts }, 12, { edgeOnly: true }).edge === 0) break;
  }
  const file = join(ROOT, 'src', 'icons', ic.cat + '.mjs');
  let s = (sources[file] ??= readFileSync(file, 'utf8'));
  const at = s.indexOf(`slug: '${ic.slug}',`);
  const partsAt = s.indexOf('parts:', at);
  const head = s.slice(at, partsAt);
  const m = head.match(/zoom: ([\d.]+),/);
  const old = m ? Number(m[1]) : 1;
  if (/decale:/.test(head)) console.warn(`${ic.slug} : a un décalage, vérifier à l'œil`);
  const nz = Math.floor(old * z * 100) / 100;
  console.log(`${ic.slug.padEnd(20)} zoom ${old} → ${nz}`);
  const newHead = m ? head.replace(m[0], `zoom: ${nz},`) : head.replace(/(\n\s*)$/, `\n    zoom: ${nz},$1`);
  sources[file] = s.slice(0, at) + newHead + s.slice(partsAt);
}
if (!essai) for (const [f, s] of Object.entries(sources)) writeFileSync(f, s);
