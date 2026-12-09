/**
 * Réglages du site vitrine (gros-trait.fr). À adapter avant la mise en ligne si le domaine
 * ou l'adresse de contact changent : tout le site, le sitemap et les mentions en dépendent.
 */
export default {
  nom: 'Gros Trait',
  domaine: 'gros-trait.fr',
  url: 'https://gros-trait.fr',
  email: 'contact@gros-trait.fr',
  depot: 'https://github.com/MZA-code/gros-trait',
  description:
    'Des emojis dessinés au gros trait noir, avec des aplats de couleur francs. Gratuits, en SVG, avec un composant <gt-emoji> sans dépendance.',
  /** Date des textes légaux (affichée sur les pages). */
  majLegal: '8 décembre 2026',
  /** Emoji du logo et de l'icône d'onglet. */
  logo: 'etoile',
  /**
   * Search Console : inutile si le domaine est validé par DNS (recommandé). Sinon, coller ici le
   * code de la balise « google-site-verification » (seulement le contenu de content="…").
   */
  googleVerification: '',
};
