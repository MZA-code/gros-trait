/* Gros Trait — petites interactions du site. Tout fonctionne sans ce script, sauf la recherche,
   les réglages du trait et les boutons « Copier ». Rien n'est envoyé ni enregistré. */
(function () {
  'use strict';
  var GT = window.GrosTrait;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae'); };
  var st = { trait: 8, mode: 'oui' };

  // Les blocs réservés au JavaScript
  $$('[data-js]').forEach(function (el) { el.hidden = false; });

  // Recherche
  var q = $('#q');
  var tiles = $$('.grid > li');
  function filtre() {
    var v = norm(q.value.trim());
    var n = 0;
    tiles.forEach(function (li) {
      var ok = !v || li.dataset.q.indexOf(v) >= 0;
      li.hidden = !ok;
      if (ok) n++;
    });
    $('#empty').hidden = n > 0;
    var live = $('#nb');
    if (live) live.textContent = v ? n + (n > 1 ? ' emojis trouvés' : ' emoji trouvé') : '';
  }
  if (q) {
    var p = new URLSearchParams(location.search).get('q');
    if (p) q.value = p;
    q.addEventListener('input', filtre);
    $('#recherche').addEventListener('submit', function (e) { e.preventDefault(); filtre(); });
    if (p) filtre();
  }

  // Réglages du trait et du tremblé
  var cibles = function () { return $$('.grid gt-emoji, .stage gt-emoji, .big gt-emoji, .sizes gt-emoji, .ex-demo gt-emoji'); };
  var trait = $('#trait');
  if (trait) {
    trait.addEventListener('input', function () {
      st.trait = +trait.value;
      $('#traitv').textContent = st.trait;
      cibles().forEach(function (g) { g.setAttribute('trait', st.trait); });
    });
  }
  var seg = $('#seg');
  if (seg) {
    // Si le système demande de réduire les animations, « Animé » reste immobile : on le dit.
    var calme = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
    var segMsg = $('#seg-msg');
    var avertir = function () {
      if (!segMsg) return;
      segMsg.textContent = st.mode === 'anime' && calme && calme.matches
        ? 'Ton appareil demande de réduire les animations : le tremblé reste immobile. Active les effets d’animation dans les réglages du système pour le voir bouger.'
        : '';
    };
    if (calme) {
      if (calme.addEventListener) calme.addEventListener('change', avertir);
      else if (calme.addListener) calme.addListener(avertir);
    }
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      st.mode = b.dataset.m;
      $$('button', seg).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      cibles().forEach(function (g) { g.setAttribute('tremble', st.mode); });
      avertir();
    });
  }

  // Copie dans le presse-papiers
  function copie(texte, msg, ok) {
    var fin = function (t) { if (msg) msg.textContent = t; };
    if (!navigator.clipboard) return fin('La copie est bloquée ici : sélectionne le code à la main.');
    navigator.clipboard.writeText(texte).then(function () { fin(ok); }, function () { fin('La copie est bloquée ici : sélectionne le code à la main.'); });
  }
  $$('.cp').forEach(function (b) {
    b.addEventListener('click', function () {
      var code = b.parentNode.querySelector('code').textContent;
      copie(code, b, 'Copié');
      setTimeout(function () { b.textContent = 'Copier'; }, 1600);
    });
  });

  // Page d'un emoji : copier ou télécharger le SVG avec les réglages choisis
  var fiche = $('[data-slug]');
  if (fiche && GT) {
    var slug = fiche.dataset.slug;
    var msg = $('#msg');
    var svg = function () { return GT.toSvg(slug, { trait: st.trait, tremble: st.mode !== 'non' }); };
    var bs = $('#bsvg');
    if (bs) bs.addEventListener('click', function () { copie(svg(), msg, 'Code SVG copié.'); });
    var bd = $('#bdl');
    if (bd) bd.addEventListener('click', function () {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([svg()], { type: 'image/svg+xml' }));
      a.download = slug + (st.trait !== 8 ? '-trait-' + st.trait : '') + '.svg';
      document.body.appendChild(a);
      a.click();
      a.remove();
      msg.textContent = 'Fichier ' + a.download + ' téléchargé.';
    });
  }
})();
