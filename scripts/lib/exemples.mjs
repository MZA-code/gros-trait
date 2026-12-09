/**
 * Les exemples de la page /exemples/ : des emojis en très grand, dans des blocs, des sections et
 * des fonds. Chaque exemple est montré en vrai sur la page, puis son code est donné tel quel :
 * le HTML et le CSS affichés sont exactement ceux qui dessinent la démo.
 */
export default [
  {
    id: 'heros',
    titre: 'Un héros qui déborde',
    texte: 'Le dessin dépasse du bloc et se fait couper par le bord. C’est ce qui donne l’effet « zoomé » : on ne voit qu’une partie de l’emoji, et il paraît énorme.',
    html: `<section class="gt-heros">
  <div>
    <h3>Le grand départ, c’est demain</h3>
    <p>Un bloc de couleur, un titre, et une fusée bien trop grande pour lui.</p>
  </div>
  <gt-emoji name="fusee" label=""></gt-emoji>
</section>`,
    css: `.gt-heros {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  overflow: hidden;
  background: #FFC93C;
  color: #161616;
  border: 6px solid #161616;
  border-radius: 32px;
  padding: clamp(24px, 5vw, 56px);
}
.gt-heros h3 {
  font: 400 clamp(30px, 5.5vw, 64px)/1.05 'Titan One', sans-serif;
  margin: 0 0 12px;
}
.gt-heros p { font-size: 19px; max-width: 28ch; margin: 0; }
.gt-heros gt-emoji {
  --gt-size: clamp(220px, 38vw, 460px);
  margin: -90px -110px -130px 0; /* il sort du bloc */
  transform: rotate(18deg);
}
@media (max-width: 640px) {
  .gt-heros { grid-template-columns: 1fr; }
  .gt-heros gt-emoji { --gt-size: 250px; justify-self: end; margin: -10px -50px -100px 0; }
}`,
  },
  {
    id: 'cartes',
    titre: 'Des cartes avec un autocollant géant',
    texte: 'Un gros emoji posé de travers, qui dépasse du haut de chaque carte, comme un autocollant. Les titres restent lisibles, le dessin fait tout le décor.',
    html: `<div class="gt-cartes">
  <article class="gt-carte" style="--fond:#4FB3FF">
    <gt-emoji name="cafe" label=""></gt-emoji>
    <h3>Pause café</h3>
    <p>Dix minutes, pas une de plus.</p>
  </article>
  <article class="gt-carte" style="--fond:#3DD68C">
    <gt-emoji name="ampoule" label=""></gt-emoji>
    <h3>Les idées</h3>
    <p>On note tout, on trie après.</p>
  </article>
  <article class="gt-carte" style="--fond:#FF8FC7">
    <gt-emoji name="trophee" label=""></gt-emoji>
    <h3>Le résultat</h3>
    <p>Ce qui marche, ce qui reste à faire.</p>
  </article>
</div>`,
    css: `.gt-cartes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 28px;
  padding-top: 90px;
}
.gt-carte {
  position: relative;
  background: var(--fond);
  color: #161616;
  border: 5px solid #161616;
  border-radius: 28px;
  padding: 110px 24px 24px;
  margin-top: 0;
}
.gt-carte gt-emoji {
  --gt-size: 190px;
  position: absolute;
  top: -95px;
  left: 14px;
  transform: rotate(-9deg);
}
.gt-carte:nth-child(even) gt-emoji { transform: rotate(8deg); }
.gt-carte h3 { font: 400 28px/1.1 'Titan One', sans-serif; margin: 0 0 6px; }
.gt-carte p { margin: 0; font-size: 17px; }`,
  },
  {
    id: 'fond',
    titre: 'Un fond de section',
    texte: 'Les fichiers SVG servent aussi d’image de fond : en grand, en quinconce, ils font un papier peint. Le texte se pose dans une bulle au-dessus.',
    html: `<section class="gt-fond">
  <div class="gt-bulle">
    <h3>Bonne fête !</h3>
    <p>Un motif de cœurs en 180 pixels, et un message au milieu.</p>
  </div>
</section>`,
    css: `.gt-fond {
  display: grid;
  place-items: center;
  min-height: 420px;
  padding: 32px 16px;
  border: 6px solid #161616;
  border-radius: 32px;
  background-color: #FF8FC7;
  background-image: url(/svg/coeur.svg), url(/svg/coeur-jaune.svg);
  background-size: 180px;
  background-position: 0 0, 90px 90px;
}
.gt-bulle {
  background: #FFF6E8;
  color: #161616;
  border: 6px solid #161616;
  border-radius: 28px;
  padding: 24px 32px;
  text-align: center;
  max-width: 420px;
}
.gt-bulle h3 { font: 400 clamp(32px, 6vw, 56px)/1 'Titan One', sans-serif; margin: 0 0 8px; }
.gt-bulle p { margin: 0; font-size: 18px; }`,
  },
  {
    id: 'bandeau',
    titre: 'Un bandeau d’appel',
    texte: 'Deux emojis géants calés dans les coins, coupés par les bords, autour d’un message et d’un bouton. Sur un aplat de couleur, le trait noir ressort encore plus (sur un fond noir, il disparaîtrait).',
    html: `<section class="gt-bandeau">
  <gt-emoji name="etincelles" label=""></gt-emoji>
  <h3>Prêt à dessiner gros ?</h3>
  <a href="/#emojis">Voir les {n} emojis</a>
  <gt-emoji name="soleil" label=""></gt-emoji>
</section>`,
    css: `.gt-bandeau {
  position: relative;
  overflow: hidden;
  background: #FF5A3C;
  color: #161616;
  border: 6px solid #161616;
  border-radius: 32px;
  padding: 64px clamp(16px, 25vw, 330px);
  text-align: center;
}
.gt-bandeau h3 {
  position: relative;
  font: 400 clamp(28px, 5vw, 52px)/1.05 'Titan One', sans-serif;
  margin: 0 0 22px;
}
.gt-bandeau a {
  position: relative;
  display: inline-block;
  background: #FFC93C;
  color: #161616;
  border: 4px solid #161616;
  border-radius: 999px;
  padding: 14px 24px;
  font-weight: 700;
  text-decoration: none;
}
.gt-bandeau gt-emoji { --gt-size: clamp(170px, 27vw, 330px); position: absolute; }
.gt-bandeau gt-emoji:first-child { left: -50px; bottom: -90px; transform: rotate(-14deg); }
.gt-bandeau gt-emoji:last-child { right: -70px; top: -80px; transform: rotate(12deg); }
@media (max-width: 640px) {
  .gt-bandeau { padding: 130px 16px; }
  .gt-bandeau gt-emoji { --gt-size: 180px; }
  .gt-bandeau gt-emoji:first-child { left: -40px; bottom: -70px; }
  .gt-bandeau gt-emoji:last-child { right: -50px; top: -60px; }
}`,
  },
  {
    id: 'couverture',
    titre: 'Une couverture d’article',
    texte: 'À la place d’une photo : un aplat de couleur et un seul emoji, énorme, qui sort par le bas. Pour un blog, une newsletter ou une vignette de vidéo.',
    html: `<figure class="gt-couverture">
  <gt-emoji name="pizza" label=""></gt-emoji>
  <figcaption>La pizza du vendredi</figcaption>
</figure>`,
    css: `.gt-couverture {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  margin: 0;
  background: #4FB3FF;
  border: 6px solid #161616;
  border-radius: 32px;
}
.gt-couverture gt-emoji {
  position: absolute;
  width: 62%;
  height: auto;
  aspect-ratio: 1;
  left: 38%;
  top: 22%;
  transform: rotate(-16deg);
}
.gt-couverture figcaption {
  position: absolute;
  left: 5%;
  top: 8%;
  max-width: 45%;
  font: 400 clamp(22px, 5vw, 60px)/1.05 'Titan One', sans-serif;
  color: #FFC93C;
  -webkit-text-stroke: 0.16em #161616;
  paint-order: stroke fill;
}`,
  },
  {
    id: 'vide',
    titre: 'Une page vide ou une erreur',
    texte: 'Quand il n’y a rien à montrer, un grand dessin dit les choses plus gentiment qu’un long message. Ici, l’emoji porte un texte (label) parce qu’il fait partie du message.',
    html: `<div class="gt-vide">
  <gt-emoji name="fantome" label="Un fantôme"></gt-emoji>
  <h3>Il n’y a plus personne ici</h3>
  <p>Ta liste est vide. Ajoute un premier élément pour commencer.</p>
</div>`,
    css: `.gt-vide {
  text-align: center;
  padding: 40px 16px;
  border: 6px dashed currentColor;
  border-radius: 32px;
}
.gt-vide gt-emoji { --gt-size: clamp(180px, 40vw, 300px); }
.gt-vide h3 { font: 400 clamp(26px, 4vw, 40px)/1.1 'Titan One', sans-serif; margin: 16px 0 8px; }
.gt-vide p { margin: 0; font-size: 18px; }`,
  },
];
