import fr from './fr';
import en from './en';
import { type Locale, alternatePaths, localeFromPath, localizePath } from './routes';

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

export { formatPrice } from '../utils/formatPrice';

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

/** Texte présent dans les deux langues, pour les fichiers de données. */
export type Localized<T = string> = { fr: T; en: T };

export function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

/**
 * Tout ce qu'un composant Astro utilise pour la langue de la page :
 * `const { locale, t, l } = i18n(Astro);`
 * - t : le dictionnaire de la langue
 * - l : traduit un chemin FR du site vers la langue de la page (`l('/tarifs')` → `/en/prices`)
 */
export function i18n(astro: { currentLocale?: string; url: URL }) {
  const locale = getLocale(astro.currentLocale, astro.url.pathname);
  return {
    locale,
    t: useT(locale),
    l: (frPath: string) => localizePath(frPath, locale),
  };
}

/** Texte identique dans les deux langues (nom propre) ou traduit. */
export type Text = string | Localized;

export function tx(value: Text, locale: Locale): string {
  return typeof value === 'string' ? value : value[locale];
}

/** Classe CSS stable tirée d'un nom français (même règle que les anciens composants). */
export function classFromName(name: string): string {
  return name
    .replace(/\s|_|\(|\)/g, '-')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

/** Remplace chaque objet { fr, en } par la valeur de la langue, dans toute la profondeur. */
export type Delocalized<T> = T extends { fr: infer F; en: unknown }
  ? F
  : T extends (infer U)[]
    ? Delocalized<U>[]
    : T extends object
      ? { [K in keyof T]: Delocalized<T[K]> }
      : T;

export function localizeDeep<T>(value: T, locale: Locale): Delocalized<T> {
  if (Array.isArray(value)) return value.map((item) => localizeDeep(item, locale)) as Delocalized<T>;
  if (value && typeof value === 'object') {
    const keys = Object.keys(value);
    if (keys.length === 2 && 'fr' in value && 'en' in value) {
      return (value as Record<string, unknown>)[locale] as Delocalized<T>;
    }
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, localizeDeep(v, locale)]),
    ) as Delocalized<T>;
  }
  return value as Delocalized<T>;
}
