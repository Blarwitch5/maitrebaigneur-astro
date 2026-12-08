import type { ImageMetadata } from 'astro';

import natationPageTitle from '@assets/images/bandeaux/bandeau-cours-de-natation.jpg';
import bebeNageurPageTitle from '@assets/images/bandeaux/bandeau-bebe-nageur.jpg';
import aquaversairePageTitle from '@assets/images/bandeaux/bandeau-aquaversaire-anniversaire-piscine.jpg';
import surveillancePageTitle from '@assets/images/bandeaux/bandeau-surveillance-evenements.jpg';

import natationImg from '@assets/images/prestations/prestation-cours-de-natation.jpg';
import bebeNageurImg from '@assets/images/prestations/prestation-bebe-nageur.jpg';
import aquaversaireImg from '@assets/images/prestations/prestation-aquaversaire.jpg';
import surveillanceImg from '@assets/images/prestations/prestation-surveillance-evenements.jpg';

import type { Locale, Localized } from '@i18n/index';
import { localizePath } from '@i18n/routes';
import { classFromName } from '@i18n/index';

interface ServiceData {
  name: Localized;
  /** Chemin FR, traduit par getServices selon la langue. */
  href: string;
  image: {
    path: ImageMetadata;
    alt: Localized;
  };
  icon: string;
  pageTitleImage: {
    path: ImageMetadata;
    alt: Localized;
  };
}

interface Service {
  /** Classe CSS tirée du nom français, identique dans les deux langues. */
  className: string;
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

const servicesData: ServiceData[] = [
  {
    name: { fr: 'Cours de natation', en: 'Swimming lessons' },
    href: '/prestations/cours-de-natation',
    image: {
      path: natationImg,
      alt: {
        fr: "Fillette sur le dos, la tête soutenue par le maître-nageur",
        en: 'Girl floating on her back, her head supported by the instructor',
      },
    },
    icon: 'swimmer',
    pageTitleImage: {
      path: natationPageTitle,
      alt: {
        fr: "Enfant passant dans un cerceau aux côtés du maître-nageur",
        en: 'Child swimming through a hoop next to the instructor',
      },
    },
  },
  {
    name: { fr: 'Cours bébé nageur', en: 'Baby swimming' },
    href: '/prestations/cours-bebe-nageur',
    image: {
      path: bebeNageurImg,
      alt: {
        fr: "Bébé tenant un jouet dans l’eau, face à sa maman",
        en: 'Baby holding a toy in the water, facing their mother',
      },
    },
    icon: 'baby',
    pageTitleImage: {
      path: bebeNageurPageTitle,
      alt: {
        fr: "Bébé allongé dans une bouée avec des lunettes de soleil",
        en: 'Baby lying in a rubber ring, wearing sunglasses',
      },
    },
  },
  {
    name: { fr: 'Aquaversaire', en: 'Pool birthday party' },
    href: '/prestations/aquaversaire',
    image: {
      path: aquaversaireImg,
      alt: {
        fr: "Groupe d’enfants assis sur une bouée géante dans une piscine",
        en: 'Group of children sitting on a giant inflatable in a pool',
      },
    },
    icon: 'aquaversaire',
    pageTitleImage: {
      path: aquaversairePageTitle,
      alt: {
        fr: "Groupe d’enfants assis sur une bouée géante dans une piscine",
        en: 'Group of children sitting on a giant inflatable in a pool',
      },
    },
  },
  {
    name: { fr: 'Événements et sécurité aquatique', en: 'Events and water safety' },
    href: '/prestations/evenement-securite',
    image: {
      path: surveillanceImg,
      alt: {
        fr: 'Jeunes mariés sautant habillés dans une piscine à débordement',
        en: 'Newlyweds jumping fully dressed into an infinity pool',
      },
    },
    icon: 'event',
    pageTitleImage: {
      path: surveillancePageTitle,
      alt: {
        fr: 'Jeunes mariés sautant habillés dans une piscine à débordement',
        en: 'Newlyweds jumping fully dressed into an infinity pool',
      },
    },
  },
];

export function getServices(locale: Locale): Service[] {
  return servicesData.map((service) => ({
    className: classFromName(service.name.fr),
    name: service.name[locale],
    href: localizePath(service.href, locale),
    image: { path: service.image.path, alt: service.image.alt[locale] },
    icon: service.icon,
    pageTitleImage: { path: service.pageTitleImage.path, alt: service.pageTitleImage.alt[locale] },
  }));
}

/** Version française, pour les usages hors page (contexte du chatbot). */
const services = getServices('fr');

export default services;
export type { Service };
