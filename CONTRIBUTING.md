# Ajouter ou corriger un dessin

Tous les dessins sont des données, dans `src/icons/<famille>.mjs`. Les fichiers SVG, le sprite,
`gros-trait.js` et le site sont fabriqués à partir d'eux : **ne jamais modifier `svg/`,
`svg-net/`, `sprite.svg`, `icons.json` ni `gros-trait.js` à la main.**

## Un dessin

```js
{
  slug: 'grenouille',          // nom du fichier et de <gt-emoji name="…"> : minuscules, chiffres, tirets
  name: 'Grenouille',          // nom affiché et lu par les lecteurs d'écran
  bg: ROUGE,                   // fond conseillé : ROUGE, JAUNE, BLEU, VERT ou ROSE
  tags: ['mare', 'crapaud'],   // au moins 2 mots-clés, en minuscules (recherche, SEO)
  zoom: 0.95,                  // facultatif : réduit (ou agrandit) le dessin vers le centre
  decale: [0, 2],              // facultatif : déplace le dessin
  parts: [ … ],                // les pièces, dessinées dans l'ordre (la dernière passe dessus)
}
```

La grille fait 100 × 100. Les couleurs viennent de `src/palette.mjs` et rien d'autre.

## Les pièces

Chaque pièce est `[type, tracé SVG, couleur?, largeur?]`.

| Type | Ce que c'est | Couleur |
| --- | --- | --- |
| `f` | forme pleine cernée d'encre (le cas général) | oui |
| `fe` | idem, avec des trous (règle evenodd : donut, anneau) | oui |
| `l` | trait d'encre (bouche, sourcils, ficelle) | non |
| `h` | reflet blanc, plus fin que le trait | non |
| `i` | forme pleine d'encre sans contour (yeux, points, trous) | non |
| `w` | forme pleine blanche sans contour (reflets d'yeux) | non |
| `c` | forme de couleur sans contour (motifs, joues, intérieur d'un cadran) | oui |
| `k` | trait de couleur, aussi fin qu'un reflet (motifs, coutures) | oui |
| `o` | tube : trait de couleur cerné d'encre (tige, anse, cordon) ; 4e valeur : largeur | oui |

`src/shapes.mjs` fournit des raccourcis pour les tracés : `cercle`, `ellipse`, `rect`, `poly`,
`etoile`, `regulier`, `coeur`, `goutte`, `rayons`, `scintille`, `festonne`, `tourne`, `zoome`,
`decale`, `miroir`, `tous`.

## Les règles du gros trait

Le trait est épais (8 par défaut, jusqu'à 12 au choix de l'utilisateur) et il est centré sur le
contour : il mange donc 4 à 6 unités à l'intérieur de chaque forme. D'où :

- des formes larges d'au moins 20 unités, sinon elles deviennent noires ;
- peu de traits d'encre (`l`) à l'intérieur des formes : préférer `k` (trait de couleur) ou `c` ;
- un dessin qui tient dans la grille même au trait de 12.

## Vérifier

```sh
npm run check                              # contrôle tous les dessins (couleur gardée, bords)
npm run check -- --detail                  # avec le score de chaque dessin
npm run planche -- --famille animaux       # planche PNG dans planches/, pour relire à l'œil
npm run planche -- --seulement chat,lion --trait 12
node scripts/marges.mjs                    # recadre automatiquement les dessins qui débordent
```

`npm run check` doit passer avant toute contribution : c'est lui que lance la CI.
Puis `npm run build` régénère la bibliothèque et le site.
