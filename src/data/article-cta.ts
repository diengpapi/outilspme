// ============================================================================
// CTA SENIT par article — DONNEES CENTRALISEES (Lot S-2)
// ============================================================================
// Associe un article (par son id = nom de fichier sans .md, cf. loader glob)
// a une prestation SENIT. Le template d'article (src/pages/[lang]/[category]/
// [slug].astro) lit cette table et rend <QuoteCTA> en fin de contenu.
//
// Regles :
//   - Eligibilite (notion 3, Lot D2D7) : juger selon le DOMAINE du parcours
//     affilie vs le domaine de la prestation du CTA (eviter la concurrence sur
//     le meme domaine). hasAffiliate n'est plus le critere unique ; un article
//     qui draine vers un domaine affilie DIFFERENT du CTA reste eligible.
//   - La cle ('audit' | 'glpi' | 'connectivite' | 'formation' | 'voip') pilote le
//     message via quote.cta.<cle>.
//   - 'glpi' reste en reserve pour un futur article IT interne dedie (non
//     utilise en S-2 : la paire support client externe a ete ecartee).
//   - 'formation' (Lot S-3C) : articles formation propres (0 /go/, pas de funnel
//     affilie), domaine distinct de l'affiliation -> eligibles.
//   - 'voip' (Lot S-3D) : guides VoIP informationnels (migration) ; la prestation
//     SENIT (audit/conseil/integration Asterisk/IPBX) est d'une couche distincte
//     de l'affiliation logicielle (/go/3cx) -> complementaire, pas concurrente.
// ============================================================================

export const ARTICLE_CTA: Record<string, 'audit' | 'glpi' | 'connectivite' | 'formation' | 'voip'> = {
  'logiciel-supervision-reseau-pme': 'audit',
  'network-monitoring-software-sme': 'audit',
  'checklist-securite-informatique-pme': 'audit',
  'it-security-checklist-sme': 'audit',
  'choisir-operateur-connectivite-pme': 'connectivite',
  'choose-telecom-operator-connectivity': 'connectivite',
  // Lot S-3C : CTA Formation (3 paires FR/EN).
  'meilleure-plateforme-formation-it-en-ligne': 'formation',
  'best-online-it-training-platforms': 'formation',
  'apprendre-administration-reseau-en-ligne': 'formation',
  'learn-network-administration-online': 'formation',
  'certifications-it-afrique': 'formation',
  'it-certifications-africa': 'formation',
  // Lot S-3D : CTA VoIP (paire Migration uniquement).
  'migrer-telephonie-fixe-vers-voip': 'voip',
  'migrate-landline-to-voip': 'voip',
};
