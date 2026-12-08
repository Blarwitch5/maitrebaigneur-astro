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

interface Pool {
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

const pools: Pool[] = [
  {
    name: 'Kabanon',
    href: '/bassins/kabanon',
    image: {
      path: kabanonImg,
      alt: 'Piscine du Kabanon à Saint-Marc-Jaumegarde',
    },
    period: 'Summer',
    location: 'Saint-Marc-Jaumegarde',
    address: 'Route du Plan de Lorgue, 13100 Saint-Marc-Jaumegarde',
    services: [
      {
        name: 'Cours de natation',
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
      alt: 'Piscine extérieure entourée de pins et de palmiers',
    },
    period: 'All year',
    location: 'Aix Sud',
    address: '700 Chemin de la Beauvalle, 13090 Aix-en-Provence',
    services: [
      {
        name: 'Cours de natation',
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
      alt: 'Bassin intérieur de Kinémouv’ à Pertuis',
    },
    period: 'All year',
    location: 'Pertuis',
    address: '434 Chemin de Saint-Martin, 84120 Pertuis',
    services: [
      {
        name: 'Cours de natation',
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
      {
        name: 'Cours Bébé nageur',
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
      alt: 'Piscine des Terrasses du Sun à Aix-en-Provence',
    },
    period: 'Summer',
    location: 'Aix Sud Ouest',
    address: '165 Chem. de la Valette, 13290 Aix-en-Provence',
    services: [
      {
        name: 'Cours de natation',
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
      alt: 'Bassin intérieur du Carré d’Ô à Aix-en-Provence',
    },
    period: 'All year',
    location: 'Aix Centre',
    address: '23 avenue de la Sainte Victoire 13100 Aix-en-Provence',
    services: [
      {
        name: 'Cours de natation',
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
      {
        name: 'Cours Bébé nageur',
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
      alt: 'Piscine intérieure du Grain de Beauté à Velaux',
    },
    period: 'All year',
    location: 'Velaux',
    address: '1900 Avenue Jean Pallet, 13880 Velaux',
    services: [
      {
        name: 'Cours de natation',
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
    ],
  },
  {
    name: 'Saint-Maximin Été',
    href: '/bassins/saint-maximin-ete',
    image: {
      path: saintMaximinImg,
      alt: 'Piscine de Saint-Maximin avec abri télescopique',
    },
    period: 'Summer',
    location: 'Saint-Maximin',
    address: 'Saint-Maximin',
    services: [
      {
        name: 'Cours de natation',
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
      alt: 'Piscine extérieure du Country Club Aixois',
    },

    period: 'Summer',
    location: 'Aix-en-Provence',
    address: '1195 Chemin des Cruyes, 13090 Aix-en-Provence',
    services: [
      {
        name: 'Cours de natation',
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
      {
        name: 'Événements & Sécurité',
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
      alt: 'Bassin de balnéothérapie de Saint-Maximin',
    },
    period: 'All year',
    location: 'Saint-Maximin',
    address: 'Saint-Maximin',
    services: [
      {
        name: 'Cours de natation',
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
      {
        name: 'Cours Bébé nageur',
        icon: 'baby',
        href: '/prestations/cours-bebe-nageur',
      },
    ],
  },

  {
    name: 'Domicile',
    href: '/bassins/domicile',
    image: {
      path: domicileImg,
      alt: 'Piscine privée pour des cours de natation à domicile',
    },
    period: 'All year',
    location: '',
    address: '',
    services: [
      {
        name: 'Cours de natation',
        icon: 'swimmer',
        href: '/prestations/cours-de-natation',
      },
      {
        name: 'Événements & Sécurité',
        icon: 'event',
        href: '/prestations/evenement-securite',
      },
      {
        name: 'Aquaversaire',
        icon: 'aquaversaire',
        href: '/prestations/aquaversaire',
      },
    ],
  },
];

export default pools;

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
