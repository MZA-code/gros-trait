/*! Gros Trait {{VERSION}} — emojis au gros trait, composant <gt-emoji>. Code : MIT. Dessins : CC BY 4.0. {{URL}} */
/* Fichier généré par scripts/build.mjs à partir de src/ : ne pas le modifier à la main. */
(function () {
  'use strict';
  var K = '#161616', W = '#FFFFFF';
  var VERSION = '{{VERSION}}';
  var CATS = {{CATS}};
  var DATA = {{DATA}};

  function r1(v) { return Math.round(v * 10) / 10; }

  // Les reflets et les traits de couleur suivent le trait, sans devenir des pâtés au-delà de 9.
  function thin(T) { return r1(Math.min(T, 9) * 0.8); }

  // Transforme les pièces d'un dessin en tracés pour une épaisseur de trait donnée.
  function expand(parts, T) {
    var out = [];
    parts.forEach(function (p) {
      var k = p[0], d = p[1], col = p[2], w = p[3];
      if (k === 'f' || k === 'fe') out.push({ d: d, fill: col, stroke: K, sw: T, rule: k === 'fe' ? 'evenodd' : null });
      else if (k === 'l') out.push({ d: d, fill: 'none', stroke: K, sw: T });
      else if (k === 'h') out.push({ d: d, fill: 'none', stroke: W, sw: thin(T) });
      else if (k === 'i') out.push({ d: d, fill: K });
      else if (k === 'w') out.push({ d: d, fill: W });
      else if (k === 'c') out.push({ d: d, fill: col });
      else if (k === 'k') out.push({ d: d, fill: 'none', stroke: col, sw: thin(T) });
      else if (k === 'o') {
        var cw = w == null ? T : w;
        out.push({ d: d, fill: 'none', stroke: K, sw: cw + 2 * T });
        out.push({ d: d, fill: 'none', stroke: col, sw: cw });
      }
    });
    return out;
  }

  function paths(parts, T) {
    return expand(parts, T).map(function (p) {
      return '<path d="' + p.d + '" fill="' + p.fill + '"' +
        (p.rule ? ' fill-rule="' + p.rule + '"' : '') +
        (p.stroke ? ' stroke="' + p.stroke + '" stroke-width="' + p.sw + '"' : '') + '/>';
    }).join('');
  }

  var BY = {};
  DATA.forEach(function (ic) { BY[ic.slug] = ic; });

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Le tremblé. La zone du filtre couvre toute la grille et ses bords (unités de la grille) :
  // avec une zone calculée sur la forme seule, les traits épais étaient coupés net.
  function filter(id, seed) {
    return '<filter id="' + id + '" filterUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="140">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="' + seed + '" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="2"/></filter>';
  }

  function clampTrait(t) {
    t = parseFloat(t);
    if (!(t > 0)) return 8;
    return Math.max(3, Math.min(14, t));
  }

  // SVG autonome (fichier) : le filtre de tremblé est embarqué, avec un id propre au dessin.
  function toSvg(slug, opts) {
    opts = opts || {};
    var ic = BY[slug];
    if (!ic) return '';
    var T = clampTrait(opts.trait);
    var tremble = opts.tremble !== false && opts.tremble !== 'non';
    var id = 'gt-tremble-' + slug;
    var size = opts.size || 100;
    var defs = tremble ? '<defs>' + filter(id, 3) + '</defs>' : '';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="' + size + '" height="' + size + '">' +
      '<title>' + esc(ic.name) + '</title>' + defs +
      '<g' + (tremble ? ' filter="url(#' + id + ')"' : '') + ' stroke-linecap="round" stroke-linejoin="round">' + paths(ic.parts, T) + '</g></svg>';
  }

  // Filtres partagés par tous les <gt-emoji> de la page, injectés une seule fois.
  var ready = false;
  function ensureDefs() {
    if (ready || typeof document === 'undefined') return;
    ready = true;
    var st = document.createElement('style');
    st.textContent =
      'gt-emoji{display:inline-block;width:var(--gt-size,1.25em);height:var(--gt-size,1.25em);vertical-align:-0.25em;line-height:0}' +
      'gt-emoji svg{width:100%;height:100%;overflow:visible}' +
      'gt-emoji img{width:100%;height:100%}' +
      '.gt-anime{animation:gt-bouillir .42s steps(1) infinite}' +
      '@keyframes gt-bouillir{0%{filter:url(#gt-f0)}33%{filter:url(#gt-f1)}66%{filter:url(#gt-f2)}}' +
      '@media (prefers-reduced-motion:reduce){.gt-anime{animation:none}}';
    (document.head || document.documentElement).appendChild(st);
    var holder = document.createElement('div');
    holder.setAttribute('aria-hidden', 'true');
    holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    holder.innerHTML = '<svg width="0" height="0" focusable="false">' + filter('gt-f0', 3) + filter('gt-f1', 11) + filter('gt-f2', 23) + '</svg>';
    (document.body || document.documentElement).appendChild(holder);
  }

  // SVG à poser dans la page (utilise les filtres partagés).
  function inline(slug, opts) {
    opts = opts || {};
    var ic = BY[slug];
    if (!ic) return '';
    var T = clampTrait(opts.trait);
    var mode = opts.tremble || 'oui';
    var g = mode === 'non' ? '<g' : mode === 'anime' ? '<g class="gt-anime" filter="url(#gt-f0)"' : '<g filter="url(#gt-f0)"';
    var label = opts.label != null ? opts.label : ic.name;
    var a11y = label === '' ? ' aria-hidden="true"' : ' role="img" aria-label="' + esc(label) + '"';
    return '<svg viewBox="0 0 100 100" focusable="false"' + a11y + '>' + g + ' stroke-linecap="round" stroke-linejoin="round">' + paths(ic.parts, T) + '</g></svg>';
  }

  var warned = {};
  if (typeof HTMLElement !== 'undefined' && typeof customElements !== 'undefined' && !customElements.get('gt-emoji')) {
    class GtEmoji extends HTMLElement {
      static get observedAttributes() { return ['name', 'size', 'trait', 'tremble', 'label']; }
      connectedCallback() { ensureDefs(); this.render(); }
      attributeChangedCallback() { if (this.isConnected) this.render(); }
      render() {
        var name = this.getAttribute('name');
        var size = this.getAttribute('size');
        if (size) this.style.setProperty('--gt-size', /^\d+(\.\d+)?$/.test(size) ? size + 'px' : size);
        if (!BY[name]) {
          if (name && !warned[name] && typeof console !== 'undefined') { warned[name] = 1; console.warn('gt-emoji : emoji inconnu « ' + name + ' »'); }
          return;
        }
        this.innerHTML = inline(name, {
          trait: this.getAttribute('trait'),
          tremble: this.getAttribute('tremble') || 'oui',
          label: this.getAttribute('label'),
        });
      }
    }
    customElements.define('gt-emoji', GtEmoji);
  }

  var api = {
    version: VERSION,
    icons: DATA,
    categories: CATS,
    get: function (slug) { return BY[slug] || null; },
    expand: expand,
    toSvg: toSvg,
    inline: inline,
    ensureDefs: ensureDefs,
  };
  if (typeof window !== 'undefined') window.GrosTrait = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
