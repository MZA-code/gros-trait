import { ENCRE, BLANC, ROUGE, JAUNE, BLEU, VERT, ROSE } from '../palette.mjs';
import { cercle, ellipse, rect, poly, etoile, scintille, festonne, tous, tourne, transforme } from '../shapes.mjs';

const COEUR = 'M50 88 C22 70 8 52 14 35 C20 18 42 16 50 33 C58 16 80 18 86 35 C92 52 78 70 50 88Z';
/** Le même dessin tourné d'un demi-tour (pouce vers le bas). */
const retourne = (parts) => parts.map((p) => [p[0], transforme(p[1], { rot: 180 }), ...p.slice(2)]);

/** Famille « Cœurs & symboles ». Voir CONTRIBUTING.md pour le sens de chaque pièce. */
export default [
  {
    slug: 'coeur',
    name: 'Cœur',
    bg: JAUNE,
    tags: ['amour', 'love', 'rouge', 'passion'],
    parts: [
      ['f', 'M50 88 C22 70 8 52 14 35 C20 18 42 16 50 33 C58 16 80 18 86 35 C92 52 78 70 50 88Z', ROUGE],
      ['h', 'M24 36 Q25 28 33 25'],
    ],
  },
  {
    slug: 'coeur-rose',
    name: 'Cœur rose',
    bg: VERT,
    tags: ['amour', 'tendresse', 'mignon', 'love'],
    parts: [
      ['f', 'M50 88 C22 70 8 52 14 35 C20 18 42 16 50 33 C58 16 80 18 86 35 C92 52 78 70 50 88Z', ROSE],
      ['h', 'M24 36 Q25 28 33 25'],
    ],
  },
  {
    slug: 'coeur-jaune',
    name: 'Cœur jaune',
    bg: VERT,
    tags: ['amitié', 'soleil', 'joie', 'love'],
    parts: [
      ['f', 'M50 88 C22 70 8 52 14 35 C20 18 42 16 50 33 C58 16 80 18 86 35 C92 52 78 70 50 88Z', JAUNE],
      ['h', 'M24 36 Q25 28 33 25'],
    ],
  },
  {
    slug: 'coeur-vert',
    name: 'Cœur vert',
    bg: ROUGE,
    tags: ['nature', 'écologie', 'amour', 'love'],
    parts: [
      ['f', 'M50 88 C22 70 8 52 14 35 C20 18 42 16 50 33 C58 16 80 18 86 35 C92 52 78 70 50 88Z', VERT],
      ['h', 'M24 36 Q25 28 33 25'],
    ],
  },
  {
    slug: 'coeur-bleu',
    name: 'Cœur bleu',
    bg: JAUNE,
    tags: ['confiance', 'calme', 'amour', 'love'],
    parts: [
      ['f', 'M50 88 C22 70 8 52 14 35 C20 18 42 16 50 33 C58 16 80 18 86 35 C92 52 78 70 50 88Z', BLEU],
      ['h', 'M24 36 Q25 28 33 25'],
    ],
  },
  {
    slug: 'coeur-brise',
    name: 'Cœur brisé',
    bg: JAUNE,
    tags: ['rupture', 'chagrin', 'peine de cœur', 'triste'],
    parts: [
      ['f', 'M46 88 C18 70 4 52 10 35 C16 18 38 16 46 33 L40 48 L50 60 L42 74Z', ROUGE],
      ['f', 'M54 33 C62 16 84 18 90 35 C96 52 82 70 54 88 L50 74 L58 60 L48 48Z', ROUGE],
      ['h', 'M20 38 Q21 30 29 27'],
    ],
  },
  {
    slug: 'deux-coeurs',
    name: 'Deux cœurs',
    bg: VERT,
    tags: ['amour', 'couple', 'love', 'tendresse'],
    parts: [
      ['f', 'M34 54.7 C19.4 45.4 12.2 36 15.3 27.2 C18.4 18.3 29.8 17.3 34 26.1 C38.2 17.3 49.6 18.3 52.7 27.2 C55.8 36 48.6 45.4 34 54.7Z', ROSE],
      ['f', 'M62 84.3 C44.6 73.2 36 62 39.7 51.5 C43.4 40.9 57 39.7 62 50.2 C67 39.7 80.6 40.9 84.3 51.5 C88 62 79.4 73.2 62 84.3Z', ROUGE],
      ['h', 'M50 52 Q51 47 56 45'],
    ],
  },
  {
    slug: 'etoile',
    name: 'Étoile',
    bg: VERT,
    tags: ['favori', 'star', 'note', 'brillant'],
    parts: [
      ['f', 'M50 8 L61 38 L93 38 L67 57 L77 88 L50 69 L23 88 L33 57 L7 38 L39 38Z', JAUNE],
      ['h', 'M30 43 L40 43'],
    ],
  },
  {
    slug: 'etincelles',
    name: 'Étincelles',
    bg: ROUGE,
    tags: ['magie', 'brillant', 'nouveau', 'paillettes'],
    parts: [
      ['f', scintille(38, 58, 30, 0.32), JAUNE],
      ['f', scintille(74, 24, 15, 0.36), JAUNE],
      ['f', scintille(78, 76, 12, 0.36), ROSE],
    ],
  },
  {
    slug: 'eclair',
    name: 'Éclair',
    bg: BLEU,
    tags: ['énergie', 'rapide', 'orage', 'électricité'],
    zoom: 0.99,
    parts: [
      ['f', 'M58 6 L20 56 L46 56 L36 94 L80 40 L54 40 L64 6Z', JAUNE],
      ['h', 'M50 20 L40 34'],
    ],
  },
  {
    slug: 'flamme',
    name: 'Flamme',
    bg: ROSE,
    tags: ['feu', 'chaud', 'tendance', 'hot'],
    zoom: 0.99,
    parts: [
      ['f', 'M50 6 Q70 30 78 52 Q86 80 60 92 Q50 96 40 92 Q14 80 22 54 Q26 40 36 30 Q38 46 46 48 Q42 26 50 6Z', ROUGE],
      ['f', 'M50 54 Q64 66 62 78 Q58 88 50 88 Q42 88 38 78 Q36 66 50 54Z', JAUNE],
      ['h', 'M30 60 Q28 70 32 78'],
    ],
  },
  {
    slug: 'boum',
    name: 'Boum',
    bg: ROSE,
    tags: ['explosion', 'choc', 'bang', 'collision'],
    parts: [
      ['f', etoile(50, 50, 42, 31, 8), ROUGE],
      ['f', etoile(50, 50, 24, 19, 8, -67.5), JAUNE],
    ],
  },
  {
    slug: 'bulle',
    name: 'Bulle',
    bg: VERT,
    tags: ['message', 'discussion', 'parler', 'chat'],
    parts: [
      ['f', 'M50 12 Q90 12 90 44 Q90 74 54 74 L32 90 L36 72 Q10 66 10 44 Q10 12 50 12Z', BLANC],
      ['i', 'M28 44 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0'],
      ['i', 'M45 44 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0'],
      ['i', 'M62 44 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0'],
    ],
  },
  {
    slug: 'exclamation',
    name: 'Exclamation',
    bg: BLEU,
    tags: ['attention', 'important', 'alerte', 'point'],
    parts: [
      ['f', 'M50 8 H50 A10 10 0 0 1 60 18 V56 A10 10 0 0 1 50 66 H50 A10 10 0 0 1 40 56 V18 A10 10 0 0 1 50 8Z', ROUGE],
      ['f', 'M41 82 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0', ROUGE],
      ['h', 'M47 18 L47 30'],
    ],
  },
  {
    slug: 'question',
    name: 'Question',
    bg: JAUNE,
    tags: ['interrogation', 'aide', 'pourquoi', 'point'],
    zoom: 0.82,
    parts: [
      ['o', 'M30 32 Q30 12 50 12 Q70 12 70 30 Q70 44 50 52 L50 64', BLEU, 12],
      ['f', 'M42 84 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0', BLEU],
    ],
  },
  {
    slug: 'musique',
    name: 'Musique',
    bg: JAUNE,
    tags: ['note', 'chanson', 'mélodie', 'son'],
    parts: [
      ['f', 'M39 22 L81 12 L81 26 L39 36Z', ENCRE],
      ['l', 'M39 72 L39 24 M81 62 L81 14'],
      ['f', ellipse(27, 74, 13, 10), ROSE],
      ['f', ellipse(69, 64, 13, 10), ROSE],
      ['h', 'M20 72 Q22 67 27 66'],
    ],
  },
  {
    slug: 'valide',
    name: 'Validé',
    bg: ROSE,
    tags: ['ok', 'coche', 'oui', 'terminé'],
    parts: [
      ['f', 'M10 50 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0', VERT],
      ['o', 'M30 52 L44 66 L70 36', BLANC, 10],
    ],
  },
  {
    slug: 'erreur',
    name: 'Erreur',
    bg: VERT,
    tags: ['non', 'croix', 'faux', 'annuler'],
    parts: [
      ['f', 'M10 50 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0', ROUGE],
      ['o', 'M35 35 L65 65 M65 35 L35 65', BLANC, 10],
    ],
  },
  {
    slug: 'zzz',
    name: 'Zzz',
    bg: ROUGE,
    tags: ['dormir', 'sommeil', 'ennui', 'dodo'],
    zoom: 0.86,
    parts: [
      ['o', 'M14 60 L40 60 L14 88 L40 88', BLEU, 6],
      ['o', 'M50 36 L70 36 L50 58 L70 58', BLEU, 6],
      ['o', 'M76 12 L90 12 L76 28 L90 28', BLEU, 5],
    ],
  },
  {
    slug: 'cible',
    name: 'Cible',
    bg: BLEU,
    tags: ['objectif', 'but', 'viser', 'mille'],
    parts: [
      ['f', cercle(50, 50, 40), ROUGE],
      ['c', cercle(50, 50, 27), BLANC],
      ['c', cercle(50, 50, 14), ROUGE],
      ['h', 'M22 42 Q24 30 34 23'],
    ],
  },
  {
    slug: 'attention',
    name: 'Attention',
    bg: ROUGE,
    tags: ['danger', 'avertissement', 'prudence', 'alerte'],
    parts: [
      ['f', poly([50, 10], [90, 84], [10, 84]), JAUNE],
      ['l', 'M50 36 L50 58'],
      ['i', cercle(50, 71, 5.5)],
    ],
  },
  {
    slug: 'info',
    name: 'Info',
    bg: JAUNE,
    tags: ['information', 'aide', 'à savoir', 'renseignement'],
    parts: [
      ['f', cercle(50, 50, 40), BLEU],
      ['w', cercle(50, 29, 7)],
      ['w', rect(43, 42, 14, 34, 5)],
      ['h', 'M22 42 Q24 30 34 23'],
    ],
  },
  {
    slug: 'interdit',
    name: 'Interdit',
    bg: BLEU,
    tags: ['défendu', 'non', 'stop', 'pas le droit'],
    parts: [
      ['f', cercle(50, 50, 40), ROUGE],
      ['c', cercle(50, 50, 26), BLANC],
      ['c', tourne(rect(20, 42, 60, 16), 45), ROUGE],
      ['h', 'M20 44 Q22 30 32 22'],
    ],
  },
  {
    slug: 'paix',
    name: 'Paix',
    bg: ROSE,
    tags: ['peace', 'hippie', 'non-violence', 'symbole'],
    parts: [
      ['f', cercle(50, 50, 40), BLEU],
      ['l', 'M50 12 L50 88 M50 52 L24 76 M50 52 L76 76'],
      ['h', 'M22 42 Q24 30 34 23'],
    ],
  },
  {
    slug: 'yin-yang',
    name: 'Yin et yang',
    bg: VERT,
    tags: ['équilibre', 'zen', 'tao', 'harmonie'],
    parts: [
      ['f', cercle(50, 50, 40), BLANC],
      ['c', 'M50 10 A40 40 0 0 1 50 90 A20 20 0 0 1 50 50 A20 20 0 0 0 50 10Z', ENCRE],
      ['l', cercle(50, 50, 40)],
      ['i', cercle(50, 30, 6)],
      ['w', cercle(50, 70, 6)],
    ],
  },
  {
    slug: 'infini',
    name: 'Infini',
    bg: JAUNE,
    tags: ['toujours', 'éternel', 'sans fin', 'math'],
    zoom: 0.86,
    parts: [
      ['o', 'M50 50 C38 26 12 28 12 50 C12 72 38 74 50 50 C62 26 88 28 88 50 C88 72 62 74 50 50Z', ROSE, 9],
    ],
  },
  {
    slug: 'fleche',
    name: 'Flèche',
    bg: JAUNE,
    tags: ['direction', 'suivant', 'droite', 'aller'],
    parts: [
      ['f', poly([10, 38], [52, 38], [52, 16], [90, 50], [52, 84], [52, 62], [10, 62]), ROUGE],
      ['h', 'M18 47 L36 47'],
    ],
  },
  {
    slug: 'recharger',
    name: 'Recharger',
    bg: VERT,
    tags: ['actualiser', 'boucle', 'recommencer', 'synchroniser'],
    parts: [
      ['o', 'M78 52 A28 28 0 1 1 63 27', BLEU, 10],
      ['f', poly([76, 34], [52, 36], [66, 12]), BLEU],
    ],
  },
  {
    slug: 'pouce-haut',
    name: 'Pouce levé',
    bg: BLEU,
    tags: ['j’aime', 'ok', 'bravo', 'like'],
    parts: [
      ['f', rect(12, 46, 18, 42, 4), ROUGE],
      ['f', 'M36 46 L44 18 Q47 9 55 12 Q62 15 59 26 L56 42 L78 42 Q88 42 86 52 L82 80 Q80 88 72 88 L36 88Z', JAUNE],
      ['l', 'M60 56 L82 56 M60 70 L80 70'],
      ['h', 'M48 22 L46 30'],
    ],
  },
  {
    slug: 'pouce-bas',
    name: 'Pouce baissé',
    bg: ROUGE,
    tags: ['bof', 'non', 'je n’aime pas', 'dislike'],
    parts: retourne([
      ['f', rect(12, 46, 18, 42, 4), BLEU],
      ['f', 'M36 46 L44 18 Q47 9 55 12 Q62 15 59 26 L56 42 L78 42 Q88 42 86 52 L82 80 Q80 88 72 88 L36 88Z', JAUNE],
      ['l', 'M60 56 L82 56 M60 70 L80 70'],
    ]),
  },
  {
    slug: 'cent',
    name: 'Cent pour cent',
    bg: JAUNE,
    tags: ['100', 'parfait', 'top', 'score'],
    parts: [
      ['l', 'M14 28 L22 22 L22 62'],
      ['l', ellipse(46, 42, 10, 19)],
      ['l', ellipse(75, 42, 10, 19)],
      ['k', 'M14 76 Q50 70 86 76 M20 88 Q50 82 80 88', ROUGE],
    ],
  },
  {
    slug: 'bulle-pensee',
    name: 'Bulle de pensée',
    bg: ROSE,
    tags: ['penser', 'rêver', 'idée', 'réflexion'],
    zoom: 0.93,
    parts: [
      ['f', cercle(14, 86, 4.5), BLANC],
      ['f', cercle(26, 74, 7), BLANC],
      ['f', festonne(54, 40, 33, 9, 1.1), BLANC],
    ],
  },
  {
    slug: 'coeur-noir',
    name: 'Cœur noir',
    bg: ROSE,
    tags: ['amour', 'gothique', 'sombre', 'love'],
    parts: [
      ['f', COEUR, ENCRE],
      ['h', 'M24 36 Q25 28 33 25'],
    ],
  },
  {
    slug: 'coeur-blanc',
    name: 'Cœur blanc',
    bg: BLEU,
    tags: ['amour', 'pureté', 'tendresse', 'love'],
    parts: [
      ['f', COEUR, BLANC],
    ],
  },
  {
    slug: 'coeur-fleche',
    name: 'Cœur et flèche',
    bg: VERT,
    tags: ['cupidon', 'saint-valentin', 'amour', 'coup de foudre'],
    parts: [
      ['l', 'M12 80 L30 66'],
      ['f', poly([10, 70], [20, 72], [22, 82], [14, 88]), JAUNE],
      ['f', transforme(COEUR, { zoom: 0.82, dy: -2 }), ROUGE],
      ['l', 'M66 40 L80 29'],
      ['f', poly([90, 18], [70, 24], [84, 38]), JAUNE],
      ['h', 'M30 38 Q31 31 38 28'],
    ],
  },
  {
    slug: 'plus',
    name: 'Plus',
    bg: ROSE,
    tags: ['ajouter', 'nouveau', 'positif', 'addition'],
    parts: [
      ['f', poly([39, 12], [61, 12], [61, 39], [88, 39], [88, 61], [61, 61], [61, 88], [39, 88], [39, 61], [12, 61], [12, 39], [39, 39]), VERT],
      ['h', 'M47 20 L47 32'],
    ],
  },
];
