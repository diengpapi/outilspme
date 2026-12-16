# OUTILSPME — Plan d'action 90 jours

> Lecture seule (ce rapport ne modifie rien). Date : 2026-12-16.
> Chaque tâche = **responsable** (Papi = toi / Claude = moi), **dépendances**, **critère de validation**.
> Objectif : amorcer les revenus (affiliation + SENIT) et consolider le socle, visée 300-500 €/mois à terme (non garanti).

## Principe directeur
Le contenu est prêt ; **le goulot est la monétisation et le trafic**. On branche d'abord les **deux sources de revenu** (affiliation = dépend du trafic ; SENIT = dépend de quelques leads qualifiés, plus rapide), puis on alimente le trafic (indexation/SEO) et on consolide.

---

## Jours 0-30 — Débloquer les revenus

### A. Encaissement (prérequis absolu)
- **A1 [Papi]** Confirmer PayPal Sénégal : recevoir **et** retirer. Sinon ouvrir Payoneer/Wise.
  - *Dépend de* : rien. *Validation* : une méthode de retrait fonctionnelle documentée.

### B. Affiliation — Vague 1
- **B1 [Papi]** Créer les comptes **Namecheap (Impact)**, **Systeme.io**, **Hostinger** (cf. `docs/activation-affiliation.md`).
  - *Dépend de* : A1. *Validation* : au moins 1 compte approuvé + lien de tracking obtenu.
- **B2 [Claude]** Câbler chaque lien reçu dans `src/data/affiliates.ts` (1 ligne, `status: 'actif'`), build, vérifier la redirection `/go/<slug>/`, diff + bilan, commit (sans push) sur ton accord.
  - *Dépend de* : B1. *Validation* : `/go/<slug>/` redirige vers le lien de tracking en production après ton push.

### C. Axe SENIT — socle commercial minimal
- **C1 [Papi+Claude]** Définir le contenu des 4 prestations (audit réseau, VoIP/centres de contact, GLPI, formation) + la mention de transparence.
  - *Validation* : brief de page « Services » validé par toi.
- **C2 [Claude, après validation]** Créer **1 page « Services »** bilingue (FR/EN) — *hors de l'audit, nécessitera un lot dédié et ta validation (création de contenu de prod)*.
  - *Dépend de* : C1. *Validation* : page en prod, distincte visuellement du contenu éditorial.
- **C3 [Papi+Claude]** Choisir la solution de **formulaire de devis** (site statique → Cloudflare Pages Forms / Formspree / e-mail). 
  - *Validation* : solution choisie, compatible Cloudflare Pages, sans fuite de données perso.
- **C4 [Claude, après C3]** Intégrer le **formulaire de devis** + **CTA contextuels** sur 4-5 pages adjacentes (téléphonie, helpdesk/GLPI, supervision, formations, pays).
  - *Dépend de* : C2, C3. *Validation* : un envoi test arrive bien à SENIT ; CTA visibles et honnêtes.

---

## Jours 30-60 — Trafic & couverture de monétisation

### D. Indexation / SEO (D-1)
- **D1 [Papi]** Fournir les données **Google Search Console** (export CSV ou accès navigateur).
  - *Validation* : données disponibles pour analyse.
- **D2 [Claude]** Analyse D-1 : pages indexées/non indexées, impressions/clics, requêtes, problèmes d'indexation/sitemap ; recommandations priorisées.
  - *Dépend de* : D1. *Validation* : rapport D-1 + liste d'actions.

### E. Combler le manque à gagner affiliation
- **E1 [Papi]** Vérifier/ouvrir des programmes pour le **silo Formations** (Coursera/Udemy/DataCamp…) — éligibilité + PayPal/Wise.
  - *Validation* : au moins 1 programme formation approuvé.
- **E2 [Claude]** Brancher l'affilié formation sur les **4 pages formations** (+ supervision réseau si programme fiable) — lot dédié, build, diff, commit sur accord.
  - *Dépend de* : E1. *Validation* : `/go/` présents et redirigeant sur ces pages.

### F. Mesure
- **F1 [Papi]** Vérifier dans Cloudflare que Web Analytics reçoit des données.
  - *Validation* : audience visible dans le tableau de bord.
- **F2 [Claude, optionnel]** Mettre en place un **suivi des clics `/go/`** (ou s'appuyer sur les tableaux affiliés) — à décider.
  - *Validation* : clics affiliés mesurables.

---

## Jours 60-90 — Consolidation & contenu

### G. Sourcing & qualité éditoriale
- **G1 [Claude]** Sourcer les **pages transverses** prioritaires (sécurité, protection des données, choix d'opérateur, VPN) — lot dédié type D-2, avec tes garde-fous.
  - *Validation* : `sources:` renseignées + vérifiées ; diff + bilan.
- **G2 [Claude]** Rejouer le **contrôle liens cassés** (149 pages) + **graphe de liens** (pages orphelines) ; corriger si besoin (lot dédié).
  - *Validation* : 0 lien interne cassé ; liste d'orphelines traitée.

### H. Durcissement technique
- **H1 [Claude]** Ajouter `public/_headers` (CSP adaptée, HSTS, X-Frame-Options, Permissions-Policy) ; tester en prod.
  - *Validation* : en-têtes présents en prod, site non cassé (CSP compatible beacon Cloudflare + fonts).

### I. Transparence ExahTech
- **I1 [Papi+Claude]** Ajouter la **mention de transparence** là où Aheeva/BullTech/ExahTech sont cités, formulation validée par toi, **sources publiques uniquement**.
  - *Validation* : mention visible sur les pages concernées.

### J. Fonctionnalités à ROI (si trafic)
- **J1** Lead magnet / bibliothèque de ressources (cahiers des charges) pour capter des **devis SENIT**. *Conditionné au trafic.*
- **J2** Newsletter (fidélisation). *Conditionné au trafic.*

---

## Dépendances (vue d'ensemble)
```
A1 (encaissement) ─► B1 (comptes) ─► B2 (câblage affiliation)
C1 (brief services) ─► C2 (page Services) ─┐
C3 (choix formulaire) ─────────────────────┴─► C4 (formulaire + CTA)
D1 (données GSC) ─► D2 (analyse D-1) ─► (priorise E, G)
E1 ─► E2 (affiliation formations)
```

## Critères de réussite à 90 jours (réalistes, non garantis)
- ✅ Encaissement opérationnel + **≥ 2 programmes affiliés actifs** avec tracking en prod.
- ✅ **Page Services + formulaire de devis** en ligne, au moins 1 demande test reçue.
- ✅ Analyse **D-1 GSC** faite et actions SEO engagées.
- ✅ **0 lien interne cassé** ; pages transverses prioritaires sourcées.
- ✅ En-têtes de sécurité renforcés ; mention de transparence ExahTech en place.
- ℹ️ Le **CA** dépendra du trafic et des conversions : à ce stade, l'axe **SENIT** est le plus susceptible de générer les premiers euros (quelques devis qualifiés), l'affiliation montant avec l'indexation.

## Note de périmètre
Toutes les tâches « [Claude] » qui **créent du contenu/config de production** (page Services, formulaire, `_headers`, sourcing, branchements affiliés) sont **hors de cet audit en lecture seule** : chacune fera l'objet d'un **lot dédié validé** avec diff + bilan avant commit, selon ton cycle habituel (jamais de push/déploiement de ma part).
