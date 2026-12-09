/**
 * Textes des pages d'information. Une chaîne est un paragraphe, un tableau est une liste.
 * Liens : [texte](adresse). Variables : {domaine}, {email}, {depot}, {n} (nombre d'emojis).
 */
export default {
  'mentions-legales': {
    titre: 'Mentions légales',
    description: 'Éditeur, hébergeur et licences du site {domaine}.',
    sections: [
      {
        titre: 'Éditeur du site',
        blocs: [
          '{domaine} est un site personnel, édité à titre non professionnel par un particulier.',
          'Conformément à la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique (LCEN), l’éditeur a choisi de préserver son anonymat. Ses coordonnées ont été communiquées à l’hébergeur, qui les tient à la disposition des autorités.',
          'Directeur de la publication : l’éditeur du site, joignable à {email}.',
        ],
      },
      {
        titre: 'Hébergeur',
        blocs: [
          [
            'o2switch, SAS au capital de 100 000 €',
            'Chemin des Pardiaux, 63000 Clermont-Ferrand, France',
            'Téléphone : 04 44 44 60 40',
            'RCS Clermont-Ferrand, SIRET 510 909 807 00032',
            'Site : [www.o2switch.fr](https://www.o2switch.fr)',
          ],
        ],
      },
      {
        titre: 'Propriété intellectuelle et licences',
        blocs: [
          'Les {n} emojis de Gros Trait sont des dessins originaux. Ils sont publiés sous licence [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr) (CC BY 4.0) : tu peux les utiliser, les modifier et les partager, y compris pour un usage commercial, à condition de citer « Gros Trait ({domaine}) ».',
          'Le code (le composant gros-trait.js et les scripts de fabrication) est publié sous [licence MIT](https://opensource.org/license/mit). Les sources sont sur [GitHub]({depot}).',
          'Polices : Titan One et Rubik, sous licence SIL Open Font License 1.1.',
        ],
      },
      {
        titre: 'Signaler un problème',
        blocs: [
          'Un dessin te semble déplacé, ou porte atteinte à tes droits ? Écris à {email} en indiquant l’adresse de la page : il sera examiné et, si besoin, retiré rapidement.',
        ],
      },
      {
        titre: 'Données personnelles et cookies',
        blocs: ['Le site ne dépose aucun cookie et ne mesure pas l’audience. Tout est expliqué dans la [politique de confidentialité](/confidentialite/).'],
      },
    ],
  },

  confidentialite: {
    titre: 'Confidentialité',
    description: 'Aucun cookie, aucune mesure d’audience, aucun service tiers : ce que {domaine} fait, et ne fait pas, de tes données.',
    sections: [
      {
        titre: 'En bref',
        blocs: [
          [
            'Aucun cookie, aucune publicité, aucune mesure d’audience, aucun compte.',
            'Aucun service tiers : polices, images et scripts sont tous servis par le site lui-même.',
            'Rien n’est enregistré dans ton navigateur.',
          ],
        ],
      },
      {
        titre: 'Responsable du traitement',
        blocs: ['L’éditeur du site (voir les [mentions légales](/mentions-legales/)), joignable à {email}.'],
      },
      {
        titre: 'Journaux de l’hébergeur',
        blocs: [
          'Comme tout hébergeur, o2switch enregistre des journaux techniques (adresse IP, date, page demandée, navigateur) pour assurer la sécurité et le bon fonctionnement de ses serveurs. Ils sont conservés selon sa politique et ses obligations légales, puis supprimés. L’éditeur ne s’en sert pas pour suivre les visiteurs.',
          'Base légale : l’intérêt légitime de l’éditeur à faire fonctionner et à protéger le site (article 6.1.f du RGPD).',
        ],
      },
      {
        titre: 'Recherche, réglages et copie',
        blocs: [
          'La recherche d’emojis, le réglage du trait et du tremblé se font entièrement dans ton navigateur : rien n’est envoyé au serveur, et rien n’est gardé d’une visite à l’autre.',
          'Le bouton « Copier » écrit le code dans ton presse-papiers, seulement quand tu cliques dessus. Le site ne lit jamais ton presse-papiers.',
        ],
      },
      {
        titre: 'Polices de caractères',
        blocs: ['Les polices sont hébergées sur le serveur du site : aucune requête n’est envoyée à Google Fonts ni à un autre service.'],
      },
      {
        titre: 'Si tu utilises les emojis sur ton site',
        blocs: [
          'Le composant gros-trait.js fonctionne sans connexion à un service extérieur : il contient tous les dessins et ne transmet aucune donnée. Si tu le charges depuis {domaine}, ce sont tes visiteurs qui interrogent le serveur, et seuls les journaux de l’hébergeur décrits plus haut s’appliquent. Pour l’éviter, copie le fichier sur ton propre site.',
        ],
      },
      {
        titre: 'Tes droits',
        blocs: [
          'Tu disposes d’un droit d’accès, de rectification, d’effacement, de limitation et d’opposition. Comme le site ne conserve aucune donnée permettant de t’identifier, il n’est en pratique pas possible de retrouver des informations à ton sujet (article 11 du RGPD).',
          'Pour toute question, écris à {email}. Tu peux aussi adresser une réclamation à la [CNIL](https://www.cnil.fr/fr/plaintes).',
        ],
      },
      {
        titre: 'Modifications',
        blocs: ['Si le fonctionnement du site change, par exemple avec l’ajout d’une mesure d’audience, cette page sera mise à jour avant la mise en service.'],
      },
    ],
  },

  accessibilite: {
    titre: 'Accessibilité',
    description: 'Déclaration d’accessibilité de {domaine} : état de conformité au RGAA, résultats des tests et contact.',
    sections: [
      {
        titre: 'Engagement',
        blocs: [
          'L’éditeur s’efforce de rendre {domaine} accessible à toutes et à tous, en suivant le référentiel général d’amélioration de l’accessibilité ([RGAA 4.1.2](https://accessibilite.numerique.gouv.fr/)). Un site personnel n’y est pas obligé par la loi : c’est un choix.',
        ],
      },
      {
        titre: 'État de conformité',
        blocs: [
          '{domaine} est partiellement conforme au RGAA 4.1.2. Aucun audit complet n’a encore été réalisé par un organisme indépendant : les résultats ci-dessous viennent d’une auto-évaluation.',
        ],
      },
      {
        titre: 'Résultats des tests',
        blocs: [
          'Auto-évaluation réalisée en décembre 2026 sur les pages types : accueil, page d’une famille, page d’un emoji et pages d’information. Points vérifiés :',
          [
            'audit automatique avec axe-core sur chaque page type, en thème clair et en thème sombre, sans erreur restante ;',
            'navigation complète au clavier, avec un focus toujours visible et un lien d’évitement vers le contenu ;',
            'contrastes des textes et des composants ;',
            'structure des titres, langue de la page, fil d’Ariane et intitulés des liens et des boutons ;',
            'chaque emoji porte un nom lu par les lecteurs d’écran ; les emojis purement décoratifs sont masqués ;',
            'le tremblé animé n’est jamais lancé tout seul, et il s’arrête si le système demande de réduire les animations ;',
            'affichage jusqu’à 320 pixels de large et zoom à 200 %.',
          ],
        ],
      },
      {
        titre: 'Contenus non accessibles',
        blocs: [
          [
            'Les tests avec des lecteurs d’écran (NVDA, VoiceOver) n’ont pas encore été menés.',
            'Les fichiers SVG téléchargés portent le nom de l’emoji dans un élément title ; il revient à chaque site qui les utilise de leur donner une alternative adaptée à son contexte.',
          ],
        ],
      },
      {
        titre: 'Établissement de cette déclaration',
        blocs: [
          [
            'Déclaration établie le 8 décembre 2026.',
            'Technologies utilisées : HTML, CSS, SVG et JavaScript.',
            'Outils : axe-core, Puppeteer (Chrome) et navigation au clavier.',
          ],
        ],
      },
      {
        titre: 'Retour d’information et contact',
        blocs: ['Si tu n’arrives pas à accéder à un contenu ou à un service, écris à {email} : une solution te sera proposée.'],
      },
      {
        titre: 'Voies de recours',
        blocs: [
          'Si tu as signalé un défaut d’accessibilité sans obtenir de réponse satisfaisante, tu peux saisir le [Défenseur des droits](https://formulaire.defenseurdesdroits.fr/), ou lui écrire gratuitement, sans affranchissement : Défenseur des droits, Libre réponse 71120, 75342 Paris CEDEX 07.',
        ],
      },
    ],
  },
};
