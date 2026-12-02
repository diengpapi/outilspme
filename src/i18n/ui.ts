import { DEFAULT_LOCALE, type Locale } from './config';

// Dictionnaire des libelles d'interface (chrome du site).
// `fr` est complet. `en` sera rempli lors de l'ajout de la version anglaise ;
// tant qu'une clef manque en `en`, le francais est affiche par defaut.
// NE PAS traduire tant que la version EN n'est pas demandee.
type Dict = Record<string, string>;

const fr: Dict = {
  'nav.about': 'À propos',
  'footer.tagline':
    "Comparatifs et guides d'outils IT, telephonie et logiciels pour les PME d'Afrique.",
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
  'status.teste': 'Teste',
  'status.analyse': 'Analyse sur documentation',
  'status.non-verifie': 'Non verifie',
  'article.verified': 'Verifie le',
  'article.by': 'Par',
  'article.reporterror': 'Signaler une erreur',
  'footer.author': "L'auteur",
  'author.crumb': 'Auteur',
  'transparency.exahtech':
    "Transparence : cette presentation s'appuie uniquement sur des informations publiques (sites officiels, documentation), sans note, avis ni temoignage inventes. Verifiez toujours les details a jour aupres de l'editeur.",
};

const en: Dict = {
  'nav.about': 'About',
  'footer.tagline':
    'Independent comparisons and guides to IT tools, telephony and software for African SMEs.',
  'footer.categories': 'Categories',
  'footer.site': 'The site',
  'footer.about': 'About',
  'footer.disclosure': 'Affiliate disclosure',
  'footer.legal': 'Legal notice',
  'footer.privacy': 'Privacy policy',
  'footer.rights': 'All rights reserved.',
  'disclosure.prefix': 'Transparency:',
  'disclosure.more': 'Learn more',
  'breadcrumb.home': 'Home',
  'article.published': 'Published on',
  'article.updated': 'Updated on',
  'article.faq': 'Frequently asked questions',
  'article.sources': 'Sources',
  'article.related': 'See also',
  'type.comparatif': 'Comparison',
  'type.guide': 'Guide',
  'category.comparatifs': 'Comparisons',
  'category.guides': 'Guides',
  'category.empty': 'New articles are coming soon in this section.',
  'lang.label': 'Language',
  'lang.soon': 'soon',
  'status.teste': 'Tested',
  'status.analyse': 'Researched (documentation)',
  'status.non-verifie': 'Unverified',
  'article.verified': 'Verified on',
  'article.by': 'By',
  'article.reporterror': 'Report an error',
  'footer.author': 'The author',
  'author.crumb': 'Author',
  'transparency.exahtech':
    "Transparency: this presentation relies only on public information (official sites, documentation), with no invented ratings, reviews or testimonials. Always check up-to-date details with the vendor.",
};

const DICTS: Record<Locale, Dict> = { fr, en };

export function t(lang: Locale, key: string): string {
  return DICTS[lang]?.[key] ?? DICTS[DEFAULT_LOCALE][key] ?? key;
}
