// Diaporama du hero de l'accueil, dans l'ordre d'affichage.
// La première image est préchargée dans le <head> (src/pages/index.astro) et affichée en priorité.
import highFive from '@assets/images/accueil/maitre-nageur-high-five-enfants-bord-piscine.jpg';
import mainTendue from '@assets/images/accueil/enfant-sous-l-eau-rejoint-main-maitre-nageur.jpg';
import bulles from '@assets/images/accueil/enfant-nage-sous-l-eau-bulles.jpg';
import planche from '@assets/images/accueil/fillette-sous-l-eau-planche-maitre-nageur.jpg';
import groupePlanches from '@assets/images/accueil/enfants-planches-vers-maitre-nageur.jpg';
import frite from '@assets/images/accueil/fillette-nage-frite-piscine-exterieure.jpg';
import vueDessus from '@assets/images/accueil/vue-dessus-maitre-nageur-enfants-palmes-frites.jpg';
import soutien from '@assets/images/accueil/maitre-nageur-soutient-petite-fille-bonnet.jpg';

export const heroImages = [
  {
    path: highFive,
    alt: {
      fr: 'Maître-nageur dans l’eau tapant dans la main de deux enfants au bord de la piscine',
      en: 'Instructor in the water giving a high five to two children at the poolside',
    },
  },
  {
    path: mainTendue,
    alt: {
      fr: 'Enfant nageant sous l’eau, bras tendu vers la main du maître-nageur',
      en: 'Child swimming underwater, reaching for the instructor’s hand',
    },
  },
  {
    path: bulles,
    alt: {
      fr: 'Jeune enfant nageant sous l’eau dans un nuage de bulles, guidé par le maître-nageur',
      en: 'Young child swimming underwater in a cloud of bubbles, guided by the instructor',
    },
  },
  {
    path: planche,
    alt: {
      fr: 'Fillette sous l’eau tenant une planche, face au maître-nageur',
      en: 'Girl underwater holding a float, facing the instructor',
    },
  },
  {
    path: groupePlanches,
    alt: {
      fr: 'Trois enfants nageant avec des planches vers le maître-nageur',
      en: 'Three children swimming with floats towards the instructor',
    },
  },
  {
    path: frite,
    alt: {
      fr: 'Fillette de dos nageant avec une frite dans une piscine extérieure',
      en: 'Girl seen from behind, swimming with a pool noodle in an outdoor pool',
    },
  },
  {
    path: vueDessus,
    alt: {
      fr: 'Vue du dessus : maître-nageur accompagnant deux enfants avec palmes et frites',
      en: 'Overhead view: instructor with two children using fins and pool noodles',
    },
  },
  {
    path: soutien,
    alt: {
      fr: 'Maître-nageur souriant soutenant une petite fille en bonnet et lunettes dans l’eau',
      en: 'Smiling instructor supporting a little girl in a swim cap and goggles',
    },
  },
];

// Mêmes réglages pour l'<Image>, le préchargement et les diapositives suivantes :
// les URL générées doivent être identiques pour que le préchargement serve.
// fit et position sont ceux que <Image> ajoute d'office en layout full-width ; getImage ne les ajoute pas.
// Largeurs : celles d'Astro par défaut jusqu'à 1668, plus 1920 pour les grands écrans.
export const heroImageOptions = {
  width: 1920,
  height: 1080,
  format: 'webp',
  quality: 70,
  layout: 'full-width',
  fit: 'cover',
  position: 'center',
  widths: [640, 750, 828, 1080, 1280, 1668, 1920],
} as const;
