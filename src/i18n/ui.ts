import { DEFAULT_LOCALE, type Locale } from './config';

// Dictionnaire des libelles d'interface (chrome du site).
// `fr` est complet. `en` sera rempli lors de l'ajout de la version anglaise ;
// tant qu'une clef manque en `en`, le francais est affiche par defaut.
// NE PAS traduire tant que la version EN n'est pas demandee.
type Dict = Record<string, string>;

const fr: Dict = {
  'nav.about': 'À propos',
  'footer.tagline':
    "Comparatifs et guides d'outils IT, telephonie et logiciels pour les PME d'Afrique de l'Ouest francophone.",
  'footer.categories': 'Categories',
  'footer.site': 'Le site',
  'footer.about': 'À propos',
  'footer.disclosure': "Divulgation d'affiliation",
  'footer.legal': 'Mentions legales',
  'footer.privacy': 'Politique de confidentialite',
  'footer.rights': 'Tous droits reserves.',
  'disclosure.prefix': 'Transparence :',
  'disclosure.more': 'En savoir plus',
  'breadcrumb.home': 'Accueil',
  'article.published': 'Publie le',
  'article.updated': 'Mis a jour le',
  'article.faq': 'Questions frequentes',
  'article.sources': 'Sources',
  'article.related': 'À lire aussi',
  'type.comparatif': 'Comparatif',
  'type.guide': 'Guide',
  'category.comparatifs': 'Comparatifs',
  'category.guides': 'Guides',
  'category.empty': 'De nouveaux articles arrivent bientot dans cette rubrique.',
  'lang.label': 'Langue',
  'lang.soon': 'bientot',
};

// A completer lors de la mise en place de l'anglais.
const en: Dict = {};

const DICTS: Record<Locale, Dict> = { fr, en };

export function t(lang: Locale, key: string): string {
  return DICTS[lang]?.[key] ?? DICTS[DEFAULT_LOCALE][key] ?? key;
}
