import type { Locale } from './i18n/config';

type L = Record<Locale, string>;

// Configuration globale du site.
export const SITE = {
  name: 'OutilsPME',
  // IMPORTANT : doit correspondre a `site` dans astro.config.mjs.
  // Domaine de production (aussi present dans astro.config.mjs et public/robots.txt).
  url: 'https://www.outilspme.net',
  author: 'Papa Manoumbe Dieng',
  email: 'senitservicesn@gmail.com',
};

// Auteur / editeur (page auteur + signature des articles).
export const AUTHOR = {
  name: 'Papa Manoumbe Dieng',
  company: 'SENIT Services',
  path: '/auteur/',
  email: 'senitservicesn@gmail.com',
};

// Titre et description par langue (balises <title> / meta description de l'accueil).
export const SITE_TITLE: L = {
  fr: 'OutilsPME — Comparatifs IT, telephonie et logiciels pour PME',
  en: 'OutilsPME — IT, telephony & software comparisons for SMEs',
};
export const SITE_DESCRIPTION: L = {
  fr: "Comparatifs et guides d'outils IT, telephonie (VoIP, PBX), helpdesk, hebergement web et formations pour les PME d'Afrique.",
  en: 'Independent comparisons and guides to IT tools, telephony (VoIP, PBX), helpdesk, web hosting and training for African SMEs.',
};

export type CategoryKey =
  | 'telephonie'
  | 'helpdesk'
  | 'hebergement'
  | 'formations'
  | 'marketing'
  | 'securite'
  | 'centres-contact'
  | 'telecoms'
  | 'pays';

interface CategoryInfo {
  label: L;
  short: L;
  description: L;
}

export const CATEGORIES: Record<CategoryKey, CategoryInfo> = {
  telephonie: {
    label: { fr: 'Telephonie & VoIP', en: 'Telephony & VoIP' },
    short: { fr: 'Telephonie', en: 'Telephony' },
    description: {
      fr: "Standards virtuels, VoIP, PBX heberge : choisir et deployer une telephonie professionnelle adaptee aux PME d'Afrique.",
      en: 'Virtual PBX, VoIP and hosted PBX: choosing and deploying professional telephony for African SMEs.',
    },
  },
  helpdesk: {
    label: { fr: 'Helpdesk & support', en: 'Helpdesk & support' },
    short: { fr: 'Helpdesk', en: 'Helpdesk' },
    description: {
      fr: 'Logiciels de helpdesk, ticketing et support client pour structurer la relation client et le SAV de votre PME.',
      en: 'Helpdesk, ticketing and customer-support software to organize your SME customer service.',
    },
  },
  hebergement: {
    label: { fr: 'Hebergement & domaines', en: 'Hosting & domains' },
    short: { fr: 'Hebergement', en: 'Hosting' },
    description: {
      fr: 'Hebergement web, hebergement WordPress et noms de domaine : les criteres qui comptent pour une entreprise africaine.',
      en: 'Web hosting, WordPress hosting and domain names: the criteria that matter for an African business.',
    },
  },
  formations: {
    label: { fr: 'Formations IT', en: 'IT training' },
    short: { fr: 'Formations', en: 'Training' },
    description: {
      fr: 'Plateformes de formation IT en ligne pour monter en competence (reseau, systeme, support).',
      en: 'Online IT training platforms to build skills (networking, systems, support).',
    },
  },
  marketing: {
    label: { fr: 'Marketing & e-mailing', en: 'Marketing & email' },
    short: { fr: 'Marketing', en: 'Marketing' },
    description: {
      fr: "Outils d'e-mailing, newsletters et CRM pour trouver et fideliser des clients : les choix adaptes aux PME d'Afrique.",
      en: 'Email, newsletter and CRM tools to find and keep customers: the right picks for African SMEs.',
    },
  },
  securite: {
    label: { fr: 'Securite & VPN', en: 'Security & VPN' },
    short: { fr: 'Securite', en: 'Security' },
    description: {
      fr: 'VPN professionnels et gestionnaires de mots de passe pour proteger les donnees, les acces et la connexion de votre PME.',
      en: 'Business VPNs and password managers to protect your SME data, access and connection.',
    },
  },
  'centres-contact': {
    label: { fr: 'Centres de contact', en: 'Contact centers' },
    short: { fr: 'Centres de contact', en: 'Contact centers' },
    description: {
      fr: 'Solutions de centre de contact (ACD, SVI, omnicanal, numerotation sortante) pour gerer les interactions clients a plus grande echelle.',
      en: 'Contact-center solutions (ACD, IVR, omnichannel, outbound dialing) to manage customer interactions at scale.',
    },
  },
  telecoms: {
    label: { fr: 'Telecoms & infrastructure', en: 'Telecoms & infrastructure' },
    short: { fr: 'Telecoms', en: 'Telecoms' },
    description: {
      fr: "Trunks SIP, operateurs et connectivite, telephones IP et materiel VoIP : l'infrastructure telecom qui fait tourner votre PME.",
      en: 'SIP trunks, operators and connectivity, IP phones and VoIP hardware: the telecom backbone of your SME.',
    },
  },
  pays: {
    label: { fr: 'Guides par pays', en: 'Country guides' },
    short: { fr: 'Par pays', en: 'By country' },
    description: {
      fr: 'Domaine, hebergement, connectivite et outils, marche par marche : des guides pratiques pour lancer la presence numerique de votre PME selon votre pays.',
      en: 'Domain, hosting, connectivity and tools, market by market: practical guides to launch your SME online presence by country.',
    },
  },
};

// Categories affichees dans le menu du haut (dans l'ordre). 'pays' en est volontairement absent.
export const NAV_KEYS: CategoryKey[] = [
  'telephonie',
  'helpdesk',
  'hebergement',
  'formations',
  'marketing',
  'securite',
  'centres-contact',
  'telecoms',
];

// Texte de divulgation (contrainte 5). FR impose ; EN = equivalent.
export const DISCLOSURE_TEXT: L = {
  fr: 'Ce site percoit des commissions sur certains liens, sans surcout pour vous.',
  en: 'This site earns commissions on some links, at no extra cost to you.',
};

// Jeton Cloudflare Web Analytics (mesure d'audience respectueuse de la vie privee).
// Laisser VIDE si tu actives l'analytics directement depuis le tableau de bord
// Cloudflare (methode recommandee, sans code). Sinon, colle ici le jeton fourni
// par Cloudflare (Web Analytics > Add a site > methode manuelle). Voir le README.
export const CLOUDFLARE_ANALYTICS_TOKEN = 'c1c4a5dbfca44eb583f80ed98a831331';
