// Tarifs dans la langue demandée. prices.json garde les textes en { fr, en } à côté des montants.
import data from './prices.json';
import type { Locale } from '@i18n/index';
import { localizeDeep, type Delocalized } from '@i18n/index';

export function getPrices(locale: Locale): Delocalized<typeof data.prices> {
  return localizeDeep(data.prices, locale);
}
