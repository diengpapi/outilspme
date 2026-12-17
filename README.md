# OutilsPME

Site d'affiliation SEO **statique**, en francais, dedie aux **outils IT, telephonie et logiciels pour les PME d'Afrique de l'Ouest francophone** (VoIP / PBX, helpdesk & ticketing, hebergement web, domaines, formations IT).

- **Stack :** [Astro](https://astro.build) (generation statique), contenu en Markdown, aucune base de donnees.
- **SEO :** sitemap, robots.txt, balises meta, Open Graph, donnees structurees (Article, FAQ, BreadcrumbList), design responsive, pages rapides.
- **Monetisation :** liens d'affiliation centralises via `/go/`, avec `rel="sponsored nofollow noopener"` et mention de divulgation.

---

## Demarrage rapide

Prerequis : **Node.js 18+** (teste avec Node 20/24) et npm.

```bash
npm install        # installe les dependances
npm run dev        # serveur local de developpement (http://localhost:4321)
npm run build      # genere le site statique dans dist/
npm run preview    # previsualise le build de production
```

Le site genere se trouve dans le dossier `dist/`.

---

## Structure du projet

```
outilspme/
├─ astro.config.mjs          # config Astro (URL du site, sitemap)
├─ netlify.toml              # config de deploiement (Netlify / reference Cloudflare)
├─ public/
│  ├─ robots.txt             # robots (bloque /go/, pointe le sitemap)
│  └─ favicon.svg
├─ src/
│  ├─ consts.ts              # nom du site, URL, categories, navigation, texte de divulgation
│  ├─ i18n/                   # ⭐ multilingue : config.ts (langues), utils.ts, ui.ts (libelles)
│  ├─ data/
│  │  └─ affiliates.ts       # ⭐ TOUS les liens affilies (fichier de redirection central)
│  ├─ content.config.ts      # schema des articles (frontmatter valide, champ `lang`)
│  ├─ content/articles/      # ⭐ les articles, en Markdown (1 fichier = 1 article)
│  ├─ layouts/BaseLayout.astro
│  ├─ components/            # Header, Footer, Disclosure, AffiliateLink, Faq, LanguageSelector...
│  └─ pages/
│     ├─ index.astro              # racine : redirige vers /fr/
│     ├─ [lang]/index.astro       # accueil par langue (/fr/)
│     ├─ [lang]/[category]/index.astro   # pages piliers (/fr/telephonie/, ...)
│     ├─ [lang]/[category]/[slug].astro  # page d'un article (/fr/<cat>/<slug>/)
│     ├─ [lang]/a-propos.astro, [lang]/mentions-legales.astro, ...
│     ├─ go/[slug].astro          # redirections affiliees (noindex, hors sitemap)
│     └─ 404.astro
└─ docs/
   ├─ programmes.md          # journal de verification des programmes d'affiliation
   ├─ plan-editorial.md      # architecture + 20 articles prioritaires
   └─ recherche-mots-cles.md # tableau de mots-cles
```

---

## Comment AJOUTER UN ARTICLE

1. Creez un fichier Markdown dans `src/content/articles/`, nomme d'apres l'URL voulue, par ex. `logiciel-ticketing-gratuit.md`. Le nom du fichier (sans `.md`) devient le **slug** de l'URL : `/<categorie>/<slug>/`.
2. Renseignez le **frontmatter** (en-tete entre `---`). Exemple :

```markdown
---
title: "Logiciel de ticketing gratuit : 5 options pour demarrer"
description: "Description courte (120-160 caracteres) pour Google et les reseaux sociaux."
lang: fr                    # fr (defaut). 'en' seulement pour un article anglais (phase 2)
category: helpdesk          # telephonie | helpdesk | hebergement | formations
type: comparatif            # comparatif | guide
keyword: "logiciel de ticketing gratuit pour petite entreprise"
intent: "commerciale"
pubDate: 2026-12-05
# updatedDate: 2027-01-10   # facultatif
hasAffiliate: true          # semantique : participe a un parcours d'affiliation (ne pilote PLUS la divulgation)
# La divulgation s'affiche automatiquement si le corps contient un lien /go/.
# showAffiliateDisclosure: true   # facultatif : force la divulgation sur une page funnel-only (sans /go/ propre)
faq:
  - q: "Question frequente ?"
    a: "Reponse claire et factuelle."
sources:
  - label: "Nom de la source officielle"
    url: "https://exemple.com/"
related:
  - "meilleur-logiciel-helpdesk-pme"   # slugs d'articles existants
---

Le corps de l'article en **Markdown**.
```

3. Pour inserer un **lien affilie** dans le corps, ecrivez un lien HTML vers `/go/<slug>/` (le `<slug>` doit exister dans `src/data/affiliates.ts`) :

```html
<a href="/go/hostinger/" rel="sponsored nofollow noopener" target="_blank">Hostinger</a>
```

Pour un **lien interne** vers un autre article ou une categorie, ecrivez le chemin **avec le prefixe de langue** : `/fr/helpdesk/mon-slug/` (pas `/helpdesk/mon-slug/`).

4. Verifiez avec `npm run build`. L'article apparait automatiquement sur sa page categorie et sur l'accueil.

> **Regles de redaction** (voir `docs/plan-editorial.md`) : textes 100 % originaux ; aucune note/temoignage/test invente ; chaque chiffre renvoie a sa source ; pas de tarif fige sans lien officiel.

---

## Comment AJOUTER OU ACTIVER UN PROGRAMME D'AFFILIATION

Tout passe par **un seul fichier** : `src/data/affiliates.ts`. Aucun article n'est a modifier.

### Ajouter un nouveau lien

```ts
export const AFFILIATES: Record<string, AffiliateLinkData> = {
  // ...
  "mon-produit": {
    name: "Mon Produit",
    url: "https://www.monproduit.com/",   // page officielle publique pour l'instant
    status: "a-confirmer",
  },
};
```

On peut alors l'utiliser partout via `/go/mon-produit/`.

### Activer le lien affilie (une fois le programme confirme)

1. **Verifiez l'eligibilite** (voir ci-dessous et `docs/programmes.md`), puis creez le compte affilie **vous-meme** et recuperez votre lien de tracking.
2. Remplacez l'URL et passez le statut a `actif` :

```ts
  "hostinger": {
    name: "Hostinger",
    url: "https://www.hostinger.com/fr/?REFERRALCODE=VOTRECODE", // votre lien
    status: "actif",
  },
```

3. `npm run build`. Toutes les pages qui utilisent `/go/hostinger/` pointent desormais vers votre lien — sans toucher au moindre article.

### ⚠️ Avant d'integrer un programme (contrainte du projet)

Un programme n'est integre comme lien **suivi** que si sa page officielle confirme les **trois** points :
1. il accepte les editeurs **residant au Senegal** ;
2. il paie par **PayPal** (ou virement lisible depuis un compte PayPal) ;
3. il indique un **seuil minimum**.

Si l'un des trois n'est pas clair : laissez `status: "a-confirmer"` et consignez-le dans `docs/programmes.md` (avec date et URL source). **Point bloquant a verifier en priorite : la reception/retrait PayPal depuis le Senegal** — voir `docs/programmes.md`.

Interdits (contrainte 2) : **aucun** programme de paris sportifs, casino, trading ou crypto.

---

## Multilingue (FR / EN)

Le site est **construit bilingue des le depart**, mais **seul le francais est genere en phase 1**.

Comment ca marche :
- Toutes les pages de contenu vivent sous un prefixe de langue : `/fr/...` (et `/en/...` plus tard).
- La racine `/` redirige vers `/fr/`.
- Chaque page expose des balises `hreflang` et un **selecteur de langue** (l'anglais y apparait « bientot », desactive, tant qu'il n'est pas lance).
- Les langues reellement generees sont listees dans `src/i18n/config.ts` (`ENABLED_LOCALES`).

### Ajouter la version anglaise (phase 2, quand vous le demanderez)

1. Dans `src/i18n/config.ts`, ajoutez `'en'` a `ENABLED_LOCALES` :
   ```ts
   export const ENABLED_LOCALES: Locale[] = ['fr', 'en'];
   ```
2. Completez le dictionnaire d'interface `src/i18n/ui.ts` : remplissez l'objet `en` avec la traduction des libelles (menus, pied de page, etc.).
3. Creez les articles anglais : un fichier Markdown par article avec `lang: en` dans le frontmatter (par ex. `src/content/articles/mon-article-en.md`). Les liens internes de ces articles pointent vers `/en/...`.
4. Traduisez les textes des pages (accueil, categories, pages legales) : ils sont encore ecrits en francais « en dur » dans les fichiers `.astro` et devront etre externalises ou dupliques par langue.
5. `npm run build` : les pages `/en/...`, les `hreflang` et le selecteur de langue s'activent automatiquement.

> Tant que l'anglais n'est pas demande, **ne traduisez rien** : le site reste 100 % francais.

## Comment DEPLOYER (gratuit)

Le site est statique : il se deploie en continu depuis un depot Git.

### Pre-requis
- Mettre le code sur un depot **GitHub / GitLab**.
- URL de production actuelle : `https://outilspme.pages.dev`. Pour passer au vrai domaine, la changer dans **trois endroits** (identiques) : `astro.config.mjs` (`SITE_URL`), `src/consts.ts` (`SITE.url`) et `public/robots.txt` (ligne `Sitemap:`).

### Option A — Cloudflare Pages
1. Allez sur le tableau de bord Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Selectionnez le depot.
3. Parametres de build :
   - **Framework preset :** `Astro`
   - **Build command :** `npm run build`
   - **Build output directory :** `dist`
4. Deployez. Ajoutez ensuite votre **domaine personnalise** dans l'onglet *Custom domains*.

### Option B — Netlify
1. Sur Netlify → **Add new site** → **Import an existing project** → connectez le depot.
2. Les parametres sont deja dans `netlify.toml` (build `npm run build`, publication `dist`). Netlify les detecte automatiquement.
3. Deployez, puis ajoutez votre **domaine personnalise** dans *Domain settings*.

### Apres le premier deploiement
- Verifiez que `https://votre-domaine/robots.txt` et `https://votre-domaine/sitemap-index.xml` sont accessibles.
- Soumettez le sitemap dans la **Google Search Console**.
- Completez les **mentions legales** (editeur, hebergeur) — champs `[...]` a remplir.

---

## Statistiques d'audience (Cloudflare Web Analytics)

Mesure gratuite, sans cookie (donc sans bandeau de consentement a afficher).

**Methode recommandee (sans code) :** dans le tableau de bord Cloudflare, ouvrir
**Analytics & Logs > Web Analytics > Add a site**, choisir le site/projet `outilspme`
et suivre l'activation. Cloudflare mesure alors les visites automatiquement.

**Methode par jeton (si Cloudflare fournit un token) :** copier le jeton donne par
Cloudflare (Web Analytics > Add a site > installation manuelle) et le coller dans
`src/consts.ts` :

```ts
export const CLOUDFLARE_ANALYTICS_TOKEN = 'colle_ton_jeton_ici';
```

Puis `git push`. Le script de mesure ne se charge que si ce jeton est renseigne.
Ne pas activer les deux methodes en meme temps (double comptage).

## Controles qualite (resume)
- `npm run build` : build sans erreur.
- Tous les liens affilies passent par `/go/` et portent `rel="sponsored nofollow noopener"`.
- La mention de divulgation s'affiche sur chaque page contenant un lien affilie (+ dans le pied de page).
- `/go/` est en `noindex` et exclu du sitemap.
- Racine `/` qui redirige vers `/fr/` ; `hreflang` + selecteur de langue en place.
- Design responsive teste sur mobile.

---

## Documentation projet
- `docs/programmes.md` — verification des programmes d'affiliation (statuts, sources, dates).
- `docs/plan-editorial.md` — architecture + 20 articles prioritaires.
- `docs/recherche-mots-cles.md` — tableau de mots-cles et clusters.
