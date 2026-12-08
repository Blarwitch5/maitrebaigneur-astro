// Dictionnaire source. en.ts doit avoir exactement les mêmes clés : le build échoue sinon.

const fr = {
  meta: {
    htmlLang: 'fr',
    ogLocale: 'fr_FR',
    defaultOgImageAlt:
      'Découvrez les cours de natation pour tous les âges chez Maître Baigneur - de la piscine pour les bébés nageurs dès 3 mois aux leçons de natation pour enfants et adultes débutants ou confirmés.',
    defaultOgDescription:
      'Cours de natation pour tous les âges chez Maître Baigneur - bébés nageurs dès 3 mois, enfants, adultes débutants ou confirmés. Maîtres nageurs qualifiés pour une expérience de natation optimale.',
    poolOgDescription:
      'Découvrez les cours de natation pour tous les âges chez Maître Baigneur - de la piscine pour les bébés nageurs dès 3 mois aux leçons de natation pour enfants et adultes débutants ou confirmés.',
  },
  jsonLd: {
    description:
      'Cours de natation pour tous les âges à Aix-en-Provence et ses environs. Bébés nageurs dès 3 mois, enfants, adultes débutants ou confirmés. Maîtres nageurs qualifiés.',
    catalogName: 'Prestations',
    services: {
      swimming: 'Cours de natation',
      baby: 'Cours bébé nageur',
      birthday: 'Aquaversaire',
      lifeguard: 'Événements & Sécurité',
    },
  },
  langSwitch: {
    // Libellé du lien qui mène vers l'autre langue, écrit dans cette autre langue.
    label: 'English',
    targetLang: 'en',
    flag: 'flag-gb',
  },
  header: {
    contact: 'Nous contacter',
  },
  sideNav: {
    dialog: 'Menu de navigation',
    nav: 'Navigation principale',
    newTab: ' (nouvel onglet)',
  },
  breadcrumbs: {
    label: "Fil d'Arianne",
    home: 'accueil',
  },
} as const;

export default fr;
