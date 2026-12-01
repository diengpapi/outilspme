// ============================================================================
// Configuration multilingue (i18n)
// ============================================================================
// Le site est construit bilingue DES LE DEPART (routes /fr/ et /en/, hreflang,
// selecteur de langue), mais seule la langue activee ci-dessous genere des
// pages. Phase 1 : francais uniquement.
//
// Pour activer l'anglais plus tard : ajoutez 'en' a ENABLED_LOCALES, creez les
// articles en anglais (fichier Markdown avec `lang: en`) et completez le
// dictionnaire d'interface dans ui.ts. Voir le README (section « Ajouter la
// version anglaise »).
// ============================================================================

export const LOCALES = ['fr', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'fr';

// Langues reellement generees aujourd'hui (phase 1 : FR seulement).
export const ENABLED_LOCALES: Locale[] = ['fr'];

export const LOCALE_LABELS: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
};

// Code BCP-47 pour l'attribut lang / hreflang.
export const LOCALE_HREFLANG: Record<Locale, string> = {
  fr: 'fr',
  en: 'en',
};

export function isEnabled(locale: Locale): boolean {
  return ENABLED_LOCALES.includes(locale);
}
