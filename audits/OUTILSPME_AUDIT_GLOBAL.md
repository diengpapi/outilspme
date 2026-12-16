# OUTILSPME — Audit global (technique + éditorial/SEO)

> **Audit en lecture seule.** Aucun fichier source/config modifié, aucun contenu créé, aucun commit/push/déploiement.
> Date : 2026-12-16. Statut des constats : **[V]** vérifié (commande/test ce jour) · **[PV]** partiellement vérifié · **[AC]** à confirmer.
> Rapports liés : `OUTILSPME_INVENTAIRE_COMMERCIAL.md`, `OUTILSPME_PLAN_ACTION_90_JOURS.md`.

## 0. Rectification du contexte
Le brief indique « D-2d-2 et D-2d-3 restent à réaliser ». **C'est obsolète.** **[V]** Les deux lots sont **commités, poussés et déployés** (D-2d-2 `70dbda6` ; D-2d-3 `40c0096`) et vérifiés en production ce jour. **Les 18/18 pages pays sont enrichies.**

## 1. Résumé exécutif
OutilsPME est un site **techniquement sain et éditorialement riche** : Astro 5.5 statique, 93 articles bilingues FR/EN bien structurés, SEO technique solide (hreflang réciproques, sitemap annoté, Schema.org complet, canonicals). Le **contenu est très en avance sur la monétisation** : l'infrastructure d'affiliation existe mais **aucun lien n'est encore rémunérateur** (0 identifiant de tracking), et **aucun dispositif de captation commerciale** (formulaire de devis, pages services SENIT) n'existe. **Le principal risque n'est pas technique : c'est l'absence de chaîne de revenu active** malgré un contenu prêt. Priorité stratégique : brancher les revenus (affiliation + SENIT) et faire monter l'indexation/le trafic.

## 2. État des lieux technique

### 2.1 Architecture & dépendances — [V]
- **Astro `^5.5.0`** + **@astrojs/sitemap `^3.3.0`** (seule dépendance de prod). Scripts : `dev`, `build`, `preview`, `check`. Sortie statique `dist/` (149 pages).
- Déploiement **Cloudflare Pages** (`netlify.toml` présent pour référence : build `npm run build`, publish `dist`, Node 20).
- Routage i18n : `src/pages/[lang]/[category]/[slug].astro` + index catégories ; redirection racine `/` → `/fr/` (JS + `<meta refresh>` fallback). **[V]**

### 2.2 SEO technique — [V] (local) / [V] (production)
- **Canonical** : présent et correct (vérifié en prod sur une page article). **[V]**
- **Hreflang** : `fr` / `en` / `x-default` réciproques, en HTML et annotés dans le sitemap (serialize sur les paires FR/EN). Vérifié en prod. **[V]**
- **Schema.org (JSON-LD)** : riche — `Article`, `FAQPage` (Question/Answer), `BreadcrumbList`, `WebPage`, `Organization`, `WebSite`. 115 pages avec ld+json ; 3 blocs sur une page article en prod. **[V]**
- **Métadonnées** : `<title>`, meta description, Open Graph complet (type, title, desc, url, locale, image 800×420 + alt), Twitter card, `article:published_time/modified_time`. **[V]**
- **robots.txt** : `Allow: /`, `Disallow: /go/`, lien sitemap. **[V]**
- **Sitemap** : exclut `/`, `/go/`, pages légales ; annotations hreflang. **[V]**
- **Google Search Console** : fichier de vérification présent et servi. **[V]** (données GSC **non disponibles** dans cet audit → aucune mesure de performance Google avancée. **[AC]**)

### 2.3 Images, responsive, accessibilité — [V]/[PV]
- **Images** : empreinte très légère (~20 `<img>` sur 149 pages, illustrations d'en-tête). **Toutes ont un `alt`** (0 sans alt). **[V]** Pas de `loading="lazy"`, mais impact négligeable vu le très faible nombre d'images. **[V]**
- **Responsive / tableaux mobile** : refonte mobile des tableaux comparatifs réalisée (Lot C-5). **[PV]** (confort mobile non re-testé sur appareil ce jour).
- **Accessibilité de base** : `lang` par page, `alt` présents, structure de titres Hx cohérente observée. **[PV]** (pas d'audit a11y automatisé type axe ce jour).
- **Performance / Core Web Vitals** : **[AC]** — non mesuré (pas de Lighthouse/CrUX dans cet audit). Le statique + faible poids d'images est favorable, mais à confirmer avec un outil.

### 2.4 Sécurité & déploiement — [V]/[PV]
- **En-têtes HTTP (prod)** : présents `x-content-type-options: nosniff`, `referrer-policy: strict-origin-when-cross-origin`. **Absents** : `Content-Security-Policy`, `Strict-Transport-Security` (HSTS), `X-Frame-Options`, `Permissions-Policy`. **[V]** → durcissement possible via un fichier `public/_headers` (Cloudflare Pages) — **aucun `_headers` présent** aujourd'hui. **[V]**
- **Redirections** : `/go/<slug>/` (301-like via `<meta refresh 0>` + `window.location.replace`, `noindex,nofollow`, `rel="sponsored nofollow noopener"`). **[V]** Racine → `/fr/`. **[V]**
- **Liens cassés** : contrôle exhaustif des 149 pages **non relancé** ce jour (script de vérif historique hors scratchpad courant). **[AC]** — à rejouer (voir plan).
- **404** : page `404.astro` présente. **[V]**
- **Formulaires** : **aucun `<form>`** dans le site ; contact uniquement par **mailto** (`senitservicesn@gmail.com`, lien « signaler une erreur »). **[V]** → voir axe SENIT.

## 3. État des lieux éditorial / SEO

### 3.1 Inventaire (93 articles) — [V]
- **Types** : 58 **guides**, 35 **comparatifs**.
- **Langues / catégories** (FR / EN) :

| Catégorie | FR | EN |
|---|---|---|
| pays | 10 | 8 |
| téléphonie | 6 | 6 |
| hébergement | 6 | 6 |
| helpdesk | 7 | 6 |
| sécurité | 5 | 5 |
| télécoms | 4 | 4 |
| marketing | 4 | 4 |
| centres-contact | 3 | 3 |
| formations | 3 | 3 |

- **Paires FR/EN** : ~36-38 paires mappées (`src/i18n/article-pairs.ts`) ; le reste sont des articles **mono-langue** (sans version associée) — normal mais à connaître. **[PV]**
- **Intention** : 67 commerciale / 26 informationnelle. **[V]**

### 3.2 Sources — [V]
- **74 pages sourcées**, **19 sans sources** (`sources: []`). Les pages pays sont désormais **toutes** sourcées (D-2d terminé). Les 19 pages sans sources sont surtout des **guides informationnels transverses** : checklists sécurité, « pourquoi un VPN », newsletters, e-mail marketing, choix d'opérateur, protection des données, etc.
- **Pages à sourcer en priorité** (fort intérêt PME + crédibilité) : `checklist-securite-informatique-pme` / `it-security-checklist-sme`, `protection-donnees-personnelles-pme-afrique` / `data-protection-sme-africa`, `choisir-operateur-connectivite-pme` / `choose-telecom-operator-connectivity`, `pourquoi-vpn-pme` / `why-vpn-for-sme`.

### 3.3 Maillage interne — [V]/[PV]
- Maillage contextuel réalisé (Lot C-4) ; chaque page pays pointe vers guides domaine/hébergement et silos télécoms/helpdesk/marketing/sécurité. **[PV]**
- **Pages orphelines** (sans lien entrant) : **non calculé exhaustivement** ce jour. **[AC]** — à vérifier avec un script de graphe de liens (voir plan).

### 3.4 Chevauchements / contenus à renforcer — [PV]
- **Chevauchement potentiel** : `comment-choisir-logiciel-support-client` vs `how-to-choose-helpdesk-software` (FR/EN, OK) et le comparatif helpdesk — vérifier la complémentarité guide/comparatif plutôt que la redondance. **[AC]**
- **Contenus à forte intention commerciale sans monétisation** : voir `OUTILSPME_INVENTAIRE_COMMERCIAL.md` §3 (8 pages).

## 4. Ce qui est TERMINÉ (vérifié)
- Lots A (crédibilité/auteur/légal), B (comparatifs), C-1→C-5 (hreflang, OG, sitemap, maillage, mobile). **[PV]** (via git log + artefacts observés)
- D-2a, D-2b, D-2c. **[PV]**
- **D-2d-1/2/3 : 18/18 pages pays enrichies, en production.** **[V]**
- Infrastructure technique : i18n, SEO on-page, Schema.org, sitemap/robots, redirections `/go/`, analytics Cloudflare (beacon en prod). **[V]**

## 5. Ce qui est INCOMPLET
- **Monétisation affiliation** : infra prête mais **0 lien actif** (tous `a-confirmer`). **[V]**
- **Axe SENIT Services** : **inexistant** sur le site (pas de page service, pas de formulaire de devis, pas de CTA). **[V]**
- **8 pages commerciales sans lien affilié** (manque à gagner). **[V]**
- **19 pages sans sources**. **[V]**
- **Mesure** : Cloudflare WA installé mais **clics `/go/` non mesurés** ; pas de données GSC exploitées (D-1 en attente). **[V]/[AC]**

## 6. Anomalies & risques
| # | Constat | Gravité | Statut |
|---|---|---|---|
| R1 | **Aucun revenu possible** : liens affiliés sans tracking + pas d'offre SENIT | Élevée (stratégique) | [V] |
| R2 | **Encaissement non confirmé** (PayPal Sénégal « send only » ?) — bloque toute affiliation | Élevée | [AC] (côté utilisateur) |
| R3 | En-têtes de sécurité incomplets (pas de CSP/HSTS/X-Frame) | Faible/Moyenne | [V] |
| R4 | Contrôle liens cassés non rejoué ce jour | Faible | [AC] |
| R5 | Pages orphelines possibles (non calculées) | Faible | [AC] |
| R6 | Conflit d'intérêt **ExahTech/Aheeva/BullTech** : présence éditoriale à encadrer d'une mention de transparence | Moyenne (réputation) | [PV] |

## 7. Recommandations classées par priorité
**P0 (revenu, cette quinzaine)**
1. Débloquer l'encaissement (PayPal recevoir+retirer ; sinon Payoneer/Wise). *(R2)*
2. Activer la **Vague 1 d'affiliation** (Namecheap/Impact, Systeme.io, Hostinger) — voir `docs/activation-affiliation.md`. *(R1)*
3. Créer l'**axe SENIT minimal** : 1 page « Services » + 1 formulaire de devis + CTA sur les pages à forte intention. *(R1)* (exécution hors de cet audit).

**P1 (court terme)**
4. Brancher un affilié sur les **8 pages commerciales** qui n'en ont pas (surtout Formations : plateformes de formation IT).
5. Mesurer : activer le suivi des clics `/go/` ou s'appuyer sur les tableaux de bord affiliés ; lancer **D-1 (GSC)**.
6. Sourcer les **pages transverses** prioritaires (sécurité, données, opérateur, VPN).

**P2 (moyen terme)**
7. Durcir les en-têtes (`_headers` : CSP, HSTS, X-Frame-Options, Permissions-Policy).
8. Rejouer le contrôle liens cassés + graphe de liens (orphelines).
9. Encadrer ExahTech par une mention de transparence là où c'est cité.

**P3 (long terme)**
10. Fonctionnalités à ROI (newsletter, comparateur interactif, bibliothèque de ressources) — voir `OUTILSPME_INVENTAIRE_COMMERCIAL.md` §6, seulement si le trafic le justifie.

## 8. Limites de cet audit
- Pas de données **GSC** → aucune mesure de positionnement/impressions (interdit par le brief sans données). **[AC]**
- **Core Web Vitals** non mesurés (pas d'outil lancé). **[AC]**
- Contrôle **liens cassés** et **orphelines** non rejoué ce jour. **[AC]**
- Les constats « production » portent sur des pages échantillons vérifiées ce jour (accueil FR + une page article) ; non exhaustif sur 149 pages. **[PV]**
