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
    id: 'blanc-heros',
    fond: 'blanc',
    titre: 'Sur fond blanc : un héros sans cadre',
    texte: 'Pas besoin de bloc de couleur : sur une page blanche, le trait noir suffit à détacher les dessins. Trois emojis qui se chevauchent forment une petite scène à côté du titre.',
    html: `<section class="gt-scene-heros">
  <div>
    <h3>Les vacances commencent ici</h3>
    <p>Réserve ton voyage en trois minutes, on s’occupe du reste.</p>
    <a href="/#emojis">Partir</a>
  </div>
  <div class="gt-scene">
    <gt-emoji name="soleil" label="" class="gt-s1"></gt-emoji>
    <gt-emoji name="valise" label="" class="gt-s2"></gt-emoji>
    <gt-emoji name="avion" label="" class="gt-s3"></gt-emoji>
  </div>
</section>`,
    css: `.gt-scene-heros {
  display: grid;
  grid-template-columns: 1fr minmax(0, 500px);
  gap: 32px;
  align-items: center;
  color: #161616;
}
.gt-scene-heros h3 {
  font: 400 clamp(32px, 5.5vw, 64px)/1.05 'Titan One', sans-serif;
  margin: 0 0 14px;
}
.gt-scene-heros p { font-size: 19px; margin: 0 0 24px; max-width: 30ch; }
.gt-scene-heros a {
  display: inline-block;
  background: #FFC93C;
  color: #161616;
  border: 4px solid #161616;
  border-radius: 999px;
  padding: 14px 28px;
  font-weight: 700;
  text-decoration: none;
}
/* La scène : un carré, et des emojis placés en pourcentages */
.gt-scene { position: relative; aspect-ratio: 1; }
.gt-scene gt-emoji { position: absolute; height: auto; aspect-ratio: 1; }
.gt-s1 { width: 52%; top: 4%; right: 0; }
.gt-s2 { width: 66%; left: 16%; bottom: 2%; transform: rotate(6deg); }
.gt-s3 { width: 48%; left: 2%; top: 16%; transform: rotate(-14deg); }
@media (max-width: 640px) {
  .gt-scene-heros { grid-template-columns: 1fr; }
}`,
  },
  {
    id: 'blanc-liste',
    fond: 'blanc',
    titre: 'Sur fond blanc : une liste d’avantages',
    texte: 'Trois colonnes, un emoji de 150 pixels au-dessus de chaque titre, aucune carte autour. Les petits angles opposés évitent l’effet « rangée d’icônes ».',
    html: `<ul class="gt-avantages">
  <li><gt-emoji name="eclair" label=""></gt-emoji><h3>Rapide</h3><p>Tout est prêt en moins d’une minute.</p></li>
  <li><gt-emoji name="cadenas" label=""></gt-emoji><h3>Protégé</h3><p>Tes données restent chez toi.</p></li>
  <li><gt-emoji name="cadeau" label=""></gt-emoji><h3>Gratuit</h3><p>Pas d’essai, pas de carte bancaire.</p></li>
</ul>`,
    css: `.gt-avantages {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 40px 32px;
  list-style: none;
  margin: 0;
  padding: 0;
  color: #161616;
}
.gt-avantages gt-emoji { --gt-size: 150px; transform: rotate(-8deg); }
.gt-avantages li:nth-child(2) gt-emoji { transform: rotate(7deg); }
.gt-avantages h3 { font: 400 30px/1.1 'Titan One', sans-serif; margin: 14px 0 6px; }
.gt-avantages p { margin: 0; font-size: 17px; }`,
  },
  {
    id: 'compo-fete',
    titre: 'Une composition de fête',
    texte: 'Quatre emojis de tailles très différentes, serrés les uns contre les autres : un gâteau au centre, un ballon derrière, un cadeau devant, des étincelles pour finir. On dirait une seule illustration.',
    html: `<section class="gt-fete">
  <h3>Joyeux anniversaire !</h3>
  <div class="gt-fete-scene">
    <gt-emoji name="ballon" label="" class="gt-f1"></gt-emoji>
    <gt-emoji name="etincelles" label="" class="gt-f2"></gt-emoji>
    <gt-emoji name="gateau" label="" class="gt-f3"></gt-emoji>
    <gt-emoji name="cadeau" label="" class="gt-f4"></gt-emoji>
  </div>
</section>`,
    css: `.gt-fete {
  overflow: hidden;
  background: #3DD68C;
  color: #161616;
  border: 6px solid #161616;
  border-radius: 32px;
  padding: 36px 16px 0;
  text-align: center;
}
.gt-fete h3 { font: 400 clamp(30px, 5.5vw, 60px)/1.05 'Titan One', sans-serif; margin: 0; }
.gt-fete-scene {
  position: relative;
  width: min(100%, 660px);
  aspect-ratio: 4 / 3;
  margin: 8px auto -4%; /* le bas de la scène passe sous le bord */
}
.gt-fete-scene gt-emoji { position: absolute; height: auto; aspect-ratio: 1; }
.gt-f1 { width: 40%; left: 6%; top: 2%; transform: rotate(-12deg); }
.gt-f2 { width: 22%; right: 12%; top: 4%; }
.gt-f3 { width: 64%; left: 16%; bottom: 0; }
.gt-f4 { width: 36%; right: 2%; bottom: 0; transform: rotate(9deg); }`,
  },
  {
    id: 'compo-duo',
    fond: 'blanc',
    titre: 'Sur fond blanc : un duo qui se chevauche',
    texte: 'Deux emojis seulement, l’un devant l’autre, penchés dans des sens opposés. Le plus petit passe devant : c’est lui qui donne la profondeur.',
    html: `<figure class="gt-duo">
  <div class="gt-duo-scene">
    <gt-emoji name="cafe" label="" class="gt-d1"></gt-emoji>
    <gt-emoji name="croissant" label="" class="gt-d2"></gt-emoji>
  </div>
  <figcaption>La pause de 10 h</figcaption>
</figure>`,
    css: `.gt-duo { margin: 0; text-align: center; color: #161616; }
.gt-duo-scene {
  position: relative;
  width: min(100%, 460px);
  aspect-ratio: 5 / 4;
  margin: 0 auto;
}
.gt-duo-scene gt-emoji { position: absolute; height: auto; aspect-ratio: 1; }
.gt-d1 { width: 70%; left: 0; top: 0; transform: rotate(-8deg); }
.gt-d2 { width: 58%; right: 0; bottom: 0; transform: rotate(-24deg); }
.gt-duo figcaption { font: 400 clamp(28px, 5vw, 48px)/1.1 'Titan One', sans-serif; margin-top: 8px; }`,
  },
  {
    id: 'fond',
    titre: 'Un fond de section',
    texte: 'Huit cœurs géants rangés en damier derrière le texte, coupés par les bords : ça fait un papier peint, et il suit les réglages du trait et du tremblé. (Une image de fond en CSS, avec background-image: url(coeur.svg), marche aussi sans JavaScript, mais elle reste figée.)',
    html: `<section class="gt-fond">
  <div class="gt-motif">
    <gt-emoji name="coeur" label=""></gt-emoji>
    <gt-emoji name="coeur-jaune" label=""></gt-emoji>
    <gt-emoji name="coeur" label=""></gt-emoji>
    <gt-emoji name="coeur-jaune" label=""></gt-emoji>
    <gt-emoji name="coeur-jaune" label=""></gt-emoji>
    <gt-emoji name="coeur" label=""></gt-emoji>
    <gt-emoji name="coeur-jaune" label=""></gt-emoji>
    <gt-emoji name="coeur" label=""></gt-emoji>
  </div>
  <div class="gt-bulle">
    <h3>Bonne fête !</h3>
    <p>Huit cœurs en très grand, et un message au milieu.</p>
  </div>
</section>`,
    css: `.gt-fond {
  position: relative;
  overflow: hidden;
  display: grid;
  place-items: center;
  min-height: 420px;
  padding: 32px 16px;
  border: 6px solid #161616;
  border-radius: 32px;
  background: #FF8FC7;
}
.gt-motif {
  position: absolute;
  inset: -40px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}
.gt-motif gt-emoji { width: 100%; height: auto; aspect-ratio: 1; transform: rotate(-10deg); }
.gt-motif gt-emoji:nth-child(even) { transform: rotate(12deg); }
@media (max-width: 720px) {
  .gt-motif { grid-template-columns: repeat(2, 1fr); }
}
.gt-bulle {
  position: relative;
  background: #FFF6E8;
  color: #161616;
  border: 6px solid #161616;
  border-radius: 28px;
  padding: 24px 32px;
  text-align: center;
  max-width: 480px;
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
