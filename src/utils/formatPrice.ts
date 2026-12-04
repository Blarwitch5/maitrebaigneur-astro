const euro = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** Formate un montant en euros selon l'usage français : « 20 € », « 16,70 € » (espace insécable). */
export function formatPrice(value: number): string {
  return euro.format(value);
}

/** Pourcentage d'économie arrondi d'un prix par rapport à un prix de référence. */
export function savingsPercent(price: number, referencePrice: number): number {
  if (referencePrice <= 0 || price >= referencePrice) return 0;
  return Math.round((1 - price / referencePrice) * 100);
}
