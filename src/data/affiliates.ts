// ============================================================================
// FICHIER DE REDIRECTION AFFILIEE CENTRALISE
// ============================================================================
// Chaque lien "produit" du site passe par /go/<slug>/ et est defini ICI.
// Pour changer une destination (ou brancher ton lien affilie une fois le
// programme confirme), modifie UNE SEULE ligne ci-dessous : aucun article
// n'est a toucher.
//
// Statut (voir docs/programmes.md) :
//   'a-confirmer' = programme non encore confirme pour un editeur au Senegal.
//                   L'URL pointe vers la page officielle PUBLIQUE (sans
//                   identifiant d'affiliation). Aucune commission n'est percue.
//   'actif'       = ton lien affilie de tracking est en place.
//
// Pour activer : remplace `url` par ton lien de tracking et passe `status`
// a 'actif'. Exemple :
//   url: 'https://www.hostinger.com/?REFERRALCODE=papi123', status: 'actif'
// ============================================================================

export type AffiliateStatus = 'a-confirmer' | 'actif';

export interface AffiliateLinkData {
  /** Nom affiche (facultatif, pour la page /go). */
  name: string;
  /** Destination reelle de la redirection. */
  url: string;
  status: AffiliateStatus;
}

export const AFFILIATES: Record<string, AffiliateLinkData> = {
  // --- Hebergement / domaines ---
  hostinger: {
    name: 'Hostinger',
    url: 'https://www.hostinger.com/fr/',
    status: 'a-confirmer',
  },
  namecheap: {
    name: 'Namecheap',
    url: 'https://www.namecheap.com/',
    status: 'a-confirmer',
  },
  cloudways: {
    name: 'Cloudways',
    url: 'https://www.cloudways.com/',
    status: 'a-confirmer',
  },

  // --- Helpdesk / ticketing ---
  liveagent: {
    name: 'LiveAgent',
    url: 'https://www.liveagent.com/',
    status: 'a-confirmer',
  },
  'zoho-desk': {
    name: 'Zoho Desk',
    url: 'https://www.zoho.com/fr/desk/',
    status: 'a-confirmer',
  },
  freshdesk: {
    name: 'Freshdesk',
    url: 'https://www.freshworks.com/freshdesk/',
    status: 'a-confirmer',
  },

  // --- Telephonie / VoIP / PBX ---
  '3cx': {
    name: '3CX',
    url: 'https://www.3cx.fr/',
    status: 'a-confirmer',
  },

  // --- Formations IT ---
  // (A ajouter une fois une plateforme confirmee : Coursera, Udemy, etc.)

  // --- Marketing & e-mailing ---
  'systeme-io': {
    name: 'Systeme.io',
    url: 'https://systeme.io/fr/',
    status: 'a-confirmer',
  },
  brevo: {
    name: 'Brevo',
    url: 'https://www.brevo.com/fr/',
    status: 'a-confirmer',
  },
  getresponse: {
    name: 'GetResponse',
    url: 'https://www.getresponse.com/fr',
    status: 'a-confirmer',
  },
  mailerlite: {
    name: 'MailerLite',
    url: 'https://www.mailerlite.com/',
    status: 'a-confirmer',
  },
  'zoho-crm': {
    name: 'Zoho CRM',
    url: 'https://www.zoho.com/fr/crm/',
    status: 'a-confirmer',
  },

  // --- Securite : VPN & gestionnaires de mots de passe ---
  nordvpn: {
    name: 'NordVPN',
    url: 'https://nordvpn.com/fr/',
    status: 'a-confirmer',
  },
  surfshark: {
    name: 'Surfshark',
    url: 'https://surfshark.com/fr/',
    status: 'a-confirmer',
  },
  'proton-vpn': {
    name: 'Proton VPN',
    url: 'https://protonvpn.com/',
    status: 'a-confirmer',
  },
  nordpass: {
    name: 'NordPass',
    url: 'https://nordpass.com/fr/',
    status: 'a-confirmer',
  },
  bitwarden: {
    name: 'Bitwarden',
    url: 'https://bitwarden.com/',
    status: 'a-confirmer',
  },
  '1password': {
    name: '1Password',
    url: 'https://1password.com/',
    status: 'a-confirmer',
  },

  // --- Centres de contact ---
  // Aheeva : pas de programme d'affiliation public (modele partenaire/revendeur).
  // Lien vers le site officiel ; monetisation via partenariat a etudier (voir docs/programmes.md).
  aheeva: {
    name: 'Aheeva',
    url: 'https://www.aheeva.com/',
    status: 'a-confirmer',
  },
  bulltech: {
    name: 'BullTech',
    url: 'https://bulltechgroup.co.za/',
    status: 'a-confirmer',
  },

  // --- Telecoms & infrastructure ---
  // La plupart fonctionnent en compte direct / partenaire (peu d'affiliation PayPal).
  // Liens vers sites officiels ; voir docs/programmes.md.
  telnyx: {
    name: 'Telnyx',
    url: 'https://telnyx.com/',
    status: 'a-confirmer',
  },
  twilio: {
    name: 'Twilio',
    url: 'https://www.twilio.com/',
    status: 'a-confirmer',
  },
  yealink: {
    name: 'Yealink',
    url: 'https://www.yealink.com/',
    status: 'a-confirmer',
  },
  grandstream: {
    name: 'Grandstream',
    url: 'https://www.grandstream.com/',
    status: 'a-confirmer',
  },
};

/** Renvoie la data d'un slug, ou undefined si inconnu. */
export function getAffiliate(slug: string): AffiliateLinkData | undefined {
  return AFFILIATES[slug];
}
