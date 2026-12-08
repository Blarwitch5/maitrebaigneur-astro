import type { ImageMetadata } from 'astro';

import natationPageTitle from '@assets/images/bandeaux/bandeau-cours-de-natation.jpg';
import bebeNageurPageTitle from '@assets/images/bandeaux/bandeau-bebe-nageur.jpg';
import aquaversairePageTitle from '@assets/images/bandeaux/bandeau-aquaversaire-anniversaire-piscine.jpg';
import surveillancePageTitle from '@assets/images/bandeaux/bandeau-surveillance-evenements.jpg';

import natationImg from '@assets/images/prestations/prestation-cours-de-natation.jpg';
import bebeNageurImg from '@assets/images/prestations/prestation-bebe-nageur.jpg';
import aquaversaireImg from '@assets/images/prestations/prestation-aquaversaire.jpg';
import surveillanceImg from '@assets/images/prestations/prestation-surveillance-evenements.jpg';

interface Services {
  name: string;
  href: string;
  image: {
    path: ImageMetadata;
    alt: string;
  };
  icon: string;
  pageTitleImage: {
    path: ImageMetadata;
    alt: string;
  };
}

const services: Services[] = [
  {
    name: 'Cours de natation',
    href: '/prestations/cours-de-natation',
    image: {
      path: natationImg,
      alt: "Fillette sur le dos, la tête soutenue par le maître-nageur",
    },
    icon: 'swimmer',

    pageTitleImage: {
      path: natationPageTitle,
      alt: "Enfant passant dans un cerceau aux côtés du maître-nageur",
    },
  },
  {
    name: 'Cours bébé nageur',
    href: '/prestations/cours-bebe-nageur',
    image: {
      path: bebeNageurImg,
      alt: "Bébé tenant un jouet dans l’eau, face à sa maman",
    },
    icon: 'baby',
    pageTitleImage: {
      path: bebeNageurPageTitle,
      alt: "Bébé allongé dans une bouée avec des lunettes de soleil",
    },
  },
  {
    name: 'Aquaversaire',
    href: '/prestations/aquaversaire',
    image: {
      path: aquaversaireImg,
      alt: "Groupe d’enfants assis sur une bouée géante dans une piscine",
    },
    icon: 'aquaversaire',
    pageTitleImage: {
      path: aquaversairePageTitle,
      alt: "Groupe d’enfants assis sur une bouée géante dans une piscine",
    },
  },
  {
    name: 'Surveillance',
    href: '/prestations/evenement-securite',
    image: {
      path: surveillanceImg,
      alt: 'Jeunes mariés sautant habillés dans une piscine à débordement',
    },
    icon: 'event',
    pageTitleImage: {
      path: surveillancePageTitle,
      alt: 'Jeunes mariés sautant habillés dans une piscine à débordement',
    },
  },
];

export default services;
