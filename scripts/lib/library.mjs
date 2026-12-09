/**
 * Génère la bibliothèque à la racine du dépôt : gros-trait.js, icons.json, svg/, svg-net/, sprite.svg.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';

/** Le code de gros-trait.js pour ces dessins. */
export function libraryCode(root, { icons, families }, { version, url }) {
  const tpl = readFileSync(join(root, 'src', 'gros-trait.template.js'), 'utf8');
  const cats = Object.fromEntries(families.map((f) => [f.id, f.name]));
  const data = icons.map((i) => ({ slug: i.slug, name: i.name, cat: i.cat, bg: i.bg, tags: i.tags, parts: i.parts }));
  return tpl
    .replaceAll('{{VERSION}}', version)
    .replaceAll('{{URL}}', url)
    .replace('{{CATS}}', JSON.stringify(cats))
    .replace('{{DATA}}', JSON.stringify(data));
}

/** Exécute gros-trait.js hors navigateur et renvoie son API (toSvg, expand…). */
export function evalLibrary(code) {
  const sandbox = { module: { exports: {} }, console };
  vm.runInNewContext(code, sandbox, { filename: 'gros-trait.js' });
  return sandbox.module.exports;
}

function writeDir(dir, files) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  for (const [name, content] of files) writeFileSync(join(dir, name), content);
}

/** Écrit tous les fichiers de la bibliothèque dans outDir. Renvoie l'API évaluée. */
export function writeLibrary(outDir, set, meta) {
  const code = libraryCode(meta.root, set, meta);
  const GT = evalLibrary(code);
  writeFileSync(join(outDir, 'gros-trait.js'), code);

  const catName = Object.fromEntries(set.families.map((f) => [f.id, f.name]));
  const json = set.icons.map((i) => ({
    slug: i.slug,
    nom: i.name,
    categorie: i.cat,
    categorieNom: catName[i.cat],
    motsCles: i.tags,
    fond: i.bg,
    fichier: `svg/${i.slug}.svg`,
    fichierNet: `svg-net/${i.slug}.svg`,
  }));
  writeFileSync(join(outDir, 'icons.json'), JSON.stringify(json, null, 2) + '\n');

  writeDir(join(outDir, 'svg'), set.icons.map((i) => [i.slug + '.svg', GT.toSvg(i.slug, { tremble: true }) + '\n']));
  writeDir(join(outDir, 'svg-net'), set.icons.map((i) => [i.slug + '.svg', GT.toSvg(i.slug, { tremble: false }) + '\n']));

  const symbols = set.icons.map((i) => {
    const inner = GT.toSvg(i.slug, { tremble: false }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    return `<symbol id="gt-${i.slug}" viewBox="0 0 100 100">${inner}</symbol>`;
  });
  writeFileSync(join(outDir, 'sprite.svg'), `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols.join('\n')}\n</svg>\n`);
  return { GT, code };
}

/** Liste des fichiers .svg d'un dossier (pour les contrôles). */
export function listSvg(dir) {
  try {
    return readdirSync(dir).filter((f) => f.endsWith('.svg'));
  } catch {
    return [];
  }
}
