// Correspondance des pages entre les deux langues.
// Le français est à la racine, l'anglais sous /en. Les fiches bassins gardent leur slug.
// Fichier sans import d'alias : il est aussi lu par astro.config.mjs (sitemap).

export type Locale = 'fr' | 'en';

export const routes: Record<Locale, string>[] = [
  { fr: '/', en: '/en' },
  { fr: '/bassins', en: '/en/pools' },
  { fr: '/prestations', en: '/en/services' },
  { fr: '/prestations/cours-de-natation', en: '/en/services/swimming-lessons' },
  { fr: '/prestations/cours-bebe-nageur', en: '/en/services/baby-swimming' },
  { fr: '/prestations/aquaversaire', en: '/en/services/pool-birthday-party' },
  { fr: '/prestations/evenement-securite', en: '/en/services/event-lifeguard' },
  { fr: '/tarifs', en: '/en/prices' },
  { fr: '/faq', en: '/en/faq' },
  { fr: '/qui-sommes-nous', en: '/en/about-us' },
  { fr: '/contact', en: '/en/contact' },
  { fr: '/mentions-legales', en: '/en/legal-notice' },
];

// Préfixes dont la suite du chemin (le slug) est identique dans les deux langues.
const prefixes: Record<Locale, string>[] = [{ fr: '/bassins/', en: '/en/pools/' }];

/** Retire le slash final (sauf pour la racine) et un éventuel index.html. */
export function normalizePath(path: string): string {
  let p = path.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return p || '/';
}

/** Langue d'un chemin : tout ce qui commence par /en est anglais. */
export function localeFromPath(path: string): Locale {
  const p = normalizePath(path);
  return p === '/en' || p.startsWith('/en/') ? 'en' : 'fr';
}

/** Chemins équivalents dans les deux langues, ou null si la page n'a pas d'équivalent (404, API). */
export function alternatePaths(path: string): Record<Locale, string> | null {
  const p = normalizePath(path);
  const exact = routes.find((r) => r.fr === p || r.en === p);
  if (exact) return exact;
  for (const prefix of prefixes) {
    for (const from of ['fr', 'en'] as Locale[]) {
      if (p.startsWith(prefix[from])) {
        const slug = p.slice(prefix[from].length);
        if (slug && !slug.includes('/')) {
          return { fr: prefix.fr + slug, en: prefix.en + slug };
        }
      }
    }
  }
  return null;
}

/** Traduit un chemin FR (celui des fichiers de données) vers la langue demandée. */
export function localizePath(frPath: string, locale: Locale): string {
  if (locale === 'fr') return frPath;
  const [pathname, hash = ''] = frPath.split('#');
  const alt = alternatePaths(pathname);
  if (!alt) return frPath;
  return alt.en + (hash ? `#${hash}` : '');
}
