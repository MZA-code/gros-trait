/**
 * Rendu PNG avec resvg (WebAssembly natif, sans navigateur) : planches, aperçu, images de partage.
 */
import { Resvg } from '@resvg/resvg-js';
import { join } from 'node:path';

export function svgPaths(GT, parts, T) {
  return GT.expand(parts, T)
    .map((p) => `<path d="${p.d}" fill="${p.fill}"${p.rule ? ` fill-rule="${p.rule}"` : ''}${p.stroke ? ` stroke="${p.stroke}" stroke-width="${p.sw}"` : ''}/>`)
    .join('');
}

export const TREMBLE_FILTER = '<filter id="tr" filterUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="140"><feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2"/></filter>';

/** Un dessin dans un groupe, placé en (x, y) à la taille s (pixels). */
export function placed(GT, ic, x, y, s, T = 8, tremble = true) {
  return `<g transform="translate(${x} ${y}) scale(${s / 100})"><g${tremble ? ' filter="url(#tr)"' : ''} stroke-linecap="round" stroke-linejoin="round">${svgPaths(GT, ic.parts, T)}</g></g>`;
}

export function render(svg, root, { width } = {}) {
  const fonts = root ? [join(root, 'assets', 'fonts', 'TitanOne-Regular.ttf'), join(root, 'assets', 'fonts', 'Rubik.ttf')] : [];
  const opts = { font: { fontFiles: fonts, loadSystemFonts: false, defaultFontFamily: 'Rubik' } };
  if (width) opts.fitTo = { mode: 'width', value: width };
  return new Resvg(svg, opts).render().asPng();
}

/** Planche de contrôle : tous les dessins demandés, sur leur fond, avec leur nom. */
export function sheet(GT, icons, root, { T = 8, cols = 12, tile = 130, tremble = true } = {}) {
  const rows = Math.ceil(icons.length / cols);
  const W = cols * tile;
  const H = rows * tile;
  let body = `<rect width="${W}" height="${H}" fill="#FFF6E8"/><defs>${TREMBLE_FILTER}</defs>`;
  icons.forEach((ic, k) => {
    const x = (k % cols) * tile;
    const y = Math.floor(k / cols) * tile;
    const s = tile - 30;
    body += `<rect x="${x + 3}" y="${y + 3}" width="${tile - 6}" height="${tile - 6}" rx="10" fill="${ic.bg}"/>`;
    body += placed(GT, ic, x + 15, y + 4, s, T, tremble);
    body += `<text x="${x + tile / 2}" y="${y + tile - 7}" font-family="Rubik" font-size="11" text-anchor="middle" fill="#161616">${ic.slug}</text>`;
  });
  return render(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body}</svg>`, root);
}

/**
 * Mesure la tenue d'un dessin au gros trait : part de la couleur qui survit à l'épaisseur T
 * (par rapport à un trait très fin, de 2), et pixels qui touchent le bord de la grille.
 */
export function measure(GT, ic, T, { edgeOnly = false } = {}) {
  const N = 160;
  const count = (t) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${N}" viewBox="0 0 100 100"><g stroke-linecap="round" stroke-linejoin="round">${svgPaths(GT, ic.parts, t)}</g></svg>`;
    const px = new Resvg(svg, { font: { loadSystemFonts: false } }).render().pixels;
    let col = 0;
    let edge = 0;
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const i = (y * N + x) * 4;
        if (px[i + 3] < 128) continue;
        if (x === 0 || y === 0 || x === N - 1 || y === N - 1) edge++;
        if (!(px[i] < 60 && px[i + 1] < 60 && px[i + 2] < 60)) col++;
      }
    }
    return { col, edge };
  };
  const at = count(T);
  if (edgeOnly) return { keep: 1, edge: at.edge };
  const base = count(2);
  return { keep: base.col ? at.col / base.col : 1, edge: at.edge };
}
