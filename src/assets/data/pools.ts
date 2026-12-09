import type { ImageMetadata } from 'astro';

import kabanonImg from '../images/bassins/kabanon/kabanon-vignette.jpg';
import aquabecoolImg from '../images/bassins/vignette-par-defaut.jpg';
import kinemouvImg from '../images/bassins/kinemouv/kinemouv-vignette.jpg';
import lesTerrassesDuSunImg from '../images/bassins/les-terrasses-du-sun/les-terrasses-du-sun-vignette.jpg';
import leCarreDOImg from '../images/bassins/le-carre-d-o/le-carre-d-o-vignette.jpg';
import saintMaximinImg from '../images/bassins/saint-maximin-ete/saint-maximin-ete-vignette.jpg';
import saintMaximinBalneoImg from '../images/bassins/saint-maximin-balneo/saint-maximin-balneo-vignette.jpg';
import domicileImg from '../images/bassins/domicile/domicile-vignette.jpg';
import countryClubAixoisImg from '../images/bassins/country-club-aixois/country-club-aixois-vignette.jpg';
import leGrainDeBeauteImg from '../images/bassins/le-grain-de-beaute/le-grain-de-beaute-vignette.jpg';

import type { Locale, Text } from '@i18n/index';
import { tx, classFromName } from '@i18n/index';
import { localizePath } from '@i18n/routes';

interface PoolData {
  name: Text;
  /** Chemin FR de la fiche, traduit par getPools selon la langue. */
  href: string;
  image: {
    path: ImageMetadata;
    alt: Text;
  };
  /** Code, pas un libellé : 'Summer' ou 'All year'. */
  period: string;
  location: Text;
  address: string;
  services: {
    name: Text;
    icon: string;
    href: string;
  }[];
}

interface Pool {
  /** Slug de la fiche, identique dans les deux langues. */
  slug: string;
  /** Classe CSS tirée du nom français, identique dans les deux langues. */
  className: string;
  name: string;
  href: string;
  image: {
    path: ImageMetadata;
    alt: string;
  };
  period: string;
  location: string;
  address: string;
  services: {
    name: string;
    icon: string;
    href: string;
  }[];
}

const poolsData: PoolData[] = [
  {
    name: 'Kabanon',
    href: '/bassins/kabanon',
    image: {
      path: kabanonImg,
      alt: {
        fr: 'Piscine du Kabanon à Saint-Marc-Jaumegarde',
        en: 'The Kabanon pool in Saint-Marc-Jaumegarde',
      },
    },
    period: 'Summer',
    location: 'Saint-Marc-Jaumegarde',
    address: 'Route du Plan de Lorgue, 13100 Saint-Marc-Jaumegarde',
    services: [
      {
        name: { fr: 'Cours de natation', en: 'Swimming lessons' },
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
    ],
  },
  {
    name: 'Aquabecool',
    href: '/bassins/aquabecool',
    image: {
      path: aquabecoolImg,
      alt: {
        fr: 'Piscine extérieure entourée de pins et de palmiers',
        en: 'Outdoor pool surrounded by pine and palm trees',
      },
    },
    period: 'All year',
    location: { fr: 'Aix Sud', en: 'Aix South' },
    address: '700 Chemin de la Beauvalle, 13090 Aix-en-Provence',
    services: [
      {
        name: { fr: 'Cours de natation', en: 'Swimming lessons' },
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
    ],
  },

  {
    name: "Kinémouv'",
    href: '/bassins/kinemouv',
    image: {
      path: kinemouvImg,
      alt: {
        fr: 'Bassin intérieur de Kinémouv’ à Pertuis',
        en: 'Indoor pool at Kinémouv’ in Pertuis',
      },
    },
    period: 'All year',
    location: 'Pertuis',
    address: '434 Chemin de Saint-Martin, 84120 Pertuis',
    services: [
      {
        name: { fr: 'Cours de natation', en: 'Swimming lessons' },
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
      {
        name: { fr: 'Cours bébé nageur', en: 'Baby swimming' },
        icon: 'baby',
        href: '/prestations/cours-bebe-nageur',
      },
    ],
  },

  {
    name: 'Les Terrasses du Sun',
    href: '/bassins/les-terrasses-du-sun',
    image: {
      path: lesTerrassesDuSunImg,
      alt: {
        fr: 'Piscine des Terrasses du Sun à Aix-en-Provence',
        en: 'The Terrasses du Sun pool in Aix-en-Provence',
      },
    },
    period: 'Summer',
    location: { fr: 'Aix Sud Ouest', en: 'Aix South-West' },
    address: '165 Chemin de la Valette, 13290 Aix-en-Provence',
    services: [
      {
        name: { fr: 'Cours de natation', en: 'Swimming lessons' },
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
    ],
  },
  {
    name: "Le Carré d'Ô",
    href: '/bassins/le-carre-d-o',
    image: {
      path: leCarreDOImg,
      alt: {
        fr: 'Bassin intérieur du Carré d’Ô à Aix-en-Provence',
        en: 'Indoor pool at Le Carré d’Ô in Aix-en-Provence',
      },
    },
    period: 'All year',
    location: { fr: 'Aix Centre', en: 'Aix Centre' },
    address: '23 avenue Sainte-Victoire, 13100 Aix-en-Provence',
    services: [
      {
        name: { fr: 'Cours de natation', en: 'Swimming lessons' },
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
      {
        name: { fr: 'Cours bébé nageur', en: 'Baby swimming' },
        icon: 'baby',
        href: '/prestations/cours-bebe-nageur',
      },
    ],
  },
  {
    name: 'Le Grain de Beauté',
    href: '/bassins/le-grain-de-beaute',
    image: {
      path: leGrainDeBeauteImg,
      alt: {
        fr: 'Piscine intérieure du Grain de Beauté à Velaux',
        en: 'Indoor pool at Le Grain de Beauté in Velaux',
      },
    },
    period: 'All year',
    location: 'Velaux',
    address: '1900 Avenue Jean Pallet, 13880 Velaux',
    services: [
      {
        name: { fr: 'Cours de natation', en: 'Swimming lessons' },
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
    ],
  },
  {
    name: { fr: 'Saint-Maximin été', en: 'Saint-Maximin (summer)' },
    href: '/bassins/saint-maximin-ete',
    image: {
      path: saintMaximinImg,
      alt: {
        fr: 'Piscine de Saint-Maximin avec abri télescopique',
        en: 'Saint-Maximin pool with a telescopic enclosure',
      },
    },
    period: 'Summer',
    location: 'Saint-Maximin',
    address: '5 bis chemin du Petit Ruisseau, 83470 Saint-Maximin-la-Sainte-Baume',
    services: [
      {
        name: { fr: 'Cours de natation', en: 'Swimming lessons' },
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
    ],
  },
  {
    name: 'Country Club Aixois',
    href: '/bassins/country-club-aixois',
    image: {
      path: countryClubAixoisImg,
      alt: {
        fr: 'Piscine extérieure du Country Club Aixois',
        en: 'Outdoor pool at the Country Club Aixois',
      },
    },

    period: 'Summer',
    location: 'Aix-en-Provence',
    address: '1195 Chemin des Cruyes, 13090 Aix-en-Provence',
    services: [
      {
        name: { fr: 'Cours de natation', en: 'Swimming lessons' },
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
      {
        name: { fr: 'Événements et sécurité aquatique', en: 'Events and water safety' },
        icon: 'event',
        href: '/prestations/evenement-securite',
      },
    ],
  },
  {
    name: 'Saint-Maximin Balnéo',
    href: '/bassins/saint-maximin-balneo',
    image: {
      path: saintMaximinBalneoImg,
      alt: {
        fr: 'Bassin de balnéothérapie de Saint-Maximin',
        en: 'Hydrotherapy pool in Saint-Maximin',
      },
    },
    period: 'All year',
    location: 'Saint-Maximin',
    address: 'Zone Bonneval, 345 chemin du Chevalier, 83470 Saint-Maximin-la-Sainte-Baume',
    services: [
      {
        name: { fr: 'Cours de natation', en: 'Swimming lessons' },
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
      {
        name: { fr: 'Cours bébé nageur', en: 'Baby swimming' },
        icon: 'baby',
        href: '/prestations/cours-bebe-nageur',
      },
    ],
  },

  {
    name: { fr: 'Domicile', en: 'At your home' },
    href: '/bassins/domicile',
    image: {
      path: domicileImg,
      alt: {
        fr: 'Piscine privée pour des cours de natation à domicile',
        en: 'Private pool for swimming lessons at home',
      },
    },
    period: 'All year',
    location: '',
    address: '',
    services: [
      {
        name: { fr: 'Cours de natation', en: 'Swimming lessons' },
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
      {
        name: { fr: 'Cours bébé nageur', en: 'Baby swimming' },
        icon: 'baby',
        href: '/prestations/cours-bebe-nageur',
      },
      {
        name: { fr: 'Événements et sécurité aquatique', en: 'Events and water safety' },
        icon: 'event',
        href: '/prestations/evenement-securite',
      },
      {
        name: { fr: 'Aquaversaire', en: 'Pool birthday party' },
        icon: 'aquaversaire',
        href: '/prestations/aquaversaire',
      },
    ],
  },
];


export function getPools(locale: Locale): Pool[] {
  return poolsData.map((pool) => ({
    slug: pool.href.replace('/bassins/', ''),
    className: classFromName(tx(pool.name, 'fr')),
    name: tx(pool.name, locale),
    href: localizePath(pool.href, locale),
    image: { path: pool.image.path, alt: tx(pool.image.alt, locale) },
    period: pool.period,
    location: tx(pool.location, locale),
    address: pool.address,
    services: pool.services.map((service) => ({
      name: tx(service.name, locale),
      icon: service.icon,
      href: localizePath(service.href, locale),
    })),
  }));
}

/** Version française, pour les usages hors page (contexte du chatbot). */
const pools = getPools('fr');

export default pools;
export type { Pool };

//BACKUP pools, images à remplacer si réutilisation
// const poolsBackup: Pool[] = [
//   {
//     name: 'Plan Form',
//     href: '/bassins/plan-form',
//     image: {
//       path: domicileImg,
//       alt: 'Bassin de Plan Form',
//     },
//     period: 'Toute l\'année',
//     location: 'Cabriès',
//     address: '',
//   },
//   {
//     name: 'Hygie Sport Santé',
//     href: '/bassins/hygie-sport-sante',
//     image: {
//       path: domicileImg,
//       alt: 'Bassin à Bouc-Bel-Air',
//     },
//     period: 'Toute l\'année',
//     location: 'Bouc-Bel-Air',
//     address: '55 Chemin de le pinède, 13320 Bouc-Bel-Air',
//   },
// ];
