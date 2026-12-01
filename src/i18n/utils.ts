import { DEFAULT_LOCALE, ENABLED_LOCALES, type Locale } from './config';

/**
 * Prefixe un chemin "applicatif" (sans langue) avec la langue.
 *   localizePath('/', 'fr')            -> '/fr/'
 *   localizePath('/helpdesk/', 'fr')   -> '/fr/helpdesk/'
 *   localizePath('/a-propos/', 'en')   -> '/en/a-propos/'
 */
export function localizePath(path: string, lang: Locale): string {
  if (!path.startsWith('/')) path = '/' + path;
  if (path === '/') return `/${lang}/`;
  return `/${lang}${path}`;
}

/**
 * Retire le prefixe de langue d'un chemin d'URL pour retrouver le chemin
 * applicatif.  '/fr/helpdesk/' -> '/helpdesk/'   ;   '/fr/' -> '/'
 */
export function unlocalizePath(pathname: string, lang: Locale): string {
  const stripped = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), '');
  return stripped === '' ? '/' : stripped;
}

/** Liste des langues activees (pour hreflang, selecteur, etc.). */
export function enabledLocales(): Locale[] {
  return ENABLED_LOCALES;
}

export { DEFAULT_LOCALE };
export type { Locale };
