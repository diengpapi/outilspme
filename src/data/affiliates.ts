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
};

/** Renvoie la data d'un slug, ou undefined si inconnu. */
export function getAffiliate(slug: string): AffiliateLinkData | undefined {
  return AFFILIATES[slug];
}
