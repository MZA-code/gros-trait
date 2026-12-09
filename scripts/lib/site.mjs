/**
 * Les pages du site vitrine, en HTML statique : accueil, une page par famille, une page par emoji,
 * pages d'information et 404. Chaque page fonctionne sans JavaScript ; le script ajoute la
 * recherche, les réglages du trait et les boutons « Copier ».
 */
import site from '../../src/site.mjs';
import legal from '../../src/site/legal.mjs';
import exemples from './exemples.mjs';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const abs = (path) => site.url + path;
export const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
const plural = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;

export const paths = {
  accueil: '/',
  famille: (id) => `/famille/${id}/`,
  emoji: (slug) => `/emoji/${slug}/`,
  info: (id) => `/${id}/`,
};

/** Texte des pages d'information : variables, puis liens [texte](adresse). */
function inline(text, vars) {
  const filled = text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  const out = [];
  let last = 0;
  for (const m of filled.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
    out.push(esc(filled.slice(last, m.index)));
    out.push(`<a href="${esc(m[2])}">${esc(m[1])}</a>`);
    last = m.index + m[0].length;
  }
  out.push(esc(filled.slice(last)));
  return out.join('').replace(esc(site.email), `<a href="mailto:${site.email}">${site.email}</a>`);
}

const emojiImg = (slug, label, size, { lazy = true, net = false } = {}) =>
  `<gt-emoji name="${slug}" label="${esc(label)}"><img src="/${net ? 'svg-net' : 'svg'}/${slug}.svg" alt="${esc(label)}" width="${size}" height="${size}"${lazy ? ' loading="lazy"' : ''} decoding="async"></gt-emoji>`;

function layout(ctx, { path, title, description, body, jsonld = [], og, noindex = false, nav = '', head = '' }) {
  const full = path === '/' ? title : `${title} — ${site.nom}`;
  const ogImage = abs(og || '/og/accueil.png');
  const ld = jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...j }).replace(/</g, '\\u003c')}</script>`).join('\n');
  const navItems = [
    ['emojis', '/#emojis', 'Les emojis'],
    ['exemples', '/exemples/', 'Exemples'],
    ['utiliser', '/#utiliser', 'Les utiliser'],
    ['licence', '/#licence', 'Licence'],
    ['agents', '/agents/', 'Agents IA'],
    ['github', site.depot, 'GitHub'],
  ];
  const fams = ctx.families.map((f) => `<li><a href="${paths.famille(f.id)}">${esc(f.name)}</a></li>`).join('');
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${abs(path)}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.nom}">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
${noindex ? '' : `<meta property="og:url" content="${abs(path)}">\n`}<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FFC93C">
${site.googleVerification ? `<meta name="google-site-verification" content="${esc(site.googleVerification)}">\n` : ''}<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/titan-one-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/rubik-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css?v=${ctx.version}">${head ? '\n' + head : ''}
<link rel="alternate" type="text/plain" href="/llms.txt" title="Présentation pour les assistants IA">
<link rel="alternate" type="application/json" href="/agents.json" title="Index des emojis pour les agents IA">
${ld}
<script src="/gros-trait.js?v=${ctx.version}" defer></script>
<script src="/site.js?v=${ctx.version}" defer></script>
</head>
<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><filter id="gt-ui" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/></filter></svg>
<header class="band top">
  <div class="wrap top-in">
  <a class="logo" href="/">${emojiImg(site.logo, '', 44, { lazy: false })}<span class="disp">GROS TRAIT</span><span class="sr"> — accueil</span></a>
  <nav aria-label="Menu principal"><ul>${navItems.map(([k, h, t]) => `<li><a href="${h}"${k === nav ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul></nav>
  </div>
</header>
<main id="contenu" tabindex="-1">
${body}
</main>
<footer class="band">
  <div class="wrap cols">
    <div><p><b>${site.nom}</b> — ${plural(ctx.icons.length, 'emoji', 'emojis')} dessinés au gros trait, en SVG. Dessins sous licence CC BY 4.0, code sous licence MIT.</p></div>
    <nav aria-labelledby="pf-familles"><h2 id="pf-familles">Les familles</h2><ul>${fams}</ul></nav>
    <nav aria-labelledby="pf-infos"><h2 id="pf-infos">Informations</h2><ul>
      <li><a href="/exemples/">Exemples en grand</a></li>
      <li><a href="/agents/">Pour les agents IA</a></li>
      <li><a href="/mentions-legales/">Mentions légales</a></li>
      <li><a href="/confidentialite/">Confidentialité</a></li>
      <li><a href="/accessibilite/">Accessibilité : partiellement conforme</a></li>
      <li><a href="${site.depot}">Code source sur GitHub</a></li>
    </ul></nav>
  </div>
</footer>
</body>
</html>
`;
}

const crumbs = (items) => {
  const html = `<nav class="crumbs" aria-label="Fil d’Ariane"><ol>${items
    .map(([name, path], k) => (k === items.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${path}">${esc(name)}</a></li>`))
    .join('')}</ol></nav>`;
  const ld = {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], k) => ({ '@type': 'ListItem', position: k + 1, name, item: abs(path) })),
  };
  return { html, ld };
};

const tile = (ic, ctx) => {
  const q = norm([ic.name, ic.slug, ctx.famName[ic.cat], ...ic.tags].join(' '));
  return `<li data-q="${esc(q)}"><a class="tile drawn" style="--c:${ic.bg}" href="${paths.emoji(ic.slug)}">${emojiImg(ic.slug, '', 76)}<span>${esc(ic.name)}</span></a></li>`;
};

const options = () => `<div class="opts" data-js hidden>
      <label for="trait">Épaisseur du trait <input id="trait" type="range" min="5" max="12" step="0.5" value="8" autocomplete="off"> <b id="traitv">8</b></label>
      <div style="display:flex;align-items:center;gap:10px"><span id="tremble-l">Tremblé</span>
        <div class="seg" id="seg" role="group" aria-labelledby="tremble-l"><button type="button" data-m="non" aria-pressed="false">Non</button><button type="button" data-m="oui" aria-pressed="true">Oui</button><button type="button" data-m="anime" aria-pressed="false">Animé</button></div>
      </div>
      <p class="msg" id="seg-msg" role="status"></p>
    </div>`;

const chips = (ctx, current) => `<ul class="chips">${ctx.families
  .map((f) => `<li><a class="chip drawn" href="${paths.famille(f.id)}"${f.id === current ? ' aria-current="page"' : ''}>${esc(f.name)}<small>${ctx.count[f.id]}</small></a></li>`)
  .join('')}</ul>`;

const code = (text) => `<pre class="code"><button class="cp" type="button" data-js hidden>Copier</button><code>${esc(text)}</code></pre>`;

function accueil(ctx) {
  const n = ctx.icons.length;
  const stage = [
    ['chat', 'min(46vw,520px)', 'left:-4%;top:12%'],
    ['coeur', 'min(20vw,230px)', 'left:38%;top:-6%;transform:rotate(-12deg)'],
    ['pizza', 'min(24vw,270px)', 'left:44%;top:46%;transform:rotate(14deg)'],
    ['fusee', 'min(30vw,340px)', 'right:-4%;top:-10%;transform:rotate(28deg)'],
    ['etincelles', 'min(12vw,130px)', 'left:66%;top:62%'],
  ]
    .map(([s, size, pos]) => `<gt-emoji name="${s}" label="" style="--s:${size};${pos}"><img src="/svg/${s}.svg" alt="" width="200" height="200"></gt-emoji>`)
    .join('\n        ');
  const body = `<section class="band hero" style="padding-top:20px">
  <div class="wrap">
    <h1 class="disp">${n} emojis au gros trait</h1>
    <p>Des petits dessins tout simples, agrandis jusqu’à ce que le trait devienne énorme. Gratuits, en SVG, prêts à coller dans un site, une appli ou une présentation.</p>
    <div class="stage drawn" aria-hidden="true">
      <div class="in">
        ${stage}
      </div>
    </div>
  </div>
</section>

<section class="band" id="emojis" style="padding-top:12px" aria-labelledby="t-emojis">
  <div class="wrap">
    <h2 class="sr" id="t-emojis">Tous les emojis</h2>
    <form class="bar" id="recherche" role="search" action="/" data-js hidden>
      <label class="search drawn" for="q"><gt-emoji name="loupe" size="30" label=""></gt-emoji><span class="sr">Chercher un emoji</span><input id="q" name="q" type="search" placeholder="Chercher : chat, cœur, pizza…" autocomplete="off"></label>
    </form>
    <p class="sr" id="nb" role="status"></p>
    <nav aria-label="Familles d’emojis">${chips(ctx)}</nav>
    ${options()}
    <ul class="grid" id="grid">
${ctx.icons.map((i) => tile(i, ctx)).join('\n')}
    </ul>
    <p class="empty" id="empty" hidden>Aucun emoji ne correspond. Essaie un autre mot.</p>
  </div>
</section>

<section class="band" id="utiliser" aria-labelledby="t-utiliser">
  <div class="wrap">
    <h2 class="disp sec" id="t-utiliser">Les utiliser</h2>
    <p class="lead">Ils sont faits pour être vus en très grand : dans un bandeau, une carte, un fond de section. <a href="/exemples/">Voir les exemples en grand</a>, avec leur code à copier.</p>
    <div class="use">
      <div class="card drawn"><h3 class="disp">Le composant</h3><p>Ajoute le script une fois, puis écris le nom de l’emoji. Il se dessine à la taille du texte. <a href="/gros-trait.js" download>Télécharger gros-trait.js</a> (${ctx.kb} ko, sans dépendance).</p>
${code(`<script src="gros-trait.js"></script>

J'adore <gt-emoji name="coeur"></gt-emoji>
<gt-emoji name="chat" size="96"></gt-emoji>
<gt-emoji name="flamme" tremble="anime"></gt-emoji>`)}</div>
      <div class="card drawn"><h3 class="disp">Les réglages</h3><p><code>size</code> : taille en pixels ou en CSS. <code>trait</code> : épaisseur, de 5 à 12. <code>tremble</code> : oui, non ou anime. <code>label</code> : texte lu à voix haute, vide si l’emoji est décoratif.</p><p>L’animation s’arrête toute seule si le visiteur a demandé moins d’animations dans son système.</p></div>
      <div class="card drawn"><h3 class="disp">Les fichiers</h3><p>Chaque emoji existe en fichier SVG, avec ou sans tremblé, et dans un sprite unique. Tout est dans le <a href="${site.depot}">dépôt GitHub</a>.</p>
${code(`<img src="svg/fusee.svg" alt="Fusée" width="64">

<svg width="48" height="48">
  <use href="sprite.svg#gt-cactus"/>
</svg>`)}</div>
    </div>
  </div>
</section>

<section class="band" id="regles" style="padding-top:0" aria-labelledby="t-regles">
  <div class="wrap">
    <h2 class="disp sec" id="t-regles">Les règles du dessin</h2>
    <div class="rules">
      <div class="rule drawn"><b>Grille 100 × 100</b>Chaque dessin tient dans la grille, même au trait le plus épais.</div>
      <div class="rule drawn"><b>Un seul trait</b>8 unités partout, bouts et angles arrondis. C’est lui qui donne l’effet « zoomé ».</div>
      <div class="rule drawn"><b>5 aplats + l’encre</b>Jamais de dégradé ni d’ombre.<div class="dots" aria-hidden="true"><i style="background:#FF5A3C"></i><i style="background:#FFC93C"></i><i style="background:#4FB3FF"></i><i style="background:#3DD68C"></i><i style="background:#FF8FC7"></i></div></div>
      <div class="rule drawn"><b>Un reflet blanc</b>Un ou deux petits traits, toujours en haut à gauche.</div>
    </div>
  </div>
</section>

<section class="band" id="licence" style="padding-top:0" aria-labelledby="t-licence">
  <div class="wrap">
    <h2 class="disp sec" id="t-licence">Licence</h2>
    <p class="lead">Les dessins sont sous licence <a href="https://creativecommons.org/licenses/by/4.0/deed.fr">Creative Commons BY 4.0</a> : utilise-les où tu veux, même pour un projet commercial, en citant « ${site.nom} (${site.domaine}) ». Le code est sous licence MIT.</p>
  </div>
</section>`;
  return layout(ctx, {
    path: '/',
    nav: 'emojis',
    title: `${site.nom} — ${n} emojis SVG gratuits au gros trait`,
    description: `${n} emojis dessinés au gros trait noir, avec des aplats de couleur francs. Gratuits (CC BY 4.0), en SVG, avec un composant <gt-emoji> sans dépendance.`,
    body,
    jsonld: [
      {
        '@type': 'WebSite',
        name: site.nom,
        url: abs('/'),
        inLanguage: 'fr',
        description: site.description,
        license: 'https://creativecommons.org/licenses/by/4.0/',
        potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: abs('/?q={recherche}') }, 'query-input': 'required name=recherche' },
      },
    ],
  });
}

function famille(ctx, f) {
  const list = ctx.icons.filter((i) => i.cat === f.id);
  const c = crumbs([['Accueil', '/'], [f.name, paths.famille(f.id)]]);
  const body = `<div class="band"><div class="wrap">
  ${c.html}
  <h1 class="disp page-title">${esc(f.name)}</h1>
  <p class="lead">${esc(f.description)} ${plural(list.length, 'emoji', 'emojis')}, gratuits et en SVG.</p>
  ${options()}
  <ul class="grid">
${list.map((i) => tile(i, ctx)).join('\n')}
  </ul>
  <h2 class="disp sec" style="margin-top:56px">Les autres familles</h2>
  <nav aria-label="Familles d’emojis">${chips(ctx, f.id)}</nav>
</div></div>`;
  return layout(ctx, {
    path: paths.famille(f.id),
    title: `Emojis ${f.name} : ${list.length} dessins SVG gratuits`,
    description: `${f.description} ${list.length} emojis SVG gratuits au gros trait : ${list.slice(0, 6).map((i) => i.name.toLowerCase()).join(', ')}…`,
    body,
    og: `/og/famille-${f.id}.png`,
    jsonld: [
      c.ld,
      {
        '@type': 'CollectionPage',
        name: `Emojis ${f.name}`,
        url: abs(paths.famille(f.id)),
        inLanguage: 'fr',
        description: f.description,
        isPartOf: { '@type': 'WebSite', name: site.nom, url: abs('/') },
        mainEntity: { '@type': 'ItemList', numberOfItems: list.length, itemListElement: list.map((i, k) => ({ '@type': 'ListItem', position: k + 1, url: abs(paths.emoji(i.slug)), name: i.name })) },
      },
    ],
  });
}

function emoji(ctx, ic) {
  const f = ctx.families.find((x) => x.id === ic.cat);
  const sameFam = ctx.icons.filter((i) => i.cat === ic.cat);
  const k = sameFam.indexOf(ic);
  const prev = sameFam[(k - 1 + sameFam.length) % sameFam.length];
  const next = sameFam[(k + 1) % sameFam.length];
  const c = crumbs([['Accueil', '/'], [f.name, paths.famille(f.id)], [ic.name, paths.emoji(ic.slug)]]);
  const credit = `${ic.name} — ${site.nom} (${site.domaine}), CC BY 4.0`;
  const body = `<div class="band"><div class="wrap">
  ${c.html}
  <h1 class="disp page-title">${esc(ic.name)}</h1>
  <div class="fiche" data-slug="${ic.slug}">
    <div class="big drawn" style="--c:${ic.bg}">${emojiImg(ic.slug, ic.name, 300, { lazy: false })}</div>
    <div class="info">
      <p>L’emoji « ${esc(ic.name)} » de la famille <a href="${paths.famille(f.id)}">${esc(f.name)}</a>, dessiné au gros trait noir. Gratuit, en SVG, à utiliser partout en citant ${site.nom}.</p>
      <ul class="tags" aria-label="Mots-clés">${ic.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      ${options()}
      <h2 class="disp" style="font-size:22px;margin:0">Aux petites tailles</h2>
      <div class="sizes drawn" style="--c:${ic.bg}">${[64, 40, 24, 16].map((s) => `<div><gt-emoji name="${ic.slug}" size="${s}" label=""><img src="/svg/${ic.slug}.svg" alt="" width="${s}" height="${s}" loading="lazy"></gt-emoji>${s} px</div>`).join('')}</div>
      <h2 class="disp" style="font-size:22px;margin:0">L’utiliser</h2>
      ${code(`<gt-emoji name="${ic.slug}"></gt-emoji>`)}
      <div class="acts">
        <a class="btn drawn" href="/svg/${ic.slug}.svg" download>Télécharger le SVG</a>
        <a class="btn alt drawn" href="/svg-net/${ic.slug}.svg" download>Sans tremblé</a>
        <button class="btn alt drawn" type="button" id="bsvg" data-js hidden>Copier le SVG</button>
        <button class="btn alt drawn" type="button" id="bdl" data-js hidden>Télécharger avec ces réglages</button>
      </div>
      <p class="msg" id="msg" role="status"></p>
      <p>Crédit à indiquer : <i>${esc(credit)}</i></p>
    </div>
  </div>
  <nav aria-label="Emoji précédent et suivant" class="acts" style="margin-top:32px">
    <a class="btn alt drawn" href="${paths.emoji(prev.slug)}" rel="prev">← ${esc(prev.name)}</a>
    <a class="btn alt drawn" href="${paths.emoji(next.slug)}" rel="next">${esc(next.name)} →</a>
  </nav>
  <h2 class="disp sec" style="margin-top:56px">Dans la même famille</h2>
  <ul class="grid">
${sameFam.filter((i) => i !== ic).map((i) => tile(i, ctx)).join('\n')}
  </ul>
</div></div>`;
  return layout(ctx, {
    path: paths.emoji(ic.slug),
    title: `Emoji ${ic.name} en SVG gratuit`,
    description: `Emoji « ${ic.name} » au gros trait noir (${f.name.toLowerCase()}) : SVG gratuit sous licence CC BY 4.0, avec ou sans tremblé. Mots-clés : ${ic.tags.join(', ')}.`,
    body,
    og: `/og/${ic.slug}.png`,
    jsonld: [
      c.ld,
      {
        '@type': 'ImageObject',
        name: `Emoji ${ic.name}`,
        description: `Emoji « ${ic.name} » dessiné au gros trait noir, famille ${f.name}.`,
        contentUrl: abs(`/svg/${ic.slug}.svg`),
        thumbnailUrl: abs(`/og/${ic.slug}.png`),
        encodingFormat: 'image/svg+xml',
        url: abs(paths.emoji(ic.slug)),
        keywords: ic.tags.join(', '),
        inLanguage: 'fr',
        license: 'https://creativecommons.org/licenses/by/4.0/',
        acquireLicensePage: abs('/#licence'),
        creditText: `${site.nom} (${site.domaine})`,
        copyrightNotice: `${site.nom}, CC BY 4.0`,
        creator: { '@type': 'Organization', name: site.nom, url: abs('/') },
        isPartOf: { '@type': 'WebSite', name: site.nom, url: abs('/') },
      },
    ],
  });
}

/** Page d'exemples : les emojis en très grand, chaque démo suivie de son code. */
function exemplesPage(ctx) {
  const n = ctx.icons.length;
  const c = crumbs([['Accueil', '/'], ['Exemples', paths.info('exemples')]]);
  const fill = (t) => t.replace(/\{n\}/g, n);
  // Dans la démo, chaque <gt-emoji> reçoit son image : la page reste dessinée sans JavaScript.
  const live = (html) => fill(html).replace(/<gt-emoji name="([^"]+)" label="([^"]*)"([^>]*)><\/gt-emoji>/g,
    (m, slug, label, rest) => `<gt-emoji name="${slug}" label="${label}"${rest}><img src="/svg/${slug}.svg" alt="${label}" width="300" height="300" loading="lazy" decoding="async"></gt-emoji>`);
  const sommaire = exemples.map((e) => `<li><a href="#${e.id}">${esc(e.titre)}</a></li>`).join('');
  const blocs = exemples.map((e) => `<section class="ex" id="${e.id}" aria-labelledby="t-${e.id}">
    <h2 class="disp ex-titre" id="t-${e.id}">${esc(e.titre)}</h2>
    <p class="ex-texte">${esc(e.texte)}</p>
    <div class="ex-demo${e.fond === 'blanc' ? ' ex-blanc' : ''}">
${live(e.html)}
    </div>
    <details class="ex-code"><summary>Le code de cet exemple</summary>
      <p>HTML</p>
${code(fill(e.html))}
      <p>CSS</p>
${code(e.css)}
    </details>
  </section>`).join('\n');
  const body = `<div class="band"><div class="wrap">
  ${c.html}
  <h1 class="disp page-title">Exemples en grand</h1>
  <p class="lead">${site.nom} n’est pas fait pour des petites icônes de 16 pixels. Le gros trait est pensé pour être agrandi : dans un bandeau, une carte, un fond de section, une couverture, seul ou à plusieurs, sur une page blanche comme sur un aplat de couleur. Voici des idées, avec leur code à copier.</p>
  <nav aria-label="Les exemples" class="ex-sommaire"><ul>${sommaire}</ul></nav>
  <div class="ex-reglages">
    <p class="ex-reglages-titre" data-js hidden>Essaie les réglages sur toutes les démos de la page :</p>
    ${options()}
  </div>
${blocs}
  <section class="ex" aria-labelledby="t-conseils">
    <h2 class="disp ex-titre" id="t-conseils">Quelques conseils</h2>
    <ul class="ex-conseils">
      <li><b>Laisse-le dépasser.</b> Un emoji coupé par le bord paraît plus grand qu’un emoji entier : <code>overflow: hidden</code> sur le bloc et des marges négatives sur le dessin.</li>
      <li><b>Penche-le.</b> Une rotation de 8 à 20 degrés suffit à donner du mouvement.</li>
      <li><b>Un aplat derrière.</b> Le trait est noir : sur un fond sombre, pose le dessin sur un bloc de couleur, sinon son contour disparaît.</li>
      <li><b>Compose plutôt qu’aligner.</b> Pour plusieurs dessins, fais-les se chevaucher, avec des tailles très différentes (un grand, un moyen, un petit) et des angles opposés. Côte à côte et à la même taille, ils redeviennent des icônes.</li>
      <li><b>Avec ou sans mouvement.</b> <code>tremble="oui"</code> (par défaut) donne le léger tremblé du feutre, <code>tremble="non"</code> un trait net, <code>tremble="anime"</code> un trait qui « bout » en continu. L’animation s’arrête toute seule si le visiteur a demandé moins d’animations ; garde-la pour un seul dessin à la fois, celui qu’on doit remarquer.</li>
      <li><b>Sur fond blanc, rien à ajouter.</b> Le trait noir détache déjà le dessin : pas besoin de cadre ni d’ombre.</li>
      <li><b>Joue sur le trait.</b> L’attribut <code>trait</code> (5 à 12) épaissit ou affine le dessin ; en très grand, 6 ou 7 donne un air plus léger.</li>
      <li><b>Décoratif ou pas ?</b> <code>label=""</code> quand le dessin ne fait que décorer ; un vrai texte quand il porte le message.</li>
      <li><b>Sans le composant.</b> Les fichiers SVG marchent aussi en <code>&lt;img&gt;</code> ou en <code>background-image</code>, à n’importe quelle taille.</li>
    </ul>
  </section>
</div></div>`;
  return layout(ctx, {
    path: paths.info('exemples'),
    nav: 'exemples',
    title: 'Exemples en grand',
    description: `Des idées pour utiliser les emojis de ${site.nom} en très grand : héros, cartes, fonds de section, bandeaux, couvertures d’article. Avec le code HTML et CSS à copier.`,
    body,
    head: `<style>\n${exemples.map((e) => e.css).join('\n')}\n</style>`,
    jsonld: [c.ld],
  });
}

/** Page pour les agents IA (et les développeurs pressés) : adresses stables, index, exemples. */
function agents(ctx) {
  const n = ctx.icons.length;
  const c = crumbs([['Accueil', '/'], ['Agents IA', paths.info('agents')]]);
  const credit = `${site.nom} (${site.domaine}), CC BY 4.0`;
  const body = `<div class="band"><div class="wrap prose">
  ${c.html}
  <h1 class="disp page-title">Pour les agents IA</h1>
  <p class="lead">Tout ce qu’il faut à un assistant ou à un script pour trouver un emoji et récupérer son SVG en une ou deux requêtes : des adresses qui ne changent pas, un index JSON et des exemples prêts à copier.</p>

  <h2>En une ligne</h2>
  <p>Chaque emoji a une adresse fixe, construite à partir de son nom (son <i>slug</i>, en minuscules, sans accents, avec des tirets) :</p>
${code(`${abs('/svg/')}{slug}.svg
${abs('/svg-net/')}{slug}.svg`)}
  <p>La première adresse donne le dessin avec son léger tremblé, la seconde le même sans (pour l’impression ou les outils qui ignorent les filtres SVG).</p>
  <p>Par exemple : <a href="/svg/chat.svg">${abs('/svg/chat.svg')}</a>. Les fichiers sont carrés (grille de 100 × 100, 100 px par défaut), sans police ni image externe, et l’en-tête <code>Access-Control-Allow-Origin: *</code> permet de les lire depuis n’importe quel site.</p>

  <h2>Trouver le bon nom</h2>
  <p><a href="/agents.json">agents.json</a> donne les ${n} emojis en un seul fichier, avec pour chacun son nom, sa famille, ses mots-clés (en français) et les adresses complètes de ses fichiers et de sa page. Il rappelle aussi les modèles d’adresses et la licence.</p>
${code(`{
  "slug": "chat",
  "nom": "Chat",
  "famille": "animaux",
  "motsCles": ["chaton", "miaou", "animal", "félin"],
  "svg": "${abs('/svg/chat.svg')}",
  "svgNet": "${abs('/svg-net/chat.svg')}",
  "page": "${abs('/emoji/chat/')}"
}`)}
  <p>Version texte, plus facile à lire pour un modèle : <a href="/llms-full.txt">llms-full.txt</a>. Présentation courte du site : <a href="/llms.txt">llms.txt</a>.</p>

  <h2>Exemples</h2>
  <p>En ligne de commande :</p>
${code(`curl -O ${abs('/svg/fusee.svg')}

# chercher un emoji par nom ou par mot-clé
curl -s ${abs('/agents.json')} | jq -r '.emojis[] | select(.nom == "Fusée" or any(.motsCles[]; . == "espace")) | .svg'`)}
  <p>En JavaScript :</p>
${code(`const { emojis } = await (await fetch('${abs('/agents.json')}')).json();
const trouve = (mot) => emojis.find((e) => e.nom.toLowerCase() === mot || e.motsCles.includes(mot));
// trouve('pizza').svg → ${abs('/svg/pizza.svg')}
const svg = await (await fetch(trouve('pizza').svg)).text();`)}
  <p>En Python :</p>
${code(`import json, urllib.request
index = json.load(urllib.request.urlopen("${abs('/agents.json')}"))
chat = next(e for e in index["emojis"] if e["slug"] == "chat")
svg = urllib.request.urlopen(chat["svg"]).read().decode()`)}

  <h2>Une consigne à donner à ton assistant</h2>
${code(`Pour les icônes, utilise les emojis Gros Trait. Cherche le nom dans
${abs('/agents.json')} (champs nom et motsCles, en français), puis
prends le fichier ${abs('/svg/')}{slug}.svg. Mets toujours un texte
alternatif, et ajoute le crédit « ${credit} ».`)}

  <h2>Changer le trait ou animer</h2>
  <p>Les fichiers sont dessinés au trait de 8. Pour une autre épaisseur (de 3 à 14), utilise la bibliothèque <a href="/gros-trait.js">gros-trait.js</a> : dans une page avec le composant <code>&lt;gt-emoji name="chat" trait="11" tremble="anime"&gt;</code>, ou avec Node.js :</p>
${code(`// node --input-type=commonjs
const GrosTrait = require('./gros-trait.js');
GrosTrait.toSvg('chat', { trait: 11, tremble: false, size: 256 });`)}

  <h2>Licence et crédit</h2>
  <p>Les dessins sont sous licence <a href="https://creativecommons.org/licenses/by/4.0/deed.fr">CC BY 4.0</a> : utilisation libre, même commerciale, à condition de citer « ${esc(credit)} ». Le code est sous licence MIT. Rien n’est limité ni suivi : pas de clé, pas de compte, pas de cookie.</p>
</div></div>`;
  return layout(ctx, {
    path: paths.info('agents'),
    nav: 'agents',
    title: 'Pour les agents IA',
    description: `Récupérer les ${n} emojis SVG de ${site.nom} depuis un agent IA ou un script : adresses fixes, index agents.json, exemples curl, JavaScript et Python, licence CC BY 4.0.`,
    body,
    jsonld: [
      c.ld,
      {
        '@type': 'Dataset',
        name: `${site.nom} — index des emojis SVG`,
        description: `Les ${n} emojis de ${site.nom} : nom, famille, mots-clés en français et adresses des fichiers SVG, avec et sans tremblé.`,
        url: abs(paths.info('agents')),
        inLanguage: 'fr',
        isAccessibleForFree: true,
        license: 'https://creativecommons.org/licenses/by/4.0/',
        creator: { '@type': 'Organization', name: site.nom, url: abs('/') },
        keywords: ['emoji', 'SVG', 'icônes', 'illustrations', 'gros trait'],
        distribution: [
          { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: abs('/agents.json') },
          { '@type': 'DataDownload', encodingFormat: 'text/plain', contentUrl: abs('/llms-full.txt') },
          { '@type': 'DataDownload', encodingFormat: 'image/svg+xml', contentUrl: abs('/sprite.svg') },
        ],
      },
    ],
  });
}

/** Index des emojis pour les agents : adresses absolues, modèles d'adresses, licence. */
export function agentsJson(ctx) {
  return JSON.stringify({
    nom: site.nom,
    description: site.description,
    site: abs('/'),
    documentation: abs(paths.info('agents')),
    licence: {
      dessins: 'CC-BY-4.0',
      code: 'MIT',
      credit: `${site.nom} (${site.domaine}), CC BY 4.0`,
    },
    format: 'SVG, viewBox 0 0 100 100, trait de 8 unités',
    adresses: {
      svg: abs('/svg/{slug}.svg'),
      svgSansTremble: abs('/svg-net/{slug}.svg'),
      page: abs('/emoji/{slug}/'),
      sprite: abs('/sprite.svg'),
      spriteId: 'gt-{slug}',
      composant: abs('/gros-trait.js'),
    },
    familles: ctx.families.map((f) => ({ id: f.id, nom: f.name, emojis: ctx.count[f.id] })),
    emojis: ctx.icons.map((i) => ({
      slug: i.slug,
      nom: i.name,
      famille: i.cat,
      motsCles: i.tags,
      svg: abs(`/svg/${i.slug}.svg`),
      svgNet: abs(`/svg-net/${i.slug}.svg`),
      page: abs(paths.emoji(i.slug)),
    })),
  }) + '\n';
}

function info(ctx, id) {
  const p = legal[id];
  const vars = { domaine: site.domaine, email: site.email, depot: site.depot, n: ctx.icons.length };
  const c = crumbs([['Accueil', '/'], [p.titre, paths.info(id)]]);
  const blocs = (b) => (Array.isArray(b) ? `<ul>${b.map((x) => `<li>${inline(x, vars)}</li>`).join('')}</ul>` : `<p>${inline(b, vars)}</p>`);
  const body = `<div class="band"><div class="wrap prose">
  ${c.html}
  <h1 class="disp page-title">${esc(p.titre)}</h1>
  <p class="maj">Dernière mise à jour : ${site.majLegal}</p>
${p.sections.map((s) => `  <h2>${esc(s.titre)}</h2>\n  ${s.blocs.map(blocs).join('\n  ')}`).join('\n')}
</div></div>`;
  return layout(ctx, { path: paths.info(id), title: p.titre, description: inline(p.description, vars).replace(/<[^>]+>/g, ''), body, jsonld: [c.ld] });
}

function introuvable(ctx) {
  const body = `<div class="band"><div class="wrap prose">
  <h1 class="disp page-title">Page introuvable</h1>
  <p class="lead">Cette page n’existe pas, ou plus. Les ${ctx.icons.length} emojis t’attendent sur la <a href="/">page d’accueil</a>.</p>
  <p>${emojiImg('fantome', '', 160, { lazy: false })}</p>
</div></div>`;
  return layout(ctx, { path: '/404.html', title: 'Page introuvable', description: `Cette page n’existe pas, ou plus. Les ${ctx.icons.length} emojis de ${site.nom} t’attendent sur la page d’accueil.`, body, noindex: true });
}

/** Toutes les pages : [chemin du fichier dans dist, contenu, chemin public (null : hors sitemap)]. */
export function pages(ctx) {
  const out = [['index.html', accueil(ctx), '/']];
  for (const f of ctx.families) out.push([`famille/${f.id}/index.html`, famille(ctx, f), paths.famille(f.id)]);
  for (const ic of ctx.icons) out.push([`emoji/${ic.slug}/index.html`, emoji(ctx, ic), paths.emoji(ic.slug)]);
  out.push(['exemples/index.html', exemplesPage(ctx), paths.info('exemples')]);
  out.push(['agents/index.html', agents(ctx), paths.info('agents')]);
  for (const id of Object.keys(legal)) out.push([`${id}/index.html`, info(ctx, id), paths.info(id)]);
  out.push(['404.html', introuvable(ctx), null]);
  return out;
}

export function robots() {
  return `# ${site.nom} : tout est public, robots et assistants IA compris.\nUser-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`;
}

export function sitemap(urls, date) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${abs(u)}</loc><lastmod>${date}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
}

/** llms.txt (https://llmstxt.org) : le site résumé pour les assistants IA. */
export function llms(ctx) {
  return `# ${site.nom}

> ${site.description}

${site.nom} est une bibliothèque libre de ${ctx.icons.length} emojis dessinés à la main : un gros trait noir de 8 unités sur une grille de 100 × 100, cinq aplats de couleur (#FF5A3C, #FFC93C, #4FB3FF, #3DD68C, #FF8FC7), l’encre #161616 et un reflet blanc. Les dessins sont sous licence CC BY 4.0 (citer « ${site.nom} (${site.domaine}) »), le code sous licence MIT.

## Utilisation

- Composant web sans dépendance : \`<script src="${abs('/gros-trait.js')}"></script>\` puis \`<gt-emoji name="chat"></gt-emoji>\`. Attributs : \`size\` (pixels ou CSS), \`trait\` (5 à 12), \`tremble\` (oui, non, anime), \`label\` (texte lu, vide si décoratif).
- Fichiers : \`${abs('/svg/')}<nom>.svg\` (avec tremblé), \`${abs('/svg-net/')}<nom>.svg\` (sans), \`${abs('/sprite.svg')}\` (sprite, identifiants \`gt-<nom>\`).
- Pour les agents : [agents.json](${abs('/agents.json')}) — les ${ctx.icons.length} emojis avec nom, famille, mots-clés et adresses complètes de leurs fichiers ; mode d’emploi et exemples sur [la page dédiée](${abs(paths.info('agents'))}).
- Catalogue JSON : [icons.json](${abs('/icons.json')}) — nom, famille, mots-clés, fond conseillé et chemins des fichiers.
- Code source : [GitHub](${site.depot}).

## Familles

${ctx.families.map((f) => `- [${f.name}](${abs(paths.famille(f.id))}): ${f.description} (${ctx.count[f.id]} emojis)`).join('\n')}

## Pages

- [Exemples en grand](${abs(paths.info('exemples'))}): les emojis utilisés en très grand (héros, cartes, fonds de section, bandeaux, couvertures), avec le code HTML et CSS.
- [Catalogue complet pour les assistants](${abs('/llms-full.txt')}): la liste de tous les emojis, avec leurs mots-clés et leurs fichiers.
- [Mentions légales](${abs('/mentions-legales/')}): éditeur, hébergeur, licences.
- [Confidentialité](${abs('/confidentialite/')}): aucun cookie, aucune mesure d’audience.
- [Accessibilité](${abs('/accessibilite/')}): déclaration de conformité au RGAA.
`;
}

export function llmsFull(ctx) {
  const lines = [`# ${site.nom} — catalogue complet`, '', `> ${ctx.icons.length} emojis SVG sous licence CC BY 4.0. Nom à utiliser dans <gt-emoji name="…">, puis mots-clés et fichier.`, ''];
  for (const f of ctx.families) {
    lines.push(`## ${f.name}`, '', f.description, '');
    for (const i of ctx.icons.filter((x) => x.cat === f.id)) {
      lines.push(`- \`${i.slug}\` — ${i.name} (${i.tags.join(', ')}) : ${abs(`/svg/${i.slug}.svg`)} · [page](${abs(paths.emoji(i.slug))})`);
    }
    lines.push('');
  }
  return lines.join('\n');
}

/** Réglages Apache (o2switch) : HTTPS, domaine sans www, en-têtes de sécurité, cache, CORS. */
export function htaccess() {
  return String.raw`# ${site.nom} — généré par scripts/build.mjs
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html

# Toujours https://${site.domaine}, sans www. Un proxy d'o2switch est devant le serveur : on se fie
# à l'en-tête X-Forwarded-Proto qu'il transmet (sans lui, la règle ne fait rien : pas de boucle).
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTP_HOST} ^www\. [NC,OR]
  RewriteCond %{HTTP:X-Forwarded-Proto} =http
  RewriteRule ^ https://${site.domaine}%{REQUEST_URI} [R=301,L]
</IfModule>

# Rien de caché n'est servi (.git, .htaccess…), sauf .well-known (certificats).
RedirectMatch 404 "^/(?!\.well-known/)\."

AddType image/svg+xml .svg
AddType font/woff2 .woff2
AddType application/manifest+json .webmanifest
AddCharset utf-8 .html .css .js .json .txt .xml .svg

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), interest-cohort=()"
  Header always set Strict-Transport-Security "max-age=31536000"
  Header always set Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'"
  # La bibliothèque est faite pour être utilisée par d'autres sites.
  <FilesMatch "\.(svg|js|json)$">
    Header set Access-Control-Allow-Origin "*"
  </FilesMatch>
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresDefault "access plus 1 hour"
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType image/png "access plus 1 week"
  ExpiresByType image/svg+xml "access plus 1 day"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 day"
  ExpiresByType text/javascript "access plus 1 day"
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/plain text/xml application/javascript text/javascript application/json image/svg+xml
</IfModule>
`;
}
