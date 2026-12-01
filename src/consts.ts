// Configuration globale du site. Modifier ici apres l'achat du domaine.
export const SITE = {
  name: 'OutilsPME',
  // IMPORTANT : doit correspondre a `site` dans astro.config.mjs.
  url: 'https://www.outilspme.net',
  title: 'OutilsPME — Comparatifs IT, telephonie et logiciels pour PME',
  description:
    "Comparatifs et guides d'outils IT, telephonie (VoIP, PBX), helpdesk, hebergement web et formations pour les PME d'Afrique de l'Ouest francophone.",
  lang: 'fr',
  locale: 'fr_FR',
  author: 'Papi',
  email: 'contact@outilspme.net', // a adapter
};

export type CategoryKey = 'telephonie' | 'helpdesk' | 'hebergement' | 'formations';

export const CATEGORIES: Record<
  CategoryKey,
  { label: string; short: string; description: string }
> = {
  telephonie: {
    label: 'Telephonie & VoIP',
    short: 'Telephonie',
    description:
      "Standards virtuels, VoIP, PBX heberge : choisir et deployer une telephonie professionnelle adaptee aux PME d'Afrique de l'Ouest.",
  },
  helpdesk: {
    label: 'Helpdesk & support',
    short: 'Helpdesk',
    description:
      'Logiciels de helpdesk, ticketing et support client pour structurer la relation client et le SAV de votre PME.',
  },
  hebergement: {
    label: 'Hebergement & domaines',
    short: 'Hebergement',
    description:
      'Hebergement web, hebergement WordPress et noms de domaine : les criteres qui comptent pour une entreprise africaine.',
  },
  formations: {
    label: 'Formations IT',
    short: 'Formations',
    description:
      'Plateformes de formation IT en ligne en francais pour monter en competence (reseau, systeme, support).',
  },
};

export const NAV = [
  { href: '/telephonie/', label: 'Telephonie' },
  { href: '/helpdesk/', label: 'Helpdesk' },
  { href: '/hebergement/', label: 'Hebergement' },
  { href: '/formations/', label: 'Formations' },
  { href: '/a-propos/', label: 'A propos' },
];

// Texte de divulgation impose (contrainte 5). Ne pas modifier le fond.
export const DISCLOSURE_TEXT =
  'Ce site percoit des commissions sur certains liens, sans surcout pour vous.';
