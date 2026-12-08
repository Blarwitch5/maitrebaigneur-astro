import type { ImageMetadata } from 'astro';

import endouceurImg from '../images/niveaux/niveau-0-baigneur-en-douceur.jpg';
import miniBaigneurImg from '../images/niveaux/niveau-1-mini-baigneur.jpg';
import petitBaigneurImg from '../images/niveaux/niveau-2-petit-baigneur.jpg';
import moyenBaigneurImg from '../images/niveaux/niveau-3-moyen-baigneur.jpg';
import grandBaigneurImg from '../images/niveaux/niveau-4-grand-baigneur.jpg';
import adulteImg from '../images/niveaux/niveau-adultes.jpg';
import superBaigneurImg from '../images/niveaux/niveau-super-baigneur.jpg';

interface Level {
  slug: string;
  name: string;
  /** Présent seulement quand le site le dit déjà. Pas d'âge inventé. */
  age?: string;
  criterion: string;
  image: {
    path: ImageMetadata;
    alt: string;
  };
  /** Texte sur la photo quand le niveau n'a pas de citation (carte adulte). */
  desc?: string;
  /** Phrase à la première personne, sur la photo : le parent y reconnaît son enfant. */
  quote?: string;
  /** Information pratique propre au groupe, mise en avant au-dessus des prérequis. */
  note?: {
    icon: string;
    text: string;
  };
  /** Ce que le baigneur sait déjà faire pour entrer dans le groupe. */
  prerequisites: string[];
  /** Ce qu'il saura faire en sortant du groupe. */
  objectives: string[];
}

const levels: Level[] = [
  {
    slug: 'baigneur-en-douceur',
    name: 'Baigneur en douceur',
    age: 'Dès 2 ans et demi',
    criterion: 'Débutant pas en confiance',
    image: {
      path: endouceurImg,
      alt: 'Enfant assis au bord du bassin tapant dans la main du maître-nageur',
    },
    quote: 'Je débute, j’ai encore un peu peur de l’eau.',
    note: {
      icon: 'duo',
      text: 'Un parent peut accompagner son enfant dans l’eau, au moins pour le premier cours.',
    },
    prerequisites: [
      'Mon enfant n’ose pas encore mettre volontairement la tête sous l’eau',
      'Mon enfant appréhende la piscine et a besoin de prendre confiance',
    ],
    objectives: [
      'Accepter le matériel pédagogique pour gagner en autonomie',
      'Mettre volontairement la tête sous l’eau',
      'Apprendre à souffler dans l’eau et éviter de boire la tasse par le nez',
    ],
  },
  {
    slug: 'mini-baigneur',
    name: 'Mini Baigneur',
    age: 'Dès 3 ans',
    criterion: 'Nage encore avec des brassards',
    image: {
      path: miniBaigneurImg,
      alt: 'Enfant sous l’eau avec lunettes et planche',
    },
    quote: 'Je nage avec des brassards et je mets la tête sous l’eau tout seul\u00A0!',
    note: {
      icon: 'safety',
      text: 'Dès 3 ans, votre enfant acquiert les réflexes anti\u2011noyade avec «\u00A0Savoir Se Sauver\u00A0!\u00A0».',
    },
    prerequisites: [
      'Mon enfant met volontairement la tête sous l’eau',
      'Mon enfant maîtrise son expiration dans l’eau et ne boit plus la tasse par le nez',
      'Mon enfant se déplace avec des brassards',
    ],
    objectives: [
      'Apprendre à se déplacer seul sur 3 à 4 mètres',
      'Maîtriser son immersion pendant 5 à 10 secondes',
    ],
  },
  {
    slug: 'petit-baigneur',
    name: 'Petit Baigneur',
    criterion: 'Reste facilement 3 à 5 secondes sous l’eau',
    image: {
      path: petitBaigneurImg,
      alt: 'Fillette sur le dos, la tête soutenue par le maître-nageur',
    },
    quote: 'Je saute et je me déplace sur 3 à 4 mètres sans matériel\u00A0!',
    prerequisites: [
      'Mon enfant sait se déplacer seul sur 3 à 4 mètres',
      'Mon enfant maîtrise son immersion pendant 5 à 10 secondes',
    ],
    objectives: [
      'Se déplacer sur 8 à 10 mètres sans matériel et sans paniquer',
      'Découvrir et maîtriser le cycle respiratoire',
    ],
  },
  {
    slug: 'moyen-baigneur',
    name: 'Moyen Baigneur',
    criterion: 'Nage sans matériel et se sauve seul',
    image: {
      path: moyenBaigneurImg,
      alt: 'Enfant nageant vers le maître-nageur, une frite posée sur la tête',
    },
    quote: 'Je nage seul, sans matériel, sur 8 à 10 mètres\u00A0!',
    prerequisites: [
      'Mon enfant sait nager sur 8 à 10 mètres sans matériel et sans paniquer',
      'Mon enfant sait reprendre sa respiration plusieurs fois pendant son déplacement',
    ],
    objectives: [
      'Perfectionner son cycle respiratoire',
      'Découvrir et apprendre la brasse',
      'Découvrir et apprendre le dos crawlé',
    ],
  },
  {
    slug: 'grand-baigneur',
    name: 'Grand Baigneur',
    criterion: 'Sait nager et veut le crawl',
    image: {
      path: grandBaigneurImg,
      alt: 'Maître-nageur tapant dans la main d’un enfant qui nage',
    },
    quote: 'Je nage en brasse et en dos sur toute la longueur du bassin\u00A0!',
    prerequisites: [
      'Mon enfant sait nager toute la longueur du bassin en brasse',
      'Mon enfant sait nager toute la longueur du bassin en dos crawlé',
    ],
    objectives: [
      'Perfectionner la brasse et le dos crawlé',
      'Découvrir et apprendre le crawl',
    ],
  },
  {
    slug: 'super-baigneur',
    name: 'Super Baigneur',
    criterion: 'Vise les quatre nages',
    image: {
      path: superBaigneurImg,
      alt: 'Enfants nageant le crawl et le papillon entre deux lignes d’eau',
    },
    quote: 'Je maîtrise le crawl, la brasse et le dos crawlé sur toute la longueur du bassin\u00A0!',
    prerequisites: [
      'Mon enfant sait nager toute la longueur du bassin en crawl',
      'Mon enfant maîtrise également la brasse et le dos crawlé',
    ],
    objectives: [
      'Perfectionner sa technique en crawl',
      'Découvrir et apprendre le papillon',
    ],
  },
  {
    slug: 'adulte',
    name: 'Adulte',
    age: 'Tout âge',
    criterion: 'Veut confirmer sa nage',
    image: {
      path: adulteImg,
      alt: 'Femme souriante au bonnet violet nageant dans la piscine',
    },
    desc: 'Laissez-nous confirmer votre nage, travailler le geste juste pour plus d’aisance et de confort. «\u00A0Il n’y a pas d’âge pour apprendre les 4 nages\u00A0». Découvrez ou redécouvrez le plaisir de nager quel que soit votre âge…',
    prerequisites: ['Je sais nager et je veux perfectionner ma nage'],
    objectives: [
      'Travailler le geste juste pour plus d’aisance',
      'Découvrir ou redécouvrir les 4 nages',
    ],
  },
];

export default levels;
export type { Level };
