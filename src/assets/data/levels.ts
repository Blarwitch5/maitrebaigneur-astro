import type { ImageMetadata } from 'astro';

import endouceurImg from '../images/niveaux/0_endouceur-baigneurs.jpg';
import miniBaigneurImg from '../images/niveaux/1_mini-baigneurs.jpg';
import petitBaigneurImg from '../images/niveaux/2_petits-baigneurs.jpg';
import moyenBaigneurImg from '../images/niveaux/3_moyens-baigneurs.jpg';
import grandBaigneurImg from '../images/niveaux/4_grands-baigneurs.jpg';
import adulteImg from '../images/niveaux/5_adultes.jpg';
import superBaigneurImg from '../images/niveaux/7_super-baigneurs.jpg';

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
  desc: string;
  hints: string[];
}

const levels: Level[] = [
  {
    slug: 'baigneur-en-douceur',
    name: 'Baigneur en douceur',
    age: 'Dès 2 ans et demi',
    criterion: 'Débutant pas en confiance',
    image: {
      path: endouceurImg,
      alt: 'Petit baigneur reposant sa tête sur ses mains au bord de la piscine, lunettes sur la tête',
    },
    desc: 'Découverte du milieu aquatique dès 2 ans et demi, avec la possibilité d’être accompagné d’un parent dans l’eau\u00A0!',
    hints: [
      'Mon enfant a peur de la piscine\u00A0?',
      'Mon enfant ne met pas la tête dans l’eau\u00A0?',
    ],
  },
  {
    slug: 'mini-baigneur',
    name: 'Mini Baigneur',
    age: 'Dès 3 ans',
    criterion: 'Nage encore avec des brassards',
    image: {
      path: miniBaigneurImg,
      alt: 'Petit baigneur souriant, lunettes sur la tête, accroché au bord de la piscine',
    },
    desc: 'Pour les premiers «\u00A0ploufs\u00A0» des Mini-Baigneurs, dites «\u00A0au revoir aux brassards\u00A0» ! Dès 3 ans, nous vous proposons les réflexes anti-noyade avec «\u00A0Savoir Se Sauver\u00A0!\u00A0».',
    hints: [
      'Mon enfant nage avec des brassards\u00A0?',
      'Mon enfant met la tête dans l’eau volontairement 1 ou 2 secondes\u00A0?',
    ],
  },
  {
    slug: 'petit-baigneur',
    name: 'Petit Baigneur',
    criterion: 'Reste facilement 3 à 5 secondes sous l’eau',
    image: {
      path: petitBaigneurImg,
      alt: 'Enfant de dos s’apprêtant à sauter dans la piscine',
    },
    desc: '«\u00A0Le sourire des enfants\u00A0» restera toujours notre priorité ! Nous pensons qu’apprendre à nager c’est bien, mais apprendre en s’amusant c’est mieux !',
    hints: [
      'Mon enfant reste facilement entre 3 et 5 secondes sous l’eau\u00A0?',
      'Objectif\u00A0: savoir se sauver sur 8 à 10 mètres sans paniquer\u00A0!',
    ],
  },
  {
    slug: 'moyen-baigneur',
    name: 'Moyen Baigneur',
    criterion: 'Nage sans matériel et se sauve seul',
    image: {
      path: moyenBaigneurImg,
      alt: 'Petite fille sous l’eau passant dans un cerceau',
    },
    desc: 'Vos enfants sont à l’aise dans l’eau, mais quelques leçons sont nécessaires pour la mise en place des bons mouvements de la brasse et du dos crawlé.',
    hints: [
      'Mon enfant nage sans matériel\u00A0?',
      'Mon enfant sait se sauver tout seul sur 8 à 10 mètres\u00A0?',
      'Objectif\u00A0: apprendre les jambes de brasse\u00A0!',
    ],
  },
  {
    slug: 'grand-baigneur',
    name: 'Grand Baigneur',
    criterion: 'Sait nager et veut le crawl',
    image: {
      path: grandBaigneurImg,
      alt: 'Garçon au bord de la piscine portant des palmes',
    },
    desc: 'Laissez-nous confirmer votre nage, travailler le geste juste pour plus d’aisance et de confort. Mise en place des 3 nages codifiées, dos, brasse et crawl.',
    hints: ['Je sais nager mais je veux améliorer mes nages, en particulier le crawl\u00A0?'],
  },
  {
    slug: 'super-baigneur',
    name: 'Super Baigneur',
    criterion: 'Vise les quatre nages',
    image: {
      path: superBaigneurImg,
      alt: 'Quatre enfants nagent le crawl dans un bassin, entre deux lignes d’eau',
    },
    desc: 'Je travaille le perfectionnement du crawl, de la brasse et du dos, ainsi que l’initiation au papillon. L’apprentissage se fait de manière progressive, avec des exercices adaptés à l’âge et au niveau de chacun. L’objectif est de développer la technique, la confiance dans l’eau et l’autonomie du baigneur.',
    hints: ['Objectif 4 nages\u00A0!'],
  },
  {
    slug: 'adulte',
    name: 'Adulte',
    age: 'Tout âge',
    criterion: 'Veut confirmer sa nage',
    image: {
      path: adulteImg,
      alt: 'Femme adulte au bonnet bleu, dans l’eau, appuyée au bord du bassin',
    },
    desc: 'Laissez-nous confirmer votre nage, travailler le geste juste pour plus d’aisance et de confort. «\u00A0Il n’y a pas d’âge pour apprendre les 4 nages\u00A0». Découvrez ou redécouvrez le plaisir de nager quel que soit votre âge…',
    hints: ['Je sais nager mais je veux perfectionner ma nage\u00A0?'],
  },
];

export default levels;
export type { Level };
