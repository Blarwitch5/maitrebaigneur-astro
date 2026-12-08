import fr from './fr';
import en from './en';
import { type Locale, alternatePaths, localeFromPath } from './routes';

export type { Locale } from './routes';
export { routes, alternatePaths, localizePath, localeFromPath, normalizePath } from './routes';

// Même forme que fr.ts, chaque feuille étant une chaîne quelconque.
type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };
export type Dictionary = Widen<typeof fr>;

export const locales: Locale[] = ['fr', 'en'];

const dictionaries: Record<Locale, Dictionary> = { fr, en };

// Le projet n'a pas de vérification de types au build : on compare les clés ici,
// à l'import du module, pour que `pnpm build` échoue si une traduction manque ou est en trop.
function keyPaths(obj: unknown, prefix = ''): string[] {
  if (typeof obj !== 'object' || obj === null) return [prefix];
  return Object.entries(obj).flatMap(([k, v]) => keyPaths(v, prefix ? `${prefix}.${k}` : k));
}
{
  const frKeys = new Set(keyPaths(fr));
  const enKeys = new Set(keyPaths(en));
  const missing = [...frKeys].filter((k) => !enKeys.has(k));
  const extra = [...enKeys].filter((k) => !frKeys.has(k));
  if (missing.length || extra.length) {
    throw new Error(
      `[i18n] en.ts ne correspond pas à fr.ts.` +
        (missing.length ? ` Manquantes : ${missing.join(', ')}.` : '') +
        (extra.length ? ` En trop : ${extra.join(', ')}.` : ''),
    );
  }
}

/** Langue courante à partir d'Astro.currentLocale (ou du chemin en repli). */
export function getLocale(currentLocale: string | undefined, pathname?: string): Locale {
  if (currentLocale === 'en' || currentLocale === 'fr') return currentLocale;
  return pathname ? localeFromPath(pathname) : 'fr';
}

export function useT(locale: Locale): Dictionary {
  return dictionaries[locale];
}

const intlLocale: Record<Locale, string> = { fr: 'fr-FR', en: 'en-GB' };

export function formatPrice(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale[locale], {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocale[locale], {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

/** URL absolue au format des canonicals du site (slash final). */
export function absoluteUrl(path: string, site: URL | undefined): string {
  const withSlash = path === '/' ? '/' : `${path}/`;
  return new URL(withSlash, site).toString();
}

/** Liens hreflang de la page, ou [] si elle n'a pas d'équivalent. */
export function hreflangLinks(pathname: string, site: URL | undefined) {
  const alt = alternatePaths(pathname);
  if (!alt) return [];
  return [
    { hreflang: 'fr-FR', href: absoluteUrl(alt.fr, site) },
    { hreflang: 'en-GB', href: absoluteUrl(alt.en, site) },
    { hreflang: 'x-default', href: absoluteUrl(alt.fr, site) },
  ];
}
