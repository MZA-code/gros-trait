# Gros Trait

**234 emojis** dessinés au gros trait noir, avec des aplats de couleur francs et un léger tremblé,
comme un petit dessin au feutre agrandi au maximum. Gratuits, en SVG, avec un composant
`<gt-emoji>` sans dépendance.

Site : **[gros-trait.fr](https://gros-trait.fr)** — recherche, une page par emoji, téléchargement.

![La page d'accueil de gros-trait.fr](docs/captures/accueil.png)

Les 9 familles : visages (33), cœurs & symboles (36), nature & météo (34), animaux (25),
nourriture (27), objets (34), voyages & transports (15), sport & loisirs (16) et étrange (14).

Tous les dessins suivent les mêmes règles, pour aller ensemble :

- une grille de 100 × 100 ;
- un trait de 8 unités partout, bouts et angles arrondis, réglable de 5 à 12 ;
- 5 couleurs (`#FF5A3C`, `#FFC93C`, `#4FB3FF`, `#3DD68C`, `#FF8FC7`), plus l'encre `#161616` et le blanc ;
- un ou deux reflets blancs, en haut à gauche ;
- aucun dégradé, aucune ombre.

![Les 234 emojis de Gros Trait](apercu.png)

## Le site en images

| Le catalogue, avec recherche et réglages | La page d'un emoji |
| --- | --- |
| ![Recherche, familles, épaisseur du trait et tremblé au-dessus de la grille des emojis](docs/captures/catalogue.png) | ![La page de l'emoji Chat : grand dessin, mots-clés, réglages, aperçu aux petites tailles](docs/captures/emoji.png) |
| **Les exemples en grand** | **La page pour les agents IA** |
| ![La page « Exemples en grand » : un bloc jaune avec une fusée géante qui déborde](docs/captures/exemples.png) | ![La page « Pour les agents IA » : adresses des fichiers, index JSON et exemples](docs/captures/agents.png) |
| **Sur mobile** | |
| <img src="docs/captures/mobile.png" alt="La page d'accueil sur un écran de téléphone" width="240"> | |

## Utilisation

Gros Trait n'est pas fait pour des icônes de 16 pixels : le trait est pensé pour être agrandi, dans
un bandeau, une carte, un fond de section ou une couverture, quitte à déborder du bloc. La page
**[Exemples en grand](https://gros-trait.fr/exemples/)** montre dix mises en page (sur fond blanc, sur aplat de couleur, seuls ou en composition), avec leur code
HTML et CSS à copier.

```css
.heros { overflow: hidden; }
.heros gt-emoji { --gt-size: 460px; margin: -90px -110px -130px 0; transform: rotate(18deg); }
```

### Le composant `<gt-emoji>`

```html
<script src="gros-trait.js"></script>

<p>J'adore ce dessin <gt-emoji name="coeur"></gt-emoji></p>
<gt-emoji name="chat" size="96"></gt-emoji>
<gt-emoji name="flamme" size="64" tremble="anime"></gt-emoji>
```

| Attribut | Valeurs | Par défaut |
| --- | --- | --- |
| `name` | le nom de fichier sans `.svg` (`coeur`, `chat`, `pizza`…) | — |
| `size` | un nombre (pixels) ou une taille CSS (`2em`, `48px`) | `1.25em` |
| `trait` | l'épaisseur du trait, de 5 à 12 | `8` |
| `tremble` | `oui`, `non` ou `anime` (le trait « bout » en continu) | `oui` |
| `label` | le texte lu par les lecteurs d'écran ; vide = décoratif | le nom de l'emoji |

L'animation s'arrête d'elle-même si la personne a demandé à réduire les animations dans son système.
Le fichier contient tous les dessins (environ 110 ko, 30 ko compressé) et n'appelle aucun service extérieur.

### Les fichiers SVG

```html
<img src="svg/fusee.svg" alt="Fusée" width="64" height="64">
```

`svg/` contient les dessins avec le tremblé, `svg-net/` les mêmes sans (pour l'impression ou les
outils qui ignorent les filtres SVG).

### Le sprite

```html
<svg width="48" height="48"><use href="sprite.svg#gt-cactus"/></svg>
```

### En JavaScript

```js
GrosTrait.toSvg('cafe', { trait: 10, tremble: true }); // le code SVG d'un emoji
GrosTrait.icons;                                       // la liste complète
```

`icons.json` donne le catalogue : nom, famille, mots-clés, couleur de fond conseillée, fichiers.

### Pour les agents IA

Un assistant ou un script trouve un emoji et récupère son SVG en deux requêtes, sans clé ni compte :

- `https://gros-trait.fr/agents.json` : les 234 emojis avec leur nom, leur famille, leurs mots-clés
  (en français) et les adresses complètes de leurs fichiers, plus les modèles d'adresses et la licence ;
- `https://gros-trait.fr/svg/{slug}.svg` (avec tremblé) et `https://gros-trait.fr/svg-net/{slug}.svg` (sans) ;
- `llms.txt` et `llms-full.txt` pour les modèles qui lisent le site.

```sh
curl -s https://gros-trait.fr/agents.json | jq -r '.emojis[] | select(.nom == "Fusée") | .svg'
curl -O https://gros-trait.fr/svg/fusee.svg
```

Mode d'emploi complet, exemples JavaScript et Python et consigne prête à donner à un assistant :
[gros-trait.fr/agents](https://gros-trait.fr/agents/).

## Fabriquer

Node.js 24 ou plus (`.nvmrc`). Les dessins sont des données, dans `src/icons/` :
voir [CONTRIBUTING.md](CONTRIBUTING.md) pour en ajouter ou en corriger.

```sh
npm install
npm run check        # contrôle les dessins (tenue au gros trait, marges)
npm run planche      # planche PNG de contrôle dans planches/
npm run build:lib    # régénère la bibliothèque : gros-trait.js, svg/, svg-net/, sprite.svg, icons.json, apercu.png
npm run build        # la bibliothèque, puis le site complet dans dist/
npm run dev          # sert dist/ sur http://localhost:4173
npm run verify       # check + build + contrôle de dist/ (liens, métadonnées, sitemap)
npm run a11y         # accessibilité (axe-core) et fonctions du site, dans Chrome
npm run captures     # captures d'écran du README dans docs/captures/ (Chrome)
```

| Dossier | Contenu |
| --- | --- |
| `src/icons/` | les dessins, une famille par fichier |
| `src/palette.mjs`, `src/shapes.mjs` | la palette et les formes de base |
| `src/gros-trait.template.js` | le composant, avant d'y injecter les dessins |
| `src/site.mjs`, `src/site/` | réglages, styles, script et textes légaux du site |
| `scripts/` | contrôle, planches, build, serveur local, vérifications |
| `docs/deploiement.md` | mise en ligne sur o2switch |
| `docs/captures/` | les captures d'écran de ce README |

## Le site

Le site est statique et ne dépose aucun cookie : pas de mesure d'audience, pas de service tiers,
polices hébergées sur place. Il comprend une page par famille et par emoji, les mentions légales,
la politique de confidentialité, la déclaration d'accessibilité (RGAA), un sitemap, un
`robots.txt`, un `llms.txt` et une page avec son index `agents.json` pour les assistants IA, des données structurées (schema.org) et une
image de partage par page. Chaque envoi sur `main` le reconstruit et le publie
(voir [docs/deploiement.md](docs/deploiement.md)).

## Licence

- **Dessins** : [CC BY 4.0](LICENSE-DESSINS.md). Utilisation libre, même commerciale, en citant
  « Gros Trait (gros-trait.fr) ».
- **Code** : [MIT](LICENSE).
- **Polices** du site et des images : Titan One et Rubik, SIL Open Font License 1.1.
