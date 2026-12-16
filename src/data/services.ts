// ============================================================================
// PRESTATIONS SENIT SERVICES — DONNEES CENTRALISEES (Lot S-1)
// ============================================================================
// Source unique des offres commerciales SENIT affichees dans la rubrique
// /services/. Les pages (hub + detail) lisent ce fichier. Modele : affiliates.ts.
//
// Regles :
//   - `published: true`  -> une page detail /services/<slug>/ est generee.
//   - `published: false` -> la prestation apparait au hub (carte « Bientot »),
//                           sans page detail (Lot S-3).
//   - Tarifs : « Sur devis » uniquement (pas de montant indicatif).
//   - Contact : senitservicesn@gmail.com (aucun telephone/WhatsApp publie).
// ============================================================================

import type { Locale } from '../i18n/config';

export interface ServiceContent {
  /** H1 / titre de carte. */
  title: string;
  /** Benefice en une ligne (carte du hub). */
  tagline: string;
  /** <title> de la page detail. */
  metaTitle: string;
  /** meta description de la page detail. */
  metaDescription: string;
  /** « Pour qui ? ». */
  audience: string;
  /** Probleme concret resolu (accroche). */
  problem: string;
  /** Ce que comprend la prestation. */
  included: string[];
  /** Livrables remis au client. */
  deliverables: string[];
  /** Limites de l'intervention (honnetete). */
  limits: string[];
  /** Modalites : a distance / sur site. */
  delivery: string;
  /** Prestations complementaires. */
  complements: string[];
}

export interface ServiceOffer {
  /** Identifiant interne stable (independant de la langue). */
  key: string;
  /** Slug par langue (peut differer entre FR et EN). */
  slug: Record<Locale, string>;
  /** Ordre d'affichage sur le hub. */
  order: number;
  /** true = page detail generee en S-1. */
  published: boolean;
  content: Record<Locale, ServiceContent>;
}

// Modalites communes (contrainte editeur) : distance FR+EN, sur site au Senegal.
const DELIVERY_FR =
  "Prestation disponible a distance pour les clients francophones et anglophones. Les interventions sur site sont possibles au Senegal, selon disponibilite et perimetre convenu.";
const DELIVERY_EN =
  'Available remotely for French- and English-speaking clients. On-site work is possible in Senegal, subject to availability and the agreed scope.';

export const SERVICES: ServiceOffer[] = [
  {
    key: 'audit',
    order: 1,
    published: true,
    slug: { fr: 'audit-informatique-reseau', en: 'it-network-audit' },
    content: {
      fr: {
        title: 'Audit informatique & reseau',
        tagline:
          "Faites le point sur votre parc, votre reseau et vos risques, avec un plan d'action priorise.",
        metaTitle: 'Audit informatique & reseau pour PME | SENIT Services',
        metaDescription:
          "Audit de votre informatique et de votre reseau : inventaire, securite, connectivite et recommandations priorisees. A distance ou sur site au Senegal. Sur devis.",
        audience:
          "PME de 5 a 50 postes, sans service informatique dedie, confrontees a des lenteurs, des pannes reseau ou une securite incertaine.",
        problem:
          "Vous manquez de visibilite sur votre parc, votre reseau et vos risques, et vous decidez un peu a l'aveugle.",
        included: [
          'Inventaire du parc (postes, serveurs, equipements reseau)',
          'Schema et analyse du reseau (LAN, Wi-Fi, acces operateurs)',
          'Revue de securite de base (comptes, acces, sauvegardes)',
          'Identification des points faibles et des priorites',
        ],
        deliverables: ["Rapport d'audit clair", "Plan d'action priorise", 'Schema reseau'],
        limits: [
          "Pas de test d'intrusion offensif",
          'La remediation n\'est pas incluse (devis separe)',
          'Pas d\'audit de conformite reglementaire approfondi',
        ],
        delivery: DELIVERY_FR,
        complements: [
          'Mise en oeuvre des recommandations',
          'Deploiement GLPI pour le suivi du parc et du support',
          'Supervision et accompagnement continus',
        ],
      },
      en: {
        title: 'IT & network audit',
        tagline:
          'Get a clear picture of your IT, network and risks, with a prioritized action plan.',
        metaTitle: 'IT & network audit for SMEs | SENIT Services',
        metaDescription:
          'Audit of your IT and network: inventory, security, connectivity and prioritized recommendations. Remote or on-site in Senegal. On request.',
        audience:
          'SMEs with 5 to 50 workstations, without a dedicated IT team, facing slowdowns, network outages or uncertain security.',
        problem:
          'You lack visibility over your equipment, your network and your risks, and decisions are made somewhat in the dark.',
        included: [
          'Equipment inventory (workstations, servers, network gear)',
          'Network diagram and analysis (LAN, Wi-Fi, operator links)',
          'Baseline security review (accounts, access, backups)',
          'Identification of weak points and priorities',
        ],
        deliverables: ['A clear audit report', 'A prioritized action plan', 'Network diagram'],
        limits: [
          'No offensive penetration testing',
          'Remediation is not included (quoted separately)',
          'No in-depth regulatory compliance audit',
        ],
        delivery: DELIVERY_EN,
        complements: [
          'Implementation of the recommendations',
          'GLPI deployment for asset and support tracking',
          'Ongoing monitoring and support',
        ],
      },
    },
  },
  {
    key: 'glpi',
    order: 2,
    published: true,
    slug: { fr: 'glpi', en: 'glpi' },
    content: {
      fr: {
        title: 'Installation & accompagnement GLPI',
        tagline:
          'Gerez votre parc IT et votre support (tickets) proprement avec GLPI, installe et configure pour vous.',
        metaTitle: 'Installation et configuration GLPI pour PME | SENIT Services',
        metaDescription:
          'Installation, configuration et accompagnement GLPI : inventaire du parc, helpdesk, prise en main. A distance ou sur site au Senegal. Sur devis.',
        audience:
          'PME et organisations qui veulent gerer leur parc informatique et leur support (tickets) de facon structuree (ITSM).',
        problem:
          "Vos demandes de support sont eparpillees par e-mail, sans inventaire ni suivi des incidents et du materiel.",
        included: [
          'Installation de GLPI (sur VPS ou serveur)',
          'Configuration (entites, parc, helpdesk, categories, SLA de base)',
          'Inventaire automatique via agent',
          'Personnalisation de base, comptes et roles',
          'Prise en main avec votre equipe',
        ],
        deliverables: [
          'Instance GLPI operationnelle',
          'Comptes et roles configures',
          'Guide de prise en main',
        ],
        limits: [
          "L'hebergement (VPS) est a votre charge ou propose en option",
          'Les developpements de plugins sur mesure ne sont pas inclus dans l\'offre de base',
          'La migration de donnees existantes se chiffre separement',
        ],
        delivery: DELIVERY_FR,
        complements: [
          'Accompagnement et support mensuel',
          'Integration de la messagerie',
          'Formation des agents',
          'Supervision reseau',
        ],
      },
      en: {
        title: 'GLPI setup & support',
        tagline:
          'Manage your IT assets and support (tickets) properly with GLPI, installed and configured for you.',
        metaTitle: 'GLPI installation and configuration for SMEs | SENIT Services',
        metaDescription:
          'GLPI installation, configuration and support: asset inventory, helpdesk, onboarding. Remote or on-site in Senegal. On request.',
        audience:
          'SMEs and organizations that want to manage their IT assets and support (tickets) in a structured way (ITSM).',
        problem:
          'Your support requests are scattered across email, with no inventory and no tracking of incidents or hardware.',
        included: [
          'GLPI installation (on a VPS or server)',
          'Configuration (entities, assets, helpdesk, categories, basic SLAs)',
          'Automatic inventory via agent',
          'Basic customization, accounts and roles',
          'Onboarding with your team',
        ],
        deliverables: [
          'A working GLPI instance',
          'Accounts and roles configured',
          'An onboarding guide',
        ],
        limits: [
          'Hosting (VPS) is your responsibility or offered as an option',
          'Custom plugin development is not part of the base offer',
          'Migration of existing data is quoted separately',
        ],
        delivery: DELIVERY_EN,
        complements: [
          'Monthly support and assistance',
          'Email integration',
          'Agent training',
          'Network monitoring',
        ],
      },
    },
  },
  {
    key: 'voip',
    order: 3,
    published: false,
    slug: { fr: 'telephonie-ip-voip', en: 'ip-telephony-voip' },
    content: {
      fr: {
        title: 'Telephonie IP, VoIP & centres de contact',
        tagline:
          'Reduisez vos couts telecom et professionnalisez votre accueil telephonique (Asterisk/IPBX).',
        metaTitle: 'Telephonie IP, VoIP & centres de contact pour PME | SENIT Services',
        metaDescription:
          'Conseil et mise en place de telephonie IP/VoIP (Asterisk, IPBX), SVI, files d\'attente, centres de contact. A distance ou sur site au Senegal. Sur devis.',
        audience:
          "PME, centres d'appel et structures multi-sites voulant reduire leurs couts telecom ou se doter d'un standard professionnel.",
        problem:
          "Couts d'appels eleves, absence de standard, besoin de file d'attente, de SVI ou d'enregistrement des appels.",
        included: [
          'Audit des besoins et conseil d\'architecture (Asterisk/IPBX, trunk SIP)',
          'Configuration (extensions, SVI, files d\'attente, enregistrement)',
          'Integration de telephones IP',
          'Tests et mise en service',
        ],
        deliverables: [
          'IPBX configure',
          'Plan de numerotation',
          "Documentation d'exploitation",
          "Formation de l'administrateur",
        ],
        limits: [
          "Les couts de trunk SIP / operateur et le materiel ne sont pas inclus",
          'La qualite reseau (QoS) doit etre validee (lien avec l\'audit)',
          "La portabilite de numero depend de l'operateur",
        ],
        delivery: DELIVERY_FR,
        complements: [
          'Trunk SIP (via operateur/partenaire)',
          'Maintenance et supervision',
          'Formation',
        ],
      },
      en: {
        title: 'IP telephony, VoIP & contact centers',
        tagline:
          'Cut telecom costs and professionalize your phone handling (Asterisk/IPBX).',
        metaTitle: 'IP telephony, VoIP & contact centers for SMEs | SENIT Services',
        metaDescription:
          'Advice and setup of IP/VoIP telephony (Asterisk, IPBX), IVR, call queues, contact centers. Remote or on-site in Senegal. On request.',
        audience:
          'SMEs, call centers and multi-site organizations looking to cut telecom costs or set up a professional phone system.',
        problem:
          'High call costs, no switchboard, a need for call queues, IVR or call recording.',
        included: [
          'Needs audit and architecture advice (Asterisk/IPBX, SIP trunk)',
          'Configuration (extensions, IVR, queues, recording)',
          'IP phone integration',
          'Testing and go-live',
        ],
        deliverables: [
          'A configured IPBX',
          'A numbering plan',
          'Operations documentation',
          'Administrator training',
        ],
        limits: [
          'SIP trunk / operator costs and hardware are not included',
          'Network quality (QoS) must be validated (tied to the audit)',
          'Number portability depends on the operator',
        ],
        delivery: DELIVERY_EN,
        complements: [
          'SIP trunk (via operator/partner)',
          'Maintenance and monitoring',
          'Training',
        ],
      },
    },
  },
  {
    key: 'formation',
    order: 4,
    published: false,
    slug: { fr: 'formation-informatique', en: 'it-training' },
    content: {
      fr: {
        title: 'Formation & accompagnement informatique',
        tagline:
          'Faites monter votre equipe en competence : Linux, reseaux, VoIP/Asterisk, GLPI, support.',
        metaTitle: 'Formation & accompagnement informatique PME | SENIT Services',
        metaDescription:
          'Formations sur mesure pour vos equipes : Linux, reseaux, VoIP/Asterisk, GLPI, support. A distance ou sur site au Senegal. Sur devis.',
        audience:
          'Equipes PME, techniciens et administrateurs debutants a intermediaires.',
        problem:
          'Votre equipe doit monter en competence sur Linux, les reseaux, la VoIP/Asterisk, GLPI ou les bonnes pratiques de support.',
        included: [
          'Sessions sur mesure (Linux, reseaux, VoIP/Asterisk, GLPI, support, hygiene securite)',
          'A distance (visio) ou sur site',
          'Supports de formation fournis',
        ],
        deliverables: [
          'Support de formation',
          'Exercices',
          'Attestation de suivi (interne, hors certification officielle)',
        ],
        limits: [
          'Aucune certification officielle n\'est delivree',
          'La duree et le format sont a cadrer ensemble',
          'Prerequis selon le module',
        ],
        delivery: DELIVERY_FR,
        complements: [
          'Accompagnement post-formation',
          'Support',
          'Audit prealable',
        ],
      },
      en: {
        title: 'IT training & coaching',
        tagline:
          'Upskill your team: Linux, networking, VoIP/Asterisk, GLPI, support.',
        metaTitle: 'IT training & coaching for SMEs | SENIT Services',
        metaDescription:
          'Tailored training for your teams: Linux, networking, VoIP/Asterisk, GLPI, support. Remote or on-site in Senegal. On request.',
        audience: 'SME teams, technicians and beginner-to-intermediate administrators.',
        problem:
          'Your team needs to build skills in Linux, networking, VoIP/Asterisk, GLPI or support best practices.',
        included: [
          'Tailored sessions (Linux, networking, VoIP/Asterisk, GLPI, support, security hygiene)',
          'Remote (video) or on-site',
          'Training materials provided',
        ],
        deliverables: [
          'Training materials',
          'Exercises',
          'Attendance certificate (internal, not an official certification)',
        ],
        limits: [
          'No official certification is issued',
          'Duration and format are scoped together',
          'Prerequisites depend on the module',
        ],
        delivery: DELIVERY_EN,
        complements: ['Post-training coaching', 'Support', 'Preliminary audit'],
      },
    },
  },
];

/** Prestations avec page detail (triees par ordre d'affichage). */
export function publishedServices(): ServiceOffer[] {
  return SERVICES.filter((s) => s.published).sort((a, b) => a.order - b.order);
}

/** Retrouve une prestation par son slug dans une langue donnee. */
export function getServiceBySlug(lang: Locale, slug: string): ServiceOffer | undefined {
  return SERVICES.find((s) => s.slug[lang] === slug);
}
