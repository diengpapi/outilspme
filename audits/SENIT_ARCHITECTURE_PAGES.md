# SENIT Services — Architecture des pages & formulaire de devis (étude)

> **Étude et proposition uniquement.** Aucune page créée dans `src/`, aucune dépendance installée, aucun formulaire fonctionnel, aucun commit.
> Date : 2026-12-16. Les chemins proposés respectent les conventions **réelles** du projet, vérifiées ce jour.

## 1. Conventions de routage existantes (vérifiées — [V])
- Les pages autonomes bilingues sont des fichiers `src/pages/[lang]/<nom>.astro` → génèrent `/fr/<nom>/` et `/en/<nom>/`.
  Exemples réels : `a-propos.astro`, `auteur.astro`, `mentions-legales.astro`, `politique-de-confidentialite.astro`, `divulgation-affiliation.astro`.
- Patron commun : `getStaticPaths()` sur `ENABLED_LOCALES`, puis `BaseLayout` + `Breadcrumb` + helpers i18n `t()` / `localizePath()`. Contenu rédigé **par langue** dans le fichier.
- Les **articles** vivent dans la collection de contenu via `src/pages/[lang]/[category]/[slug].astro`. Les **catégories** (`NAV_KEYS`/`CATEGORIES`) sont réservées aux articles.
- La nav est construite depuis `NAV_KEYS` + un lien « À propos » (`Header.astro`).
- Les URL se terminent par `/`. hreflang géré par `BaseLayout` via la prop `alternateLocales`.

**Décision de principe** : les pages Services sont des **pages commerciales distinctes**, PAS une nouvelle catégorie d'articles. Cela préserve la séparation éditorial/commercial (crédibilité) et respecte l'usage actuel des catégories.

## 2. Arborescence proposée
```
/fr/services/                      (hub : les 4 prestations)        <- src/pages/[lang]/services/index.astro
/en/services/
/fr/services/audit-informatique-reseau/   (détail)                  <- src/pages/[lang]/services/[slug].astro
/fr/services/glpi/
/fr/services/telephonie-ip-voip/
/fr/services/formation-informatique/
/en/services/it-network-audit/
/en/services/glpi/
/en/services/ip-telephony-voip/
/en/services/it-training/
/fr/devis/   (ou ancre #devis sur le hub)                           <- src/pages/[lang]/devis.astro (optionnel)
/en/quote/
```

**Deux approches possibles pour les pages de détail** (à trancher par l'éditeur) :
- **(A) Recommandée — données centralisées** : un fichier `src/data/services.ts` (sur le modèle existant de `src/data/affiliates.ts`) décrivant les 4 prestations par langue (slug, titre, cible, contenu, livrables, limites, modalités, fourchette). La page `services/[slug].astro` lit ce fichier via `getStaticPaths()`. **Avantage** : contenu structuré, cohérent, facile à maintenir/traduire. 1 gabarit + 1 fichier de données.
- **(B) Pages autonomes individuelles** : un fichier `.astro` par prestation (comme `a-propos.astro`). Plus simple à démarrer, mais duplication si on ajoute des prestations.

> Slugs par langue (le projet utilise déjà des slugs distincts FR/EN pour les paires). Correspondance à déclarer comme pour `article-pairs.ts` afin que le sélecteur de langue et hreflang pointent correctement.

## 3. Contenu de chaque page

### Hub `/fr/services/` — `/en/services/`
- H1 + proposition de valeur (voir `SENIT_OFFRES_COMMERCIALES.md` §1).
- 4 cartes (une par prestation) : titre, bénéfice en 1 ligne, « à distance / sur site », lien « En savoir plus ».
- Bloc **CTA devis** clair.
- Mention de transparence : *« OutilsPME est édité par SENIT Services, qui propose aussi ces prestations. Nos comparatifs restent indépendants (voir [divulgation d'affiliation]). »*

### Page de détail (par prestation)
Structure proposée (reprend les champs du doc Offres) :
1. H1 + problème résolu (accroche).
2. « Pour qui ? » (client cible).
3. « Ce que comprend la prestation » (contenu).
4. « Livrables ».
5. « À distance ou sur site ».
6. « Limites de l'intervention » (honnêteté → crédibilité).
7. « Tarif indicatif » (fourchette + « sur devis » ; FCFA + €).
8. « Prestations complémentaires ».
9. **CTA devis** (bouton) + lien de retour au hub.
- SEO : `title`/`description` à intention commerciale ; possibilité d'un JSON-LD `Service`/`Offer` (optionnel, non requis au démarrage).

## 4. Intégration à la navigation
- **Header** : ajouter une entrée « Services » / « Services » (distincte des catégories d'articles). Nécessite un ajout dans `Header.astro` + une clé i18n dans `ui.ts` (ex. `nav.services`).
- **Footer** : lien vers `/services/` + lien devis.
- **Fil d'Ariane** : `Accueil › Services › <prestation>`.
> Ces modifications touchent `src/` → **hors de cette étude**, à faire dans un lot dédié validé.

## 5. Formulaire de demande de devis

### Champs (strictement nécessaires)
| Champ | Type | Obligatoire |
|---|---|---|
| Nom et prénom | texte | ✅ |
| Entreprise | texte | ✅ |
| E-mail | e-mail | ✅ |
| Pays | liste / texte | ✅ |
| Type de prestation | liste (Audit / GLPI / VoIP–centre de contact / Formation / Autre) | ✅ |
| Description du besoin | zone de texte | ✅ |
| Consentement au traitement des données | case à cocher + lien vers la politique de confidentialité | ✅ |

- **Pas de champ superflu** (pas de téléphone obligatoire, pas de budget imposé) pour maximiser la conversion ; le téléphone/WhatsApp peut être **optionnel**.
- **Confidentialité** : la case de consentement renvoie à `/politique-de-confidentialite/` (page déjà existante → à compléter pour mentionner le traitement du formulaire et le sous-traitant choisi). Ne jamais mettre de donnée perso en paramètre d'URL.

### Solutions techniques compatibles (site Astro statique sur Cloudflare Pages)
Un site **statique** ne peut pas traiter un POST côté serveur sans service externe ou fonction. Options, de la plus simple à la plus lourde :

| Solution | Coût | Dépendance | Remarques |
|---|---|---|---|
| **`mailto:` pré-rempli** | 0 € | aucune | Zéro backend ; ouvre le client mail du visiteur. UX moyenne, pas de stockage. **Repli sans frais pour démarrer.** |
| **Web3Forms** | Gratuit | aucune (clé d'accès) | POST vers leur API → e-mail à SENIT. Pas de compte serveur à gérer. **Recommandé pour démarrer.** |
| **Formspree** (offre gratuite ~50 envois/mois) | Gratuit puis payant | aucune | Simple, fiable ; quota mensuel. |
| **Formsubmit.co** | Gratuit | aucune | POST vers un e-mail, sans inscription. |
| **Cloudflare Pages Functions + API e-mail** (ex. Resend) | Gratuit au faible volume | fonction serveur | Plus de contrôle, plus de mise en place ; adapté plus tard. |

> ⚠️ **Netlify Forms est exclu** : le site est déployé sur **Cloudflare Pages**, pas Netlify (le `netlify.toml` ne sert que de référence de build).
> ⚠️ **Ne pas souscrire d'offre payante** sans justification : les offres gratuites suffisent au volume de départ. Toute solution tierce reçoit des données personnelles → à déclarer dans la politique de confidentialité + consentement explicite.

### Recommandation formulaire
Démarrer avec **Web3Forms (gratuit)** pour un vrai formulaire sans backend, avec **`mailto:` en repli**. Passer à une Cloudflare Pages Function seulement si le volume ou le besoin anti-spam le justifie. Anti-spam : champ « honeypot » caché (gratuit) plutôt que CAPTCHA.

## 6. Points nécessitant une décision de l'éditeur
- **Approche A (données centralisées) ou B (pages individuelles)** pour les pages de détail.
- **Solution de formulaire** : Web3Forms / Formspree / mailto.
- **Slugs EN** définitifs des prestations.
- **Coordonnées** à afficher (e-mail pro, WhatsApp optionnel).
- Faut-il une **page `/devis/` dédiée** ou une **ancre `#devis`** sur le hub ?
- Mise à jour de la **politique de confidentialité** (sous-traitant du formulaire).
