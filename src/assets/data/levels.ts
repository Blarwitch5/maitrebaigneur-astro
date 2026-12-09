import type { ImageMetadata } from 'astro';

import endouceurImg from '../images/niveaux/niveau-0-baigneur-en-douceur.jpg';
import miniBaigneurImg from '../images/niveaux/niveau-1-mini-baigneur.jpg';
import petitBaigneurImg from '../images/niveaux/niveau-2-petit-baigneur.jpg';
import moyenBaigneurImg from '../images/niveaux/niveau-3-moyen-baigneur.jpg';
import grandBaigneurImg from '../images/niveaux/niveau-4-grand-baigneur.jpg';
import adulteImg from '../images/niveaux/niveau-adultes.jpg';
import superBaigneurImg from '../images/niveaux/niveau-super-baigneur.jpg';

import type { Locale, Localized } from '@i18n/index';

interface LevelData {
  slug: string;
  /** Nom du groupe : nom de marque, identique dans les deux langues. */
  name: string;
  /** Autre nom sous lequel les familles connaissent ce groupe. */
  alias?: Localized;
  age?: Localized;
  criterion: Localized;
  image: { path: ImageMetadata; alt: Localized };
  desc?: Localized;
  quote?: Localized;
  note?: { icon: string; text: Localized };
  prerequisites: Localized<string[]>;
  objectives: Localized<string[]>;
}

interface Level {
  slug: string;
  name: string;
  /** Autre nom sous lequel les familles connaissent ce groupe. */
  alias?: string;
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

const levelsData: LevelData[] = [
  {
    slug: 'baigneur-en-douceur',
    name: 'Baigneur en douceur',
    alias: { fr: 'cours parent-enfant', en: 'parent-and-child class' },
    age: { fr: 'Dès 2 ans et demi', en: 'From 2½ years old' },
    criterion: { fr: 'Débutant pas en confiance', en: 'Beginner, not yet confident' },
    image: {
      path: endouceurImg,
      alt: {
        fr: 'Enfant assis au bord du bassin tapant dans la main du maître-nageur',
        en: 'Child sitting at the poolside giving the instructor a high five',
      },
    },
    quote: {
      fr: 'Je débute, j’ai encore un peu peur de l’eau.',
      en: 'I’m just starting and I’m still a little scared of the water.',
    },
    note: {
      icon: 'duo',
      text: {
        fr: 'C’est notre cours parent-enfant : un parent peut accompagner son enfant dans l’eau pour qu’il prenne confiance.',
        en: 'This is our parent-and-child class: a parent can join their child in the water to help them feel confident.',
      },
    },
    prerequisites: {
      fr: [
        'Mon enfant n’ose pas encore mettre volontairement la tête sous l’eau',
        'Mon enfant appréhende la piscine et a besoin de prendre confiance',
      ],
      en: [
        'My child does not yet dare to put their head under water',
        'My child is wary of the pool and needs to build confidence',
      ],
    },
    objectives: {
      fr: [
        'Accepter le matériel pédagogique pour gagner en autonomie',
        'Mettre volontairement la tête sous l’eau',
        'Apprendre à souffler dans l’eau et éviter de boire la tasse par le nez',
      ],
      en: [
        'Get used to the teaching equipment to become more independent',
        'Put their head under water on their own',
        'Learn to blow out in the water and stop swallowing water through the nose',
      ],
    },
  },
  {
    slug: 'mini-baigneur',
    name: 'Mini Baigneur',
    age: { fr: 'Dès 3 ans', en: 'From 3 years old' },
    criterion: { fr: 'Nage encore avec des brassards', en: 'Still swims with armbands' },
    image: {
      path: miniBaigneurImg,
      alt: {
        fr: 'Garçon souriant accroché au bord du bassin, lunettes bleues sur le front',
        en: 'Smiling boy holding on to the pool edge, blue goggles on his forehead',
      },
    },
    quote: {
      fr: 'Je nage avec des brassards et je mets la tête sous l’eau tout seul !',
      en: 'I swim with armbands and I put my head under water by myself!',
    },
    note: {
      icon: 'safety',
      text: {
        fr: 'Dès 3 ans, votre enfant acquiert les réflexes anti‑noyade avec « Savoir Se Sauver ! ».',
        en: 'From 3 years old, your child learns life-saving reflexes with our « Savoir Se Sauver ! » programme.',
      },
    },
    prerequisites: {
      fr: [
        'Mon enfant met volontairement la tête sous l’eau',
        'Mon enfant maîtrise son expiration dans l’eau et ne boit plus la tasse par le nez',
        'Mon enfant se déplace avec des brassards',
      ],
      en: [
        'My child puts their head under water on their own',
        'My child controls breathing out in the water and no longer swallows water through the nose',
        'My child moves around with armbands',
      ],
    },
    objectives: {
      fr: [
        'Apprendre à se déplacer seul sur 3 à 4 mètres',
        'Maîtriser son immersion pendant 5 à 10 secondes',
      ],
      en: [
        'Learn to swim 3 to 4 metres unaided',
        'Stay under water with control for 5 to 10 seconds',
      ],
    },
  },
  {
    slug: 'petit-baigneur',
    name: 'Petit Baigneur',
    criterion: {
      fr: 'Nage sous l’eau sans matériel',
      en: 'Swims under water without equipment',
    },
    image: {
      path: petitBaigneurImg,
      alt: {
        fr: 'Fillette sur le dos, la tête soutenue par le maître-nageur',
        en: 'Girl floating on her back, her head supported by the instructor',
      },
    },
    quote: {
      fr: 'Je saute et je me déplace sur 3 à 4 mètres sans matériel !',
      en: 'I jump in and swim 3 to 4 metres without any equipment!',
    },
    prerequisites: {
      fr: [
        'Mon enfant sait se déplacer seul sur 3 à 4 mètres',
        'Mon enfant maîtrise son immersion pendant 5 à 10 secondes',
      ],
      en: [
        'My child can swim 3 to 4 metres unaided',
        'My child can stay under water with control for 5 to 10 seconds',
      ],
    },
    objectives: {
      fr: [
        'Se déplacer sur 8 à 10 mètres sans matériel et sans paniquer',
        'Découvrir et maîtriser le cycle respiratoire',
      ],
      en: [
        'Swim 8 to 10 metres without equipment and without panicking',
        'Discover and master the breathing cycle',
      ],
    },
  },
  {
    slug: 'moyen-baigneur',
    name: 'Moyen Baigneur',
    criterion: { fr: 'Nage seul, j’apprends la brasse', en: 'Swims alone, learning breaststroke' },
    image: {
      path: moyenBaigneurImg,
      alt: {
        fr: 'Enfant nageant vers le maître-nageur, une frite posée sur la tête',
        en: 'Child swimming towards the instructor with a pool noodle on their head',
      },
    },
    quote: {
      fr: 'Je nage seul, sans matériel, sur 8 à 10 mètres !',
      en: 'I swim 8 to 10 metres on my own, without equipment!',
    },
    prerequisites: {
      fr: [
        'Mon enfant sait nager sur 8 à 10 mètres sans matériel et sans paniquer',
        'Mon enfant sait reprendre sa respiration plusieurs fois pendant son déplacement',
      ],
      en: [
        'My child can swim 8 to 10 metres without equipment and without panicking',
        'My child can take several breaths while swimming',
      ],
    },
    objectives: {
      fr: [
        'Perfectionner son cycle respiratoire',
        'Découvrir et apprendre la brasse',
        'Découvrir et apprendre le dos crawlé',
      ],
      en: [
        'Improve their breathing cycle',
        'Discover and learn breaststroke',
        'Discover and learn backstroke',
      ],
    },
  },
  {
    slug: 'grand-baigneur',
    name: 'Grand Baigneur',
    criterion: {
      fr: 'Nage la brasse, j’apprends le crawl',
      en: 'Swims breaststroke, learning front crawl',
    },
    image: {
      path: grandBaigneurImg,
      alt: {
        fr: 'Maître-nageur tapant dans la main d’un enfant qui nage',
        en: 'Instructor giving a high five to a swimming child',
      },
    },
    quote: {
      fr: 'Je nage en brasse et en dos sur toute la longueur du bassin !',
      en: 'I swim a full length of the pool in breaststroke and backstroke!',
    },
    prerequisites: {
      fr: [
        'Mon enfant sait nager toute la longueur du bassin en brasse',
        'Mon enfant sait nager toute la longueur du bassin en dos crawlé',
      ],
      en: [
        'My child can swim a full length of the pool in breaststroke',
        'My child can swim a full length of the pool in backstroke',
      ],
    },
    objectives: {
      fr: ['Perfectionner la brasse et le dos crawlé', 'Découvrir et apprendre le crawl'],
      en: ['Improve breaststroke and backstroke', 'Discover and learn front crawl'],
    },
  },
  {
    slug: 'super-baigneur',
    name: 'Super Baigneur',
    criterion: { fr: 'Vise les quatre nages', en: 'Working towards all four strokes' },
    image: {
      path: superBaigneurImg,
      alt: {
        fr: 'Enfants nageant le crawl et le papillon entre deux lignes d’eau',
        en: 'Children swimming front crawl and butterfly between two lane ropes',
      },
    },
    quote: {
      fr: 'Je maîtrise le crawl, la brasse et le dos crawlé sur toute la longueur du bassin !',
      en: 'I can swim a full length in front crawl, breaststroke and backstroke!',
    },
    prerequisites: {
      fr: [
        'Mon enfant sait nager toute la longueur du bassin en crawl',
        'Mon enfant maîtrise également la brasse et le dos crawlé',
      ],
      en: [
        'My child can swim a full length of the pool in front crawl',
        'My child is also confident in breaststroke and backstroke',
      ],
    },
    objectives: {
      fr: ['Perfectionner sa technique en crawl', 'Découvrir et apprendre le papillon'],
      en: ['Refine their front crawl technique', 'Discover and learn butterfly'],
    },
  },
  {
    slug: 'adulte',
    name: 'Adulte',
    age: { fr: 'Tout âge', en: 'Any age' },
    criterion: { fr: 'Veut confirmer sa nage', en: 'Wants to strengthen their swimming' },
    image: {
      path: adulteImg,
      alt: {
        fr: 'Femme souriante au bonnet violet nageant dans la piscine',
        en: 'Smiling woman in a purple swim cap swimming in the pool',
      },
    },
    desc: {
      fr: 'Laissez-nous confirmer votre nage, travailler le geste juste pour plus d’aisance et de confort. « Il n’y a pas d’âge pour apprendre les 4 nages ». Découvrez ou redécouvrez le plaisir de nager quel que soit votre âge…',
      en: 'Let us strengthen your swimming and work on the right technique for more ease and comfort. “You are never too old to learn the four strokes.” Discover or rediscover the joy of swimming, whatever your age…',
    },
    prerequisites: {
      fr: ['Je sais nager et je veux perfectionner ma nage'],
      en: ['I can swim and I want to improve my technique'],
    },
    objectives: {
      fr: ['Travailler le geste juste pour plus d’aisance', 'Découvrir ou redécouvrir les 4 nages'],
      en: ['Work on the right technique for more ease', 'Discover or rediscover the four strokes'],
    },
  },
];

export function getLevels(locale: Locale): Level[] {
  return levelsData.map((level) => ({
    slug: level.slug,
    name: level.name === 'Adulte' && locale === 'en' ? 'Adult' : level.name,
    ...(level.alias ? { alias: level.alias[locale] } : {}),
    ...(level.age ? { age: level.age[locale] } : {}),
    criterion: level.criterion[locale],
    image: { path: level.image.path, alt: level.image.alt[locale] },
    ...(level.desc ? { desc: level.desc[locale] } : {}),
    ...(level.quote ? { quote: level.quote[locale] } : {}),
    ...(level.note ? { note: { icon: level.note.icon, text: level.note.text[locale] } } : {}),
    prerequisites: level.prerequisites[locale],
    objectives: level.objectives[locale],
  }));
}

/** Version française, pour les usages hors page (contexte du chatbot). */
const levels = getLevels('fr');

export default levels;
export type { Level };
