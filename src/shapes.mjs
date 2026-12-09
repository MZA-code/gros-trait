/**
 * Petites formes pour dessiner plus vite dans src/icons/.
 * Chaque fonction renvoie un tracé SVG (attribut d) dans la grille 100 × 100.
 */

const n = (v) => String(Math.round(v * 10) / 10);
const pt = (x, y) => n(x) + ' ' + n(y);

/** Cercle de centre (cx, cy) et de rayon r. */
export function cercle(cx, cy, r) {
  return ellipse(cx, cy, r, r);
}

/** Ellipse de centre (cx, cy), rayons rx et ry. */
export function ellipse(cx, cy, rx, ry) {
  return `M${pt(cx - rx, cy)} a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0 a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0`;
}

/** Rectangle, coins arrondis de rayon r (0 par défaut). */
export function rect(x, y, w, h, r = 0) {
  if (!r) return `M${pt(x, y)} H${n(x + w)} V${n(y + h)} H${n(x)}Z`;
  r = Math.min(r, w / 2, h / 2);
  return (
    `M${pt(x + r, y)} H${n(x + w - r)} A${n(r)} ${n(r)} 0 0 1 ${pt(x + w, y + r)} ` +
    `V${n(y + h - r)} A${n(r)} ${n(r)} 0 0 1 ${pt(x + w - r, y + h)} ` +
    `H${n(x + r)} A${n(r)} ${n(r)} 0 0 1 ${pt(x, y + h - r)} ` +
    `V${n(y + r)} A${n(r)} ${n(r)} 0 0 1 ${pt(x + r, y)}Z`
  );
}

/** Polygone fermé : poly([x, y], [x, y], …). */
export function poly(...pts) {
  return 'M' + pts.map(([x, y]) => pt(x, y)).join(' L') + 'Z';
}

/** Ligne brisée ouverte : ligne([x, y], [x, y], …). */
export function ligne(...pts) {
  return 'M' + pts.map(([x, y]) => pt(x, y)).join(' L');
}

/** Étoile à b branches, rayon extérieur R, intérieur r, pointe vers le haut par défaut. */
export function etoile(cx, cy, R, r, b = 5, rot = -90) {
  const pts = [];
  for (let k = 0; k < b * 2; k++) {
    const a = ((rot + (k * 180) / b) * Math.PI) / 180;
    const rr = k % 2 ? r : R;
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  return poly(...pts);
}

/** Polygone régulier à c côtés, de rayon R. */
export function regulier(cx, cy, R, c, rot = -90) {
  const pts = [];
  for (let k = 0; k < c; k++) {
    const a = ((rot + (k * 360) / c) * Math.PI) / 180;
    pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
  }
  return poly(...pts);
}

/** Cœur de centre (cx, cy) et de demi-largeur r. */
export function coeur(cx, cy, r) {
  const P = (x, y) => pt(cx + x * r, cy + y * r);
  return (
    `M${P(0, 1)} C${P(-0.78, 0.5)} ${P(-1.17, 0)} ${P(-1, -0.47)} ` +
    `C${P(-0.83, -0.94)} ${P(-0.22, -1)} ${P(0, -0.53)} ` +
    `C${P(0.22, -1)} ${P(0.83, -0.94)} ${P(1, -0.47)} ` +
    `C${P(1.17, 0)} ${P(0.78, 0.5)} ${P(0, 1)}Z`
  );
}

/** Goutte, pointe en haut : centre du rond (cx, cy), rayon r, hauteur de la pointe h. */
export function goutte(cx, cy, r, h = r * 1.6) {
  return `M${pt(cx, cy - h)} Q${pt(cx + r, cy - r * 0.6)} ${pt(cx + r, cy)} A${n(r)} ${n(r)} 0 0 1 ${pt(cx - r, cy)} Q${pt(cx - r, cy - r * 0.6)} ${pt(cx, cy - h)}Z`;
}

/** Rayons autour d'un centre : b segments de r1 à r2 (un seul tracé). */
export function rayons(cx, cy, r1, r2, b, rot = -90) {
  let d = '';
  for (let k = 0; k < b; k++) {
    const a = ((rot + (k * 360) / b) * Math.PI) / 180;
    d += `M${pt(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a))} L${pt(cx + r2 * Math.cos(a), cy + r2 * Math.sin(a))} `;
  }
  return d.trim();
}

/** Scintillement à 4 branches (étincelle), rayon R, creux k (0 à 1). */
export function scintille(cx, cy, R, k = 0.22) {
  const r = R * k;
  return `M${pt(cx, cy - R)} Q${pt(cx + r, cy - r)} ${pt(cx + R, cy)} Q${pt(cx + r, cy + r)} ${pt(cx, cy + R)} Q${pt(cx - r, cy + r)} ${pt(cx - R, cy)} Q${pt(cx - r, cy - r)} ${pt(cx, cy - R)}Z`;
}

/** Plusieurs tracés en un seul. */
export function tous(...ds) {
  return ds.join(' ');
}

const TOKENS = /[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g;
const ARITY = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 };

/**
 * Transforme un tracé : zoom, rotation (degrés) autour de (cx, cy), puis décalage (dx, dy).
 * Le résultat est écrit en coordonnées absolues.
 */
export function transforme(d, { zoom = 1, rot = 0, dx = 0, dy = 0, cx = 50, cy = 50 } = {}) {
  const tk = d.match(TOKENS) || [];
  if (!/^[Mm]$/.test(tk[0])) throw new Error(`le tracé doit commencer par M : ${d.slice(0, 30)}`);
  const c = Math.cos((rot * Math.PI) / 180);
  const s = Math.sin((rot * Math.PI) / 180);
  const P = (x, y) => {
    const u = (x - cx) * zoom;
    const v = (y - cy) * zoom;
    return pt(cx + u * c - v * s + dx, cy + u * s + v * c + dy);
  };
  const out = [];
  let x = 0, y = 0, sx = 0, sy = 0;
  let i = 0;
  let cmd = null;
  while (i < tk.length) {
    if (/[A-Za-z]/.test(tk[i])) cmd = tk[i++];
    const U = cmd.toUpperCase();
    const rel = cmd !== U;
    if (U === 'Z') {
      out.push('Z');
      x = sx; y = sy;
      continue;
    }
    const v = tk.slice(i, i + ARITY[U]).map(Number);
    if (v.length < ARITY[U] || v.some(Number.isNaN)) throw new Error(`tracé incomplet après ${cmd} : ${d.slice(0, 40)}`);
    i += ARITY[U];
    const ax = (k) => (rel ? x + v[k] : v[k]);
    const ay = (k) => (rel ? y + v[k] : v[k]);
    if (U === 'M') { x = ax(0); y = ay(1); sx = x; sy = y; out.push('M' + P(x, y)); cmd = rel ? 'l' : 'L'; }
    else if (U === 'L' || U === 'T') { x = ax(0); y = ay(1); out.push(U + P(x, y)); }
    else if (U === 'H') { x = rel ? x + v[0] : v[0]; out.push('L' + P(x, y)); }
    else if (U === 'V') { y = rel ? y + v[0] : v[0]; out.push('L' + P(x, y)); }
    else if (U === 'C') { out.push('C' + P(ax(0), ay(1)) + ' ' + P(ax(2), ay(3)) + ' ' + P(ax(4), ay(5))); x = ax(4); y = ay(5); }
    else if (U === 'S' || U === 'Q') { out.push(U + P(ax(0), ay(1)) + ' ' + P(ax(2), ay(3))); x = ax(2); y = ay(3); }
    else if (U === 'A') {
      const nx = ax(5), ny = ay(6);
      out.push(`A${n(v[0] * zoom)} ${n(v[1] * zoom)} ${n(v[2] + rot)} ${v[3]} ${v[4]} ${P(nx, ny)}`);
      x = nx; y = ny;
    }
  }
  return out.join(' ');
}

/** Raccourcis de transforme. */
export const tourne = (d, rot, cx = 50, cy = 50) => transforme(d, { rot, cx, cy });
export const decale = (d, dx, dy) => transforme(d, { dx, dy });
export const zoome = (d, zoom, cx = 50, cy = 50) => transforme(d, { zoom, cx, cy });
/** Symétrie gauche-droite autour de x = 50 (pour dessiner une moitié et la recopier). */
export function miroir(d) {
  return transforme(d, { zoom: 1 }).replace(/([MLTCSQ])([^A-Za-z]*)/g, (m, k, args) => k + args.trim().split(/\s+/).map((t, j) => (j % 2 ? t : n(100 - Number(t)))).join(' ') + ' ')
    .replace(/A(\S+) (\S+) (\S+) (\S+) (\S+) (\S+) (\S+)/g, (m, rx, ry, r, l, sw, px, py) => `A${rx} ${ry} ${n(-Number(r))} ${l} ${1 - Number(sw)} ${n(100 - Number(px))} ${py}`)
    .replace(/\s+/g, ' ').trim();
}

/** Cercle festonné (b bosses arrondies) : nuage rond, tournesol, cookie, sceau… */
export function festonne(cx, cy, R, b, plat = 1, rot = -90) {
  const pts = [];
  for (let k = 0; k <= b; k++) {
    const a = ((rot + (k * 360) / b) * Math.PI) / 180;
    pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
  }
  const chord = 2 * R * Math.sin(Math.PI / b);
  const rs = (chord / 2) * plat;
  return 'M' + pt(...pts[0]) + pts.slice(1).map((p) => ` A${n(rs)} ${n(rs)} 0 0 1 ${pt(...p)}`).join('') + 'Z';
}
