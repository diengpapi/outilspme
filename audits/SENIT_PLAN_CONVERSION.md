# SENIT Services — Stratégie de conversion & plan de mise en œuvre (étude)

> **Étude et proposition uniquement.** Aucun contenu existant modifié, aucun CTA ajouté, aucun commit. Date : 2026-12-16.

## 1. Principe : relier le contenu éditorial aux prestations sans nuire à la crédibilité
Le site tire sa force de son **indépendance éditoriale**. La conversion doit donc être **honnête et non intrusive** :
- Un **seul** bloc CTA par article, **en fin de contenu** (jamais au milieu, jamais en pop-up).
- Bloc **visuellement distinct** de l'éditorial, libellé clairement comme un **service SENIT** (pas déguisé en recommandation).
- Transparence maintenue : le lecteur comprend qu'OutilsPME est édité par SENIT, qui propose des prestations — en complément de la divulgation d'affiliation déjà en place.

## 2. Cartographie articles → prestations
> Déduit des catégories et slugs **réels** du site. Les listes ci-dessous sont les **cibles prioritaires** (fort rapport intention/prestation), pas une liste exhaustive.

| Prestation | Silos / articles sources | CTA proposé |
|---|---|---|
| **GLPI (install + accompagnement)** | helpdesk : `comment-choisir-logiciel-support-client` / `how-to-choose-helpdesk-software`, comparatifs helpdesk ; `logiciel-supervision-reseau-pme` / `network-monitoring-software-sme` | « Besoin d'aide pour déployer GLPI ? SENIT installe et configure votre outil → Demander un devis » |
| **Téléphonie IP / VoIP** | silo téléphonie (VoIP, PBX hébergé vs sur site, SIP), `choisir-operateur-connectivite-pme` | « Mettre en place votre téléphonie IP ? SENIT vous accompagne (Asterisk/IPBX) → Demander un devis » |
| **Centre de contact (conseil/intégration)** | silo `centres-contact/*` | « Projet de centre de contact ? SENIT conseille et intègre → Demander un devis » |
| **Audit informatique & réseau** | sécurité (`checklist-securite-informatique-pme`), télécoms/réseaux, pages pays (connectivité), Linux | « Faire le point sur votre informatique ? Demandez un audit SENIT → Demander un devis » |
| **Formation** | silo `formations/*` (certifications, plateformes de formation) | « Monter en compétence votre équipe ? Formations sur mesure SENIT → Demander un devis » |

## 3. Parcours de conversion (entonnoir)
```
Article (SEO, intention) ──► Bloc CTA en fin d'article ──► Page prestation /services/<slug>/
        │                                                         │
        └──────────────► Hub /services/ ◄────────────────────────┘
                                   │
                                   ▼
                         Formulaire de devis ──► E-mail qualifié à SENIT ──► Échange / proposition
```
- **Entrée** : trafic SEO sur les articles (déjà existant) + nav « Services ».
- **Milieu** : pages prestations claires (bénéfice, livrables, limites, fourchette).
- **Sortie** : formulaire court → lead qualifié par e-mail.
- **Mesure** : Cloudflare Web Analytics (déjà en place) pour les vues des pages `/services/` ; suivi des envois de formulaire via l'outil choisi.

## 4. Composant CTA réutilisable (proposition technique)
- Un composant unique `src/components/QuoteCTA.astro` prenant `lang` + `service` (slug de la prestation ciblée) → affiche le bon message et pointe vers `/services/<slug>/` ou directement `#devis`.
- Réutilisé sur les pages prestations **et** inséré en fin des articles prioritaires.
> Création = modification de `src/` → **hors de cette étude**, lot dédié validé.

## 5. Plan de mise en œuvre priorisé (après validation)
**Lot S-1 — Socle services (MVP)**
1. `src/data/services.ts` (approche A) + hub `/services/` (FR+EN).
2. 2 pages prestations prioritaires (voir recommandation finale).
3. Composant `QuoteCTA.astro`.
4. Formulaire de devis (Web3Forms gratuit) + mise à jour `politique-de-confidentialite`.
- *Critère de validation* : hub + 2 pages en ligne, un envoi test du formulaire reçu par SENIT, séparation éditoriale visible.

**Lot S-2 — Conversion éditoriale**
5. Insérer `QuoteCTA` en fin des articles prioritaires (GLPI/helpdesk, VoIP, supervision) — commencer par une poignée, pas tout le site.
6. Ajouter « Services » à la nav (Header) + footer + clé i18n.
- *Critère de validation* : CTA visibles, non intrusifs, build à 149+ pages OK.

**Lot S-3 — Complément**
7. Les 2 prestations restantes (pages détail).
8. CTA sur les silos réseau/sécurité/centres-contact/formation.
9. JSON-LD `Service`/`Offer` (optionnel) + éventuelle page `/devis/` dédiée.
- *Critère de validation* : couverture complète des 4 prestations.

> Chaque lot suit le cycle habituel : audit/plan → validation → édition → build/tests → diff + bilan → commit sur ton accord → **tu pushes**. Aucun push/déploiement de ma part.

## 6. Garde-fous de crédibilité (à respecter dans tous les lots)
- Un seul CTA par page, en fin de contenu.
- Jamais de CTA SENIT qui contredit une recommandation éditoriale.
- Maintenir la divulgation d'affiliation + une mention « édité par SENIT Services ».
- Pas de pop-up, pas d'auto-scroll, pas de bandeau collant agressif.
