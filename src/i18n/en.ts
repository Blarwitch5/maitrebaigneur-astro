// British English. Same keys as fr.ts (checked at build time).
import type { Dictionary } from './index';

const en: Dictionary = {
  meta: {
    htmlLang: 'en-GB',
    ogLocale: 'en_GB',
    defaultOgImageAlt:
      'Swimming lessons for all ages with Maître Baigneur, from baby swimming at 3 months to lessons for children and adults, beginners or confident swimmers.',
    defaultOgDescription:
      'Swimming lessons for all ages with Maître Baigneur: baby swimming from 3 months, children, adult beginners and confident swimmers. Qualified swimming instructors.',
    poolOgDescription:
      'Swimming lessons for all ages with Maître Baigneur, from baby swimming at 3 months to lessons for children and adults, beginners or confident swimmers.',
  },
  jsonLd: {
    description:
      'Swimming lessons for all ages in and around Aix-en-Provence. Baby swimming from 3 months, children, adult beginners and confident swimmers. Qualified swimming instructors.',
    catalogName: 'Services',
    services: {
      swimming: 'Swimming lessons',
      baby: 'Baby swimming',
      birthday: 'Pool birthday party',
      lifeguard: 'Event lifeguard',
    },
  },
  langSwitch: {
    label: 'Français',
    targetLang: 'fr',
    flag: 'flag-fr',
  },
  header: {
    contact: 'Contact us',
  },
  sideNav: {
    dialog: 'Navigation menu',
    nav: 'Main navigation',
    newTab: ' (opens in a new tab)',
  },
  breadcrumbs: {
    label: 'Breadcrumb',
    home: 'home',
  },
};

export default en;
