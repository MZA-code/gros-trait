/**
 * Chargement et validation des dessins de src/icons/.
 * Toute erreur arrête le build avec un message qui dit quoi corriger.
 */
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import families from '../../src/families.mjs';
import { FONDS, PALETTE } from '../../src/palette.mjs';
import { transformPath } from './path.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const KINDS = {
  f: 'color', // forme pleine cernée d'encre
  fe: 'color', // idem, règle de remplissage evenodd (formes trouées)
  l: 'none', // trait d'encre
  h: 'none', // reflet blanc
  i: 'none', // forme pleine d'encre, sans contour (yeux, points)
  w: 'none', // forme pleine blanche, sans contour
  c: 'color', // forme pleine de couleur, sans contour
  k: 'color', // trait de couleur
  o: 'color', // tube : trait de couleur cerné d'encre (tiges, anses)
};
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const PATH = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]+$/;

export async function loadIcons({ strict = true } = {}) {
  const errors = [];
  const warnings = [];
  const files = readdirSync(join(ROOT, 'src', 'icons')).filter((f) => f.endsWith('.mjs'));
  const ids = families.map((f) => f.id);
  for (const f of files) {
    if (!ids.includes(f.replace(/\.mjs$/, ''))) errors.push(`src/icons/${f} : aucune famille « ${f.replace(/\.mjs$/, '')} » dans src/families.mjs`);
  }
  const icons = [];
  const seen = new Map();
  for (const fam of families) {
    const file = join(ROOT, 'src', 'icons', fam.id + '.mjs');
    let list;
    try {
      list = (await import(pathToFileURL(file).href)).default;
    } catch (e) {
      errors.push(`src/icons/${fam.id}.mjs : impossible de le lire (${e.message})`);
      continue;
    }
    list.forEach((ic, k) => {
      const where = `src/icons/${fam.id}.mjs, dessin n° ${k + 1}${ic && ic.slug ? ` (${ic.slug})` : ''}`;
      if (!ic || typeof ic !== 'object') return errors.push(`${where} : ce n'est pas un objet`);
      if (!SLUG.test(ic.slug || '')) errors.push(`${where} : slug invalide (minuscules, chiffres et tirets)`);
      if (seen.has(ic.slug)) errors.push(`${where} : slug déjà utilisé dans ${seen.get(ic.slug)}`);
      seen.set(ic.slug, `src/icons/${fam.id}.mjs`);
      if (!ic.name || typeof ic.name !== 'string') errors.push(`${where} : nom manquant`);
      if (!FONDS.includes(ic.bg)) errors.push(`${where} : fond « ${ic.bg} » hors des 5 couleurs`);
      if (!Array.isArray(ic.tags) || ic.tags.length < 2) (strict ? errors : warnings).push(`${where} : il faut au moins 2 mots-clés (tags)`);
      else ic.tags.forEach((t) => { if (typeof t !== 'string' || t !== t.toLowerCase() || !t.trim()) errors.push(`${where} : mot-clé « ${t} » invalide (en minuscules)`); });
      if (!Array.isArray(ic.parts) || !ic.parts.length) return errors.push(`${where} : aucune pièce (parts)`);
      ic.parts.forEach((p, j) => {
        const pw = `${where}, pièce ${j + 1}`;
        if (!Array.isArray(p) || !(p[0] in KINDS)) return errors.push(`${pw} : type inconnu « ${p && p[0]} » (${Object.keys(KINDS).join(', ')})`);
        if (typeof p[1] !== 'string' || !PATH.test(p[1])) errors.push(`${pw} : tracé invalide`);
        if (KINDS[p[0]] === 'color' && !PALETTE.includes(p[2])) errors.push(`${pw} : couleur « ${p[2]} » hors palette`);
        if (KINDS[p[0]] === 'none' && p.length > 2) errors.push(`${pw} : le type « ${p[0]} » ne prend pas de couleur`);
        if (p[0] === 'o' && p.length > 3 && !(p[3] > 0)) errors.push(`${pw} : largeur du tube invalide`);
      });
      // zoom (vers le centre) et decale [dx, dy] : recadrage d'un dessin, appliqué à toutes ses pièces.
      let parts = ic.parts;
      if (ic.zoom != null || ic.decale != null) {
        const z = ic.zoom ?? 1;
        const [dx, dy] = ic.decale ?? [0, 0];
        if (!(z > 0.5 && z <= 1.2)) errors.push(`${where} : zoom invalide (entre 0.5 et 1.2)`);
        try {
          parts = parts.map((p) => [p[0], transformPath(p[1], z, dx, dy), ...p.slice(2)]);
        } catch (e) {
          errors.push(`${where} : ${e.message}`);
        }
      }
      icons.push({ slug: ic.slug, name: ic.name, cat: fam.id, bg: ic.bg, tags: ic.tags, parts });
    });
  }
  if (errors.length) {
    const e = new Error('Dessins invalides :\n- ' + errors.join('\n- '));
    e.list = errors;
    throw e;
  }
  return { icons, families, warnings };
}
