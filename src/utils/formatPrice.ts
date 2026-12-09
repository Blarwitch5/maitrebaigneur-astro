const options: Intl.NumberFormatOptions = {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
};
const euro = {
  fr: new Intl.NumberFormat('fr-FR', options),
  en: new Intl.NumberFormat('en-GB', options),
};

/**
 * Formate un montant en euros selon la langue :
 * français « 20 € », « 16,70 € » (espace insécable), anglais « €20 », « €16.70 ».
 */
export function formatPrice(value: number, locale: 'fr' | 'en' = 'fr'): string {
  return euro[locale].format(value);
}

/** Pourcentage d'économie arrondi d'un prix par rapport à un prix de référence. */
export function savingsPercent(price: number, referencePrice: number): number {
  if (referencePrice <= 0 || price >= referencePrice) return 0;
  return Math.round((1 - price / referencePrice) * 100);
}
