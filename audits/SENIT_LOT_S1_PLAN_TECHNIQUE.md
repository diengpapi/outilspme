# SENIT Services — Lot S-1 : plan technique détaillé & diff prévisionnel

> **Lecture seule — plan pour validation.** Aucun fichier source modifié, aucune dépendance, aucun commit/push. Date : 2026-12-16.
> Les extraits de code ci-dessous sont **illustratifs** (prévisionnel), pas la version finale : ils fixent la structure et respectent les conventions **réelles** du projet (vérifiées ce jour).

## 0. Périmètre du Lot S-1 (rappel des orientations validées)
- Approche **A** : données centralisées dans `src/data/services.ts`.
- 4 prestations prévues dans le **hub** `/services/` ; **2 pages détaillées** seulement (Audit IT & réseau, GLPI).
- Formulaire de devis via **ancre `#devis`** sur le hub.
- **Web3Forms étudié mais NON intégré** tant que confidentialité/sécurité/traitement ne sont pas validés → S-1 utilise un **repli `mailto:`** (aucune donnée envoyée à un tiers).
- Séparation éditorial OutilsPME / commercial SENIT préservée. Bilingue + hreflang + SEO préservés.
- **Pas de nouvelle dépendance** : tout est statique (Astro + HTML).

## 1. Liste exacte des fichiers

### À CRÉER (6)
| Fichier | Rôle |
|---|---|
| `src/data/services.ts` | Données centralisées des 4 prestations (par langue) + types + helpers. Modèle : `src/data/affiliates.ts`. |
| `src/pages/[lang]/services/index.astro` | **Hub** `/fr/services/` + `/en/services/` : 4 cartes, CTA, section `#devis`. |
| `src/pages/[lang]/services/[slug].astro` | Pages **détail** (uniquement prestations `published`) → `/fr/services/audit-informatique-reseau/`, `/fr/services/glpi/`, `/en/services/it-network-audit/`, `/en/services/glpi/`. |
| `src/components/QuoteCTA.astro` | Bloc CTA réutilisable (hub, pages détail ; articles en S-2). |
| `src/components/QuoteForm.astro` | Formulaire de devis (champs + consentement + honeypot), repli `mailto:` en S-1. |
| `public/_headers` *(optionnel, recommandé)* | En-têtes de sécurité (hors périmètre strict S-1 ; à décider). |

### À MODIFIER (5-6)
| Fichier | Modification |
|---|---|
| `src/i18n/ui.ts` | Ajouter les clés `nav.services`, `footer.services` et le bloc `services.*` / `quote.*` (FR + EN). |
| `src/components/Header.astro` | Ajouter un `<li>` « Services » dans la nav (après les catégories, avant/après « À propos »). |
| `src/components/Footer.astro` | Ajouter un lien « Services » dans la colonne « Le site ». |
| `src/pages/[lang]/politique-de-confidentialite.astro` | Ajouter une section « Formulaire de devis » (données collectées, finalité, sous-traitant, conservation, droits). |
| `src/styles/global.css` | Ajouter le style du bloc CTA et du formulaire (réutilise `.btn`, `.card`, `.card-grid` existants). |
| `astro.config.mjs` *(optionnel)* | Étendre `serialize()` du sitemap pour annoter hreflang des paires services FR/EN. |

> **Aucun fichier d'article n'est touché** en S-1 (l'insertion des CTA dans les articles est le **Lot S-2**).

## 2. Structure de données — `src/data/services.ts`
```ts
import type { Locale } from '../i18n/config';

export interface ServiceContent {
  title: string;            // H1 / titre de carte
  tagline: string;          // bénéfice en 1 ligne (carte du hub)
  metaTitle: string;        // <title>
  metaDescription: string;  // meta description
  audience: string;         // « pour qui ? »
  problem: string;          // problème résolu
  included: string[];       // ce que comprend la prestation
  deliverables: string[];   // livrables
  limits: string[];         // limites (honnêteté)
  delivery: string;         // à distance / sur site
  priceFrom: string;        // fourchette indicative (€ + FCFA), libellée « à valider »
  complements: string[];    // prestations complémentaires
}

export interface ServiceOffer {
  key: string;                       // identifiant interne stable (ex. 'audit')
  slug: Record<Locale, string>;      // slug par langue
  order: number;                     // ordre d'affichage sur le hub
  published: boolean;                // true = page détail générée en S-1
  content: Record<Locale, ServiceContent>;
}

export const SERVICES: ServiceOffer[] = [
  {
    key: 'audit', order: 1, published: true,
    slug: { fr: 'audit-informatique-reseau', en: 'it-network-audit' },
    content: { fr: { /* … */ }, en: { /* … */ } },
  },
  {
    key: 'glpi', order: 2, published: true,
    slug: { fr: 'glpi', en: 'glpi' },
    content: { fr: { /* … */ }, en: { /* … */ } },
  },
  {
    key: 'voip', order: 3, published: false,         // prévue au hub, page détail en S-3
    slug: { fr: 'telephonie-ip-voip', en: 'ip-telephony-voip' },
    content: { fr: { /* … */ }, en: { /* … */ } },
  },
  {
    key: 'formation', order: 4, published: false,
    slug: { fr: 'formation-informatique', en: 'it-training' },
    content: { fr: { /* … */ }, en: { /* … */ } },
  },
];

export function publishedServices(): ServiceOffer[] {
  return SERVICES.filter((s) => s.published).sort((a, b) => a.order - b.order);
}
export function getServiceBySlug(lang: Locale, slug: string): ServiceOffer | undefined {
  return SERVICES.find((s) => s.slug[lang] === slug);
}
/** Slug de la même prestation dans l'autre langue (pour hreflang/sélecteur). */
export function serviceCounterpartUrl(key: string): Record<Locale, string> | null {
  const s = SERVICES.find((x) => x.key === key);
  return s ? s.slug : null;
}
```
> Le contenu textuel des 4 prestations reprend `SENIT_OFFRES_COMMERCIALES.md` (cible, problème, contenu, livrables, limites, modalités, tarif indicatif, compléments).

## 3. Pages FR/EN

### 3.1 Hub — `src/pages/[lang]/services/index.astro`
```astro
---
import BaseLayout from '../../../layouts/BaseLayout.astro';
import Breadcrumb from '../../../components/Breadcrumb.astro';
import QuoteCTA from '../../../components/QuoteCTA.astro';
import QuoteForm from '../../../components/QuoteForm.astro';
import { SERVICES } from '../../../data/services';
import { SITE } from '../../../consts';
import { ENABLED_LOCALES, type Locale } from '../../../i18n/config';
import { localizePath } from '../../../i18n/utils';
import { t } from '../../../i18n/ui';

export function getStaticPaths() {
  return ENABLED_LOCALES.map((lang) => ({ params: { lang }, props: { lang } }));
}
const { lang } = Astro.props as { lang: Locale };
const ordered = [...SERVICES].sort((a, b) => a.order - b.order);
// BreadcrumbList JSON-LD (comme les pages catégories).
const schemas = [ /* BreadcrumbList Accueil > Services */ ];
---
<BaseLayout
  title={t(lang, 'services.metaTitle')}
  description={t(lang, 'services.metaDescription')}
  lang={lang}
  schemas={schemas}
  alternateLocales={ENABLED_LOCALES}  {/* même slug 'services' entre langues */}
>
  <Breadcrumb lang={lang} items={[{ label: t(lang,'breadcrumb.home'), href: '/' }, { label: t(lang,'nav.services') }]} />
  <div class="container">
    <section class="page-hero"><h1>{t(lang,'services.h1')}</h1><p class="lead">{t(lang,'services.valueProp')}</p></section>

    <p class="note">{t(lang, 'services.separationNote')}</p> {/* séparation éditorial / commercial */}

    <div class="card-grid">
      {ordered.map((s) => (
        <article class="card">
          <h3>{s.content[lang].title}</h3>
          <p>{s.content[lang].tagline}</p>
          {s.published
            ? <a class="btn btn-ghost" href={localizePath(`/services/${s.slug[lang]}/`, lang)}>{t(lang,'services.learnMore')}</a>
            : <span class="meta">{t(lang,'services.soon')}</span>}
        </article>
      ))}
    </div>

    <QuoteCTA lang={lang} />
    <section id="devis"><h2>{t(lang,'quote.heading')}</h2><QuoteForm lang={lang} /></section>
  </div>
</BaseLayout>
```

### 3.2 Détail — `src/pages/[lang]/services/[slug].astro`
```astro
---
import BaseLayout from '../../../layouts/BaseLayout.astro';
import Breadcrumb from '../../../components/Breadcrumb.astro';
import QuoteCTA from '../../../components/QuoteCTA.astro';
import { SERVICES, getServiceBySlug } from '../../../data/services';
import { SITE } from '../../../consts';
import { ENABLED_LOCALES, type Locale } from '../../../i18n/config';
import { localizePath } from '../../../i18n/utils';
import { t } from '../../../i18n/ui';

export function getStaticPaths() {
  const paths = [];
  for (const lang of ENABLED_LOCALES) {
    for (const s of SERVICES.filter((x) => x.published)) {
      paths.push({ params: { lang, slug: s.slug[lang] }, props: { lang, key: s.key } });
    }
  }
  return paths;
}
const { lang, key } = Astro.props as { lang: Locale; key: string };
const svc = SERVICES.find((s) => s.key === key)!;
const c = svc.content[lang];
// hreflang/ sélecteur : slugs DIFFERENTS entre langues -> alternateUrls explicites.
const alternateUrls = Object.fromEntries(
  ENABLED_LOCALES.map((l) => [l, new URL(localizePath(`/services/${svc.slug[l]}/`, l), SITE.url).href])
);
const schemas = [ /* BreadcrumbList + (optionnel) Service/Offer */ ];
---
<BaseLayout title={c.metaTitle} description={c.metaDescription} lang={lang} schemas={schemas} alternateUrls={alternateUrls}>
  <Breadcrumb lang={lang} items={[
    { label: t(lang,'breadcrumb.home'), href: '/' },
    { label: t(lang,'nav.services'), href: '/services/' },
    { label: c.title },
  ]} />
  <div class="container prose">
    <h1>{c.title}</h1>
    <p class="lead">{c.problem}</p>
    <h2>{t(lang,'services.audience')}</h2><p>{c.audience}</p>
    <h2>{t(lang,'services.included')}</h2><ul>{c.included.map((x)=><li>{x}</li>)}</ul>
    <h2>{t(lang,'services.deliverables')}</h2><ul>{c.deliverables.map((x)=><li>{x}</li>)}</ul>
    <h2>{t(lang,'services.delivery')}</h2><p>{c.delivery}</p>
    <h2>{t(lang,'services.limits')}</h2><ul>{c.limits.map((x)=><li>{x}</li>)}</ul>
    <h2>{t(lang,'services.price')}</h2><p>{c.priceFrom}</p>
    <h2>{t(lang,'services.complements')}</h2><ul>{c.complements.map((x)=><li>{x}</li>)}</ul>
    <QuoteCTA lang={lang} service={svc.key} />
  </div>
</BaseLayout>
```

> **Routage sans conflit** : `services` n'est **pas** une clé de `CATEGORIES`, donc la route `[lang]/[category]/…` ne génère jamais de chemin `services` ; de plus un segment statique (`services/`) est prioritaire sur `[category]` dans Astro. Aucune collision.

## 4. Composant CTA — `src/components/QuoteCTA.astro`
```astro
---
import { type Locale } from '../i18n/config';
import { localizePath } from '../i18n/utils';
import { t } from '../i18n/ui';
interface Props { lang: Locale; service?: string; } // service = clé pour un message ciblé (optionnel)
const { lang, service } = Astro.props;
const href = localizePath('/services/#devis', lang);
const label = service ? t(lang, `quote.cta.${service}`) : t(lang, 'quote.cta.default');
---
<aside class="quote-cta">
  <p>{label}</p>
  <a class="btn btn-accent" href={href}>{t(lang, 'quote.cta.button')}</a>
</aside>
```
- **Un seul CTA par page**, en fin de contenu, visuellement distinct (classe `.quote-cta`), libellé « service SENIT ». Réutilisable dans les articles en S-2.

## 5. Formulaire & traitement des données — `src/components/QuoteForm.astro`
**Champs** : Nom et prénom*, Entreprise*, E-mail*, Pays* (liste), Type de prestation* (liste : Audit / GLPI / VoIP–centre de contact / Formation / Autre), Description du besoin*, **Consentement*** (case + lien politique de confidentialité). Téléphone/WhatsApp **optionnel**. **Honeypot** caché anti-spam.

**Traitement en S-1 (sans tiers)** : repli **`mailto:`** — le bouton compose un e-mail vers `senitservicesn@gmail.com` avec un sujet et un corps pré-remplis. **Aucune donnée n'est transmise à un service externe** : elle part uniquement via le client mail du visiteur. La case de consentement + le lien politique de confidentialité sont présents.

```astro
---
import { SITE } from '../consts';
import { type Locale } from '../i18n/config';
import { localizePath } from '../i18n/utils';
import { t } from '../i18n/ui';
interface Props { lang: Locale; }
const { lang } = Astro.props;
const privacy = localizePath('/politique-de-confidentialite/', lang);
// S-1 : endpoint Web3Forms volontairement VIDE -> repli mailto. (À renseigner après validation.)
const ENDPOINT = ''; // ex. 'https://api.web3forms.com/submit' en S-1bis, après validation
---
<form class="quote-form" method="post" action={ENDPOINT || `mailto:${SITE.email}`} enctype="text/plain">
  {/* honeypot */}
  <input type="text" name="_hp" tabindex="-1" autocomplete="off" style="display:none" />
  <label>{t(lang,'quote.name')} <input name="name" required /></label>
  <label>{t(lang,'quote.company')} <input name="company" required /></label>
  <label>{t(lang,'quote.email')} <input type="email" name="email" required /></label>
  <label>{t(lang,'quote.country')} <input name="country" required /></label>
  <label>{t(lang,'quote.type')}
    <select name="service" required>
      <option value="audit">{t(lang,'services.audit.title')}</option>
      <option value="glpi">GLPI</option>
      <option value="voip">{t(lang,'services.voip.title')}</option>
      <option value="formation">{t(lang,'services.formation.title')}</option>
      <option value="autre">{t(lang,'quote.other')}</option>
    </select>
  </label>
  <label>{t(lang,'quote.need')} <textarea name="message" required></textarea></label>
  <label class="consent"><input type="checkbox" required />
    {t(lang,'quote.consent')} <a href={privacy}>{t(lang,'footer.privacy')}</a>.</label>
  <button class="btn btn-accent" type="submit">{t(lang,'quote.submit')}</button>
</form>
```
> **Passage à Web3Forms (S-1bis, après validation confidentialité)** = renseigner `ENDPOINT`, ajouter le champ caché `access_key`, et compléter la politique de confidentialité (sous-traitant Web3Forms, localisation des données, durée de conservation). Rien d'autre à changer.

> ⚠️ Limite honnête du repli `mailto:` : dépend du client mail du visiteur (UX moyenne, pas de stockage, pas d'anti-spam serveur). C'est le compromis « zéro tiers / zéro donnée externe » demandé tant que Web3Forms n'est pas validé.

## 6. Mise à jour politique de confidentialité — diff prévisionnel
`src/pages/[lang]/politique-de-confidentialite.astro` — ajouter une section AVANT « Vos droits / Your rights », dans les deux langues :
```diff
         <h2>Mesure d'audience</h2>
         <p>Nous utilisons une mesure d'audience respectueuse de la vie privee ...</p>
+        <h2>Formulaire de devis</h2>
+        <p>Le formulaire de demande de devis de la rubrique Services collecte les informations
+           que vous saisissez (nom, entreprise, e-mail, pays, type de prestation, description du
+           besoin) dans le seul but de repondre a votre demande commerciale. En l'etat actuel,
+           l'envoi s'effectue via votre propre logiciel de messagerie (lien mailto) : aucune
+           donnee n'est stockee sur ce site ni transmise a un service tiers. Vos informations ne
+           sont pas revendues. Pour toute demande de suppression, contactez l'editeur.</p>
```
(équivalent EN sous « Audience measurement ».)
> Quand Web3Forms sera activé (S-1bis), cette section devra mentionner **Web3Forms** comme sous-traitant, la localisation des données et la durée de conservation — **décision/validation requise avant**.

## 7. i18n — clés à ajouter dans `src/i18n/ui.ts` (FR + EN)
`nav.services`, `footer.services`, `services.metaTitle`, `services.metaDescription`, `services.h1`, `services.valueProp`, `services.separationNote`, `services.learnMore`, `services.soon`, `services.audience`, `services.included`, `services.deliverables`, `services.delivery`, `services.limits`, `services.price`, `services.complements`, `services.audit.title`, `services.voip.title`, `services.formation.title`, `quote.heading`, `quote.name`, `quote.company`, `quote.email`, `quote.country`, `quote.type`, `quote.need`, `quote.other`, `quote.consent`, `quote.submit`, `quote.cta.default`, `quote.cta.button`, `quote.cta.audit`, `quote.cta.glpi` (+ voip/formation pour S-2/S-3).

## 8. Header / Footer — diff prévisionnel
`src/components/Header.astro` :
```diff
         <li><a href={localizePath('/a-propos/', lang)}>{t(lang, 'nav.about')}</a></li>
+        <li><a href={localizePath('/services/', lang)}>{t(lang, 'nav.services')}</a></li>
```
`src/components/Footer.astro` (colonne « Le site ») :
```diff
         <li><a href={localizePath('/a-propos/', lang)}>{t(lang, 'footer.about')}</a></li>
+        <li><a href={localizePath('/services/', lang)}>{t(lang, 'footer.services')}</a></li>
```

## 9. Sitemap (optionnel mais recommandé) — `astro.config.mjs`
Les pages détail services sont des chemins à **3 segments** (`/fr/services/<slug>/`) : la `serialize()` actuelle appelle `counterpartSlug()` qui renvoie `null` pour ces slugs → **aucune annotation hreflang dans le sitemap**, mais **aucune casse** (le hreflang HTML reste présent via `alternateUrls`). Pour la parité SEO, on peut étendre `serialize()` :
```diff
+import { SERVICES } from './src/data/services';
 ...
       serialize(item) {
         const { pathname } = new URL(item.url);
         const parts = pathname.split('/').filter(Boolean);
+        if (parts.length === 3 && parts[1] === 'services') {
+          const [lang, , slug] = parts;
+          const svc = SERVICES.find((s) => s.slug[lang] === slug);
+          if (svc) {
+            const frUrl = `${SITE_URL}/fr/services/${svc.slug.fr}/`;
+            const enUrl = `${SITE_URL}/en/services/${svc.slug.en}/`;
+            item.links = [{lang:'fr',url:frUrl},{lang:'en',url:enUrl},{lang:'x-default',url:frUrl}];
+          }
+          return item;
+        }
         if (parts.length === 3) { /* …articles, inchangé… */ }
```
> Si tu préfères ne pas toucher `astro.config.mjs` en S-1, on le laisse : hreflang HTML suffit pour l'indexation ; l'annotation sitemap pourra venir ensuite.

## 10. CSS — ajouts dans `src/styles/global.css`
Blocs `.quote-cta` (encadré distinct, fond accent léger, marge haute) et `.quote-form` (labels empilés, champs pleine largeur, `.consent` en ligne). Réutilise les variables et les classes `.btn`, `.card`, `.card-grid` existantes → ajout CSS minimal (~30 lignes), aucun framework.

## 11. Tests à réaliser & critères d'acceptation
**Build / technique**
- [ ] `npm run build` réussit ; le nombre de pages augmente de **+10** (hub ×2, détail ×4, soit 6 nouvelles pages générées ; les 4 slugs EN/FR détail = 4, + 2 hub = 6). *(Vérifier le compte exact au build.)*
- [ ] `npm run check` (astro check) sans erreur TypeScript.
- [ ] Aucune page `services` générée par la route `[category]` (pas de doublon).

**SEO / i18n**
- [ ] `/fr/services/` et `/en/services/` : `<link rel="alternate" hreflang>` fr/en/x-default corrects.
- [ ] Pages détail : hreflang croisé correct malgré slugs différents (audit : `audit-informatique-reseau` ↔ `it-network-audit`).
- [ ] Sélecteur de langue pointe vers la bonne page dans l'autre langue.
- [ ] Canonical correct sur chaque page.
- [ ] Fil d'Ariane : Accueil › Services › <prestation>.
- [ ] Pages présentes dans le sitemap (non exclues).

**Contenu / crédibilité**
- [ ] Note de séparation éditorial/commercial visible sur le hub.
- [ ] Un seul CTA par page, en fin de contenu, visuellement distinct.
- [ ] Tarifs affichés comme « indicatifs / à valider » (€ + FCFA).
- [ ] Aucune référence client/certification/partenariat inventée.

**Formulaire**
- [ ] Les 7 champs + consentement présents ; consentement obligatoire ; lien politique de confidentialité fonctionnel.
- [ ] Repli `mailto:` compose bien un e-mail vers `senitservicesn@gmail.com` avec les champs.
- [ ] Honeypot présent et masqué.
- [ ] **Web3Forms NON actif** (endpoint vide) en S-1.

**Navigation**
- [ ] « Services » visible dans le header et le footer, FR et EN.

**Vérification navigateur (preview)** : lancer le dev server, contrôler rendu hub + 2 pages détail, hreflang (via read_page), console sans erreur, puis capture d'écran.

## 12. Décisions requises AVANT implémentation
1. **Prix** affichés « à partir de » **ou** « sur devis » ? (impacte le contenu de `services.ts`).
2. **Coordonnées** : confirmer `senitservicesn@gmail.com` pour le mailto ; WhatsApp/téléphone optionnel à afficher ?
3. **Zone d'intervention sur site** (Dakar seulement ?) — pour le champ « modalités ».
4. **Sitemap** : étend-on `astro.config.mjs` (option §9) en S-1, ou plus tard ?
5. **`public/_headers`** : inclus dans ce lot ou traité à part (P2 de l'audit global) ?
6. Confirmer le **repli `mailto:`** pour S-1 (Web3Forms en S-1bis après validation confidentialité).
