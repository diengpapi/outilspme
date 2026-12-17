// ============================================================================
// CTA SENIT par article — DONNEES CENTRALISEES (Lot S-2)
// ============================================================================
// Associe un article (par son id = nom de fichier sans .md, cf. loader glob)
// a une prestation SENIT. Le template d'article (src/pages/[lang]/[category]/
// [slug].astro) lit cette table et rend <QuoteCTA> en fin de contenu.
//
// Regles :
//   - Ne lister QUE des articles hasAffiliate:false (pas de concurrence avec
//     les liens affilies).
//   - La cle ('audit' | 'glpi' | 'connectivite') pilote le message via quote.cta.<cle>.
//   - 'glpi' reste en reserve pour un futur article IT interne dedie (non
//     utilise en S-2 : la paire support client externe a ete ecartee).
// ============================================================================

export const ARTICLE_CTA: Record<string, 'audit' | 'glpi' | 'connectivite'> = {
  'logiciel-supervision-reseau-pme': 'audit',
  'network-monitoring-software-sme': 'audit',
  'checklist-securite-informatique-pme': 'audit',
  'it-security-checklist-sme': 'audit',
  'choisir-operateur-connectivite-pme': 'connectivite',
  'choose-telecom-operator-connectivity': 'connectivite',
};
