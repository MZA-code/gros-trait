/**
 * Contrôle des dessins : validité des données, et tenue au gros trait.
 *
 * Pour chaque emoji, on compare la couleur visible au trait très fin (2) et au trait le plus épais (12) :
 * si le trait mange trop de couleur, le dessin devient une tache noire. On vérifie aussi
 * qu'aucun dessin ne touche le bord de la grille (il serait coupé dans les fichiers SVG).
 *
 *   npm run check
 *   npm run check -- --detail      → affiche tous les scores
 */
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadIcons } from './lib/icons.mjs';
import { libraryCode, evalLibrary } from './lib/library.mjs';
import { measure } from './lib/raster.mjs';
import { transformPath } from './lib/path.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const detail = process.argv.includes('--detail');

/** Seuils : part minimale de la couleur gardée au trait de 8 et au trait de 12. */
export const MIN_KEEP_8 = 0.48;
export const MIN_KEEP_12 = 0.27;

let set;
try {
  set = await loadIcons();
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
const GT = evalLibrary(libraryCode(ROOT, set, { version: 'check', url: '' }));
const problems = [];

/** Cherche le zoom (vers le centre) qui ramène le dessin dans la grille au trait de 12. */
function suggestZoom(ic) {
  for (let z = 0.97; z >= 0.8; z -= 0.03) {
    const parts = ic.parts.map((p) => [p[0], transformPath(p[1], z), ...p.slice(2)]);
    if (measure(GT, { ...ic, parts }, 12, { edgeOnly: true }).edge === 0) return `Essayer « zoom: ${z.toFixed(2)} » (ou multiplier le zoom actuel).`;
  }
  return 'Le dessin est trop grand : le redessiner plus petit.';
}
const rows = [];
for (const ic of set.icons) {
  const m8 = measure(GT, ic, 8);
  const m12 = measure(GT, ic, 12);
  rows.push([ic.slug, m8.keep, m12.keep, m12.edge]);
  if (m8.keep < MIN_KEEP_8) problems.push(`${ic.slug} : au trait de 8, il ne reste que ${Math.round(m8.keep * 100)} % de la couleur (minimum ${Math.round(MIN_KEEP_8 * 100)} %)`);
  if (m12.keep < MIN_KEEP_12) problems.push(`${ic.slug} : au trait de 12, il ne reste que ${Math.round(m12.keep * 100)} % de la couleur (minimum ${Math.round(MIN_KEEP_12 * 100)} %)`);
  if (m12.edge > 0) problems.push(`${ic.slug} : au trait de 12, le dessin touche le bord de la grille (${m12.edge} px) : il serait coupé. ${suggestZoom(ic)}`);
}
if (detail) {
  rows.sort((a, b) => a[2] - b[2]);
  for (const [s, k8, k12, e] of rows) console.log(s.padEnd(20), 'trait 8 :', (k8 * 100).toFixed(0).padStart(3), '%   trait 12 :', (k12 * 100).toFixed(0).padStart(3), '%', e ? `   bord : ${e} px` : '');
}
const counts = set.families.map((f) => `${f.name} ${set.icons.filter((i) => i.cat === f.id).length}`).join(' · ');
console.log(`${set.icons.length} emojis — ${counts}`);
if (problems.length) {
  console.error(`\n${problems.length} problème(s) :\n- ` + problems.join('\n- '));
  process.exit(1);
}
console.log('Tous les dessins tiennent le gros trait.');
