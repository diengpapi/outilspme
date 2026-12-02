import type { Locale } from './config';

/**
 * Correspondances FR <-> EN entre articles traitant du MEME sujet.
 * Sert a la fois aux balises hreflang (BaseLayout) et au selecteur de langue,
 * pour eviter toute duplication de mapping.
 *
 * Regles :
 *  - Chaque paire associe deux articles de la MEME categorie.
 *  - On n'ajoute une paire que lorsque l'equivalence est reelle (pas une simple
 *    ressemblance de titre). Les articles sans equivalent (ex. pages pays propres
 *    a une langue) ne figurent PAS ici : ils restent mono-langue.
 */
export const ARTICLE_PAIRS: ReadonlyArray<{ fr: string; en: string }> = [
  // centres-contact
  { fr: 'aheeva-solution-centre-de-contact', en: 'aheeva-contact-center-solution' },
  { fr: 'centre-appel-vs-centre-de-contact', en: 'call-center-vs-contact-center' },
  { fr: 'meilleur-logiciel-centre-de-contact', en: 'best-contact-center-software' },
  // formations
  { fr: 'apprendre-administration-reseau-en-ligne', en: 'learn-network-administration-online' },
  { fr: 'certifications-it-afrique', en: 'it-certifications-africa' },
  { fr: 'meilleure-plateforme-formation-it-en-ligne', en: 'best-online-it-training-platforms' },
  // hebergement
  { fr: 'acheter-nom-de-domaine-entreprise-africaine', en: 'buy-domain-name-african-business' },
  { fr: 'com-net-ou-domaine-local', en: 'com-net-or-local-domain' },
  { fr: 'hebergement-wordpress-pme', en: 'wordpress-hosting-sme' },
  { fr: 'hostinger-avis-alternatives', en: 'hostinger-review-alternatives' },
  { fr: 'meilleur-hebergeur-pme-afrique-ouest', en: 'best-web-hosting-sme-africa' },
  { fr: 'noms-de-domaine-locaux-afrique', en: 'local-domain-names-africa' },
  // helpdesk
  { fr: 'checklist-securite-informatique-pme', en: 'it-security-checklist-sme' },
  { fr: 'comment-choisir-logiciel-support-client', en: 'how-to-choose-helpdesk-software' },
  { fr: 'freshdesk-vs-zoho-desk-vs-liveagent', en: 'freshdesk-vs-zoho-desk-vs-liveagent-en' },
  { fr: 'logiciel-supervision-reseau-pme', en: 'network-monitoring-software-sme' },
  { fr: 'logiciel-ticketing-gratuit', en: 'free-ticketing-software' },
  { fr: 'meilleur-logiciel-helpdesk-pme', en: 'best-helpdesk-software-sme' },
  // marketing
  { fr: 'creer-newsletter-professionnelle', en: 'create-professional-newsletter' },
  { fr: 'email-marketing-pme-afrique', en: 'email-marketing-sme-africa' },
  { fr: 'meilleur-crm-pme', en: 'best-crm-for-sme' },
  { fr: 'meilleur-logiciel-emailing-pme', en: 'best-email-marketing-software-sme' },
  // securite
  { fr: 'gestionnaire-mots-de-passe-pme', en: 'best-password-manager-sme' },
  { fr: 'meilleur-vpn-entreprise', en: 'best-business-vpn' },
  { fr: 'pourquoi-vpn-pme', en: 'why-vpn-for-sme' },
  { fr: 'protection-donnees-personnelles-pme-afrique', en: 'data-protection-sme-africa' },
  { fr: 'securiser-mots-de-passe-entreprise', en: 'secure-passwords-business' },
  // telecoms
  { fr: 'choisir-operateur-connectivite-pme', en: 'choose-telecom-operator-connectivity' },
  { fr: 'fournisseur-trunk-sip', en: 'best-sip-trunk-provider' },
  { fr: 'telephones-ip-materiel-voip', en: 'best-ip-phones-voip-hardware' },
  { fr: 'acheter-materiel-it-telecom-afrique', en: 'buy-it-telecom-hardware-africa' },
  // telephonie
  { fr: 'logiciel-centre-appel-pme', en: 'call-center-software-sme' },
  { fr: 'meilleur-logiciel-voip-pme', en: 'best-voip-software-sme' },
  { fr: 'migrer-telephonie-fixe-vers-voip', en: 'migrate-landline-to-voip' },
  { fr: 'numero-telephone-virtuel-professionnel', en: 'business-virtual-phone-number' },
  { fr: 'pbx-heberge-vs-ipbx-sur-site', en: 'hosted-pbx-vs-on-premise' },
  { fr: 'standard-telephonique-virtuel-entreprise', en: 'virtual-phone-system-business' },
];

const FR_TO_EN = new Map(ARTICLE_PAIRS.map((p) => [p.fr, p.en]));
const EN_TO_FR = new Map(ARTICLE_PAIRS.map((p) => [p.en, p.fr]));

/** Renvoie le slug de l'article equivalent dans l'autre langue, ou null s'il n'existe pas. */
export function counterpartSlug(lang: Locale, id: string): string | null {
  if (lang === 'fr') return FR_TO_EN.get(id) ?? null;
  if (lang === 'en') return EN_TO_FR.get(id) ?? null;
  return null;
}
