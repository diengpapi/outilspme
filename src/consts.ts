// Configuration globale du site. Modifier ici apres l'achat du domaine.
export const SITE = {
  name: 'OutilsPME',
  // IMPORTANT : doit correspondre a `site` dans astro.config.mjs.
  // Adresse actuelle (Cloudflare Pages). A remplacer par le vrai domaine le jour de l'achat
  // (ici + astro.config.mjs + public/robots.txt).
  url: 'https://outilspme.pages.dev',
  title: 'OutilsPME — Comparatifs IT, telephonie et logiciels pour PME',
  description:
    "Comparatifs et guides d'outils IT, telephonie (VoIP, PBX), helpdesk, hebergement web et formations pour les PME d'Afrique.",
  lang: 'fr',
  locale: 'fr_FR',
  author: 'Papi',
  email: 'contact@outilspme.net', // a adapter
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

export const CATEGORIES: Record<
  CategoryKey,
  { label: string; short: string; description: string }
> = {
  telephonie: {
    label: 'Telephonie & VoIP',
    short: 'Telephonie',
    description:
      "Standards virtuels, VoIP, PBX heberge : choisir et deployer une telephonie professionnelle adaptee aux PME d'Afrique.",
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
  marketing: {
    label: 'Marketing & e-mailing',
    short: 'Marketing',
    description:
      "Outils d'e-mailing, newsletters et CRM pour trouver et fideliser des clients : les choix adaptes aux PME d'Afrique.",
  },
  securite: {
    label: 'Securite & VPN',
    short: 'Securite',
    description:
      'VPN professionnels et gestionnaires de mots de passe pour proteger les donnees, les acces et la connexion de votre PME.',
  },
  'centres-contact': {
    label: 'Centres de contact',
    short: 'Centres de contact',
    description:
      'Solutions de centre de contact (ACD, SVI, omnicanal, numerotation sortante) pour gerer les interactions clients a plus grande echelle.',
  },
  telecoms: {
    label: 'Telecoms & infrastructure',
    short: 'Telecoms',
    description:
      'Trunks SIP, operateurs et connectivite, telephones IP et materiel VoIP : l\'infrastructure telecom qui fait tourner votre PME.',
  },
  pays: {
    label: 'Guides par pays',
    short: 'Par pays',
    description:
      'Domaine, hebergement, connectivite et outils, marche par marche : des guides pratiques pour lancer la presence numerique de votre PME selon votre pays.',
  },
};

export const NAV = [
  { href: '/telephonie/', label: 'Telephonie' },
  { href: '/helpdesk/', label: 'Helpdesk' },
  { href: '/hebergement/', label: 'Hebergement' },
  { href: '/formations/', label: 'Formations' },
  { href: '/marketing/', label: 'Marketing' },
  { href: '/securite/', label: 'Securite' },
  { href: '/centres-contact/', label: 'Centres de contact' },
  { href: '/telecoms/', label: 'Telecoms' },
  { href: '/a-propos/', label: 'A propos' },
];

// Texte de divulgation impose (contrainte 5). Ne pas modifier le fond.
export const DISCLOSURE_TEXT =
  'Ce site percoit des commissions sur certains liens, sans surcout pour vous.';

// Jeton Cloudflare Web Analytics (mesure d'audience respectueuse de la vie privee).
// Laisser VIDE si tu actives l'analytics directement depuis le tableau de bord
// Cloudflare (methode recommandee, sans code). Sinon, colle ici le jeton fourni
// par Cloudflare (Web Analytics > Add a site > methode manuelle). Voir le README.
export const CLOUDFLARE_ANALYTICS_TOKEN = 'c1c4a5dbfca44eb583f80ed98a831331';
