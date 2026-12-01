# Architecture + plan editorial — OutilsPME

## 1. Architecture du site

**Site bilingue des le depart.** Toutes les pages de contenu sont prefixees par la langue
(`/fr/...`, `/en/...`). En phase 1, seule la langue **fr** est generee ; la racine `/`
redirige vers `/fr/`. Le site expose aussi les balises `hreflang` et un selecteur de langue
(l'anglais y apparait « bientot » tant qu'il n'est pas active). Voir le README, section
« Ajouter la version anglaise ».

```
/                                  Redirige vers /fr/ (noindex)
/fr/                               Accueil (presentation, silos, derniers articles)
/fr/telephonie/                    Page pilier : telephonie / VoIP / PBX
/fr/helpdesk/                      Page pilier : helpdesk / ticketing / support
/fr/hebergement/                   Page pilier : hebergement web / domaines
/fr/formations/                    Page pilier : formations IT en ligne
/fr/<categorie>/<slug>/            Article (comparatif ou guide) rattache a une categorie
/fr/a-propos/                      A propos
/fr/mentions-legales/              Mentions legales
/fr/politique-de-confidentialite/  Politique de confidentialite
/fr/divulgation-affiliation/       Divulgation d'affiliation
/go/<slug>/                        Redirection affiliee centralisee (noindex, hors sitemap)
/404                               Page d'erreur
/robots.txt  /sitemap-index.xml    SEO technique
(/en/... prevu pour la phase 2, non genere aujourd'hui)
```

**Types de contenu** (champ `type` du Markdown) : `comparatif` (intention commerciale, longue traine) et `guide` (informationnel, maillage interne).

**Maillage interne :** chaque article pointe vers sa page pilier (categorie) et vers 1-2 articles frere ; chaque page pilier liste ses comparatifs puis ses guides. L'accueil pointe vers les 4 piliers + les comparatifs phares.

**Monetisation :** tout lien sortant vers un produit passe par `/go/<slug>/`, defini une seule fois dans `src/data/affiliates.ts`. Les liens portent `rel="sponsored nofollow noopener"`. Chaque page contenant un tel lien affiche la mention de divulgation.

## 2. Plan editorial — 20 articles prioritaires

Priorite aux comparatifs longue traine. **Les 20 articles sont desormais rediges et en ligne** (le ★ marque les 5 publies en premier). Tous sont en francais, sous `/fr/<categorie>/<slug>/`.

### Silo Helpdesk / ticketing

**1. ★ Meilleur logiciel helpdesk pour PME : comparatif 2026** — `/helpdesk/meilleur-logiciel-helpdesk-pme/`
- Mot-cle : *meilleur logiciel helpdesk pour PME* · Intention : commerciale · Type : comparatif
- Plan : Pourquoi un helpdesk pour une PME ; criteres de choix (canaux, langue FR, offre gratuite, self-hosted vs cloud, integrations) ; tableau comparatif LiveAgent / Zoho Desk / Freshdesk sur caracteristiques publiques ; pour qui chaque outil ; FAQ.

**2. Freshdesk vs Zoho Desk vs LiveAgent : lequel choisir ?** — `/helpdesk/freshdesk-vs-zoho-desk-vs-liveagent/`
- Mot-cle : *Freshdesk vs Zoho Desk vs LiveAgent* · commerciale · comparatif
- Plan : presentation de chaque editeur ; approche (cloud, modele, langues) ; differences de positionnement ; recommandation par profil ; FAQ.

**3. Logiciel de ticketing gratuit : 5 options pour demarrer** — `/helpdesk/logiciel-ticketing-gratuit/`
- Mot-cle : *logiciel de ticketing gratuit pour petite entreprise* · commerciale · comparatif
- Plan : ce que « gratuit » veut dire (freemium vs open source) ; options ; limites des offres gratuites ; quand passer au payant ; FAQ.

**4. Comment choisir un logiciel de support client (checklist)** — `/helpdesk/comment-choisir-logiciel-support-client/`
- Mot-cle : *comment choisir un logiciel de support client* · informationnelle · guide
- Plan : cadrer le besoin ; volumes et canaux ; criteres techniques ; erreurs frequentes ; checklist telechargeable (texte) ; FAQ.

**5. Logiciel helpdesk en francais : ce qu'il faut regarder** — `/helpdesk/logiciel-helpdesk-en-francais/`
- Mot-cle : *logiciel helpdesk en francais* · commerciale · comparatif
- Plan : interface vs support FR ; outils proposant le FR ; localisation et fuseaux ; FAQ.

### Silo Hebergement / domaines

**6. ★ Meilleur hebergeur web pour une PME d'Afrique de l'Ouest** — `/hebergement/meilleur-hebergeur-pme-afrique-ouest/`
- Mot-cle : *meilleur hebergeur web pour PME en Afrique de l'Ouest* · commerciale · comparatif
- Plan : contraintes locales (latence, paiement, langue, support) ; criteres ; comparatif Hostinger / Namecheap / Cloudways sur caracteristiques publiques ; data center le plus proche ; FAQ.

**7. ★ Ou acheter un nom de domaine pour une entreprise africaine** — `/hebergement/acheter-nom-de-domaine-entreprise-africaine/`
- Mot-cle : *ou acheter un nom de domaine pour une entreprise africaine* · commerciale · guide
- Plan : .com vs extensions locales (.sn, .ci...) ; registrars ; criteres (prix de renouvellement, Whois, DNS) ; etapes d'achat ; FAQ.

**8. Hostinger : avis base sur les caracteristiques et alternatives** — `/hebergement/hostinger-avis-alternatives/`
- Mot-cle : *Hostinger avis et alternatives* · commerciale · comparatif
- Plan : positionnement (sans note inventee) ; points d'attention ; alternatives ; pour qui ; FAQ.

**9. Hebergement WordPress pour PME : comment bien choisir** — `/hebergement/hebergement-wordpress-pme/`
- Mot-cle : *hebergement WordPress pour PME* · commerciale · comparatif
- Plan : mutualise vs infogere ; criteres WordPress ; options ; FAQ.

**10. .com, .net ou domaine local : quelle extension choisir** — `/hebergement/com-net-ou-domaine-local/`
- Mot-cle : *difference entre .com .net et domaine local (.sn .ci)* · informationnelle · guide
- Plan : roles des extensions ; image de marque locale vs internationale ; SEO geographique ; FAQ.

### Silo Telephonie / VoIP / PBX

**11. ★ PBX heberge vs IPBX sur site : quel choix pour une PME ?** — `/telephonie/pbx-heberge-vs-ipbx-sur-site/`
- Mot-cle : *PBX heberge vs IPBX sur site* · informationnelle · guide
- Plan : definitions ; couts (capex vs opex, sans chiffres inventes) ; dependance internet ; scenarios Afrique de l'Ouest ; FAQ.

**12. ★ Meilleur logiciel VoIP pour PME : comparatif** — `/telephonie/meilleur-logiciel-voip-pme/`
- Mot-cle : *meilleur logiciel VoIP pour PME* · commerciale · comparatif
- Plan : criteres (numeros, SIP, mobilite, integrations) ; options ; contraintes locales (qualite reseau) ; FAQ.

**13. Standard telephonique virtuel pour entreprise : guide** — `/telephonie/standard-telephonique-virtuel-entreprise/`
- Mot-cle : *standard telephonique virtuel pour entreprise* · commerciale · comparatif
- Plan : fonctionnement ; fonctions clefs (SVI, file d'attente) ; options ; FAQ.

**14. Logiciel de centre d'appel pour PME** — `/telephonie/logiciel-centre-appel-pme/`
- Mot-cle : *logiciel centre d'appel pour PME* · commerciale · comparatif
- Plan : entrant/sortant ; fonctions ; options ; FAQ.

**15. Numero de telephone virtuel professionnel : comment l'obtenir** — `/telephonie/numero-telephone-virtuel-professionnel/`
- Mot-cle : *numero de telephone virtuel professionnel* · commerciale · guide
- Plan : usages ; prefixes locaux vs internationaux ; etapes ; FAQ.

**16. Migrer sa telephonie fixe vers la VoIP : etapes** — `/telephonie/migrer-telephonie-fixe-vers-voip/`
- Mot-cle : *migrer sa telephonie fixe vers la VoIP* · informationnelle · guide
- Plan : audit ; prerequis reseau ; plan de bascule ; pieges ; FAQ.

### Silo Formations IT

**17. Meilleure plateforme de formation IT en ligne en francais** — `/formations/meilleure-plateforme-formation-it-en-ligne/`
- Mot-cle : *meilleure plateforme de formation IT en ligne en francais* · commerciale · comparatif
- Plan : criteres (certifs, langue, prix, rythme) ; options ; FAQ.

**18. Apprendre l'administration reseau en ligne : par ou commencer** — `/formations/apprendre-administration-reseau-en-ligne/`
- Mot-cle : *apprendre l'administration reseau en ligne* · informationnelle · guide
- Plan : socle (reseau, OS) ; parcours ; ressources ; FAQ.

### Silo Supervision / securite / sauvegarde

**19. Logiciel de supervision reseau pour PME** — `/helpdesk/logiciel-supervision-reseau-pme/`
- Mot-cle : *logiciel de supervision reseau pour PME* · commerciale · comparatif
- Plan : pourquoi superviser ; criteres ; options (dont open source) ; FAQ.

**20. Checklist securite informatique pour PME** — `/helpdesk/checklist-securite-informatique-pme/`
- Mot-cle : *checklist securite informatique pour PME* · informationnelle · guide
- Plan : mots de passe/MFA ; sauvegardes ; mises a jour ; sensibilisation ; checklist (texte) ; FAQ.

> Note : les articles 19-20 sont provisoirement rattaches a `/helpdesk/` (silo « outils IT »). Creer une categorie `/supervision/` si ce silo s'etoffe.

## 3. Regle de redaction (rappel contraintes)
- Aucune note, aucun temoignage, aucun test invente (contrainte 3). Les comparatifs reposent sur des **caracteristiques publiques** ; chaque chiffre cite indique sa source et sa date.
- Les prix/plans evoluent : ne pas figer de tarif precis sans lien vers la page officielle ; preferer « a verifier sur le site officiel ».
- Textes 100 % originaux (contrainte 7).

## 4. Rubriques ajoutees (extension) : Marketing et Securite

Deux silos supplementaires, coherents avec « outils numeriques pour PME » et a fort potentiel d'affiliation. **Rediges et en ligne** (francais, sous `/fr/marketing/` et `/fr/securite/`).

### Silo Marketing & e-mailing
- **M1. Meilleur logiciel d'e-mailing pour PME** — `/marketing/meilleur-logiciel-emailing-pme/` — mot-cle : *meilleur logiciel d'emailing pour PME* — comparatif (Brevo, MailerLite, GetResponse, Systeme.io)
- **M2. Creer une newsletter professionnelle** — `/marketing/creer-newsletter-professionnelle/` — *creer une newsletter professionnelle* — guide
- **M3. L'e-mail marketing pour une PME d'Afrique de l'Ouest** — `/marketing/email-marketing-pme-afrique/` — *email marketing pour PME* — guide
- **M4. Meilleur CRM pour PME** — `/marketing/meilleur-crm-pme/` — *meilleur CRM pour PME* — comparatif (Zoho CRM, Brevo, option gratuite)

### Silo Securite : VPN & mots de passe
- **S1. Meilleur VPN pour une entreprise** — `/securite/meilleur-vpn-entreprise/` — *meilleur VPN pour entreprise* — comparatif (NordVPN, Surfshark, Proton VPN)
- **S2. Gestionnaire de mots de passe pour PME** — `/securite/gestionnaire-mots-de-passe-pme/` — *gestionnaire de mots de passe pour PME* — comparatif (Bitwarden, NordPass, 1Password)
- **S3. Pourquoi un VPN pour une PME ?** — `/securite/pourquoi-vpn-pme/` — *pourquoi un VPN pour une PME* — guide
- **S4. Securiser les mots de passe en entreprise** — `/securite/securiser-mots-de-passe-entreprise/` — *securiser les mots de passe en entreprise* — guide

## 5. Rubrique ajoutee : Centres de contact

Silo oriente interactions clients a grande echelle, avec **Aheeva** mis en avant (presentation dediee).

- **CC1. Meilleur logiciel de centre de contact** — `/centres-contact/meilleur-logiciel-centre-de-contact/` — *meilleur logiciel de centre de contact* — comparatif (Aheeva en tete, puis 3CX, Zoho Desk, LiveAgent)
- **CC2. Aheeva : la solution de centre de contact** — `/centres-contact/aheeva-solution-centre-de-contact/` — *Aheeva centre de contact* — presentation detaillee (caracteristiques publiques)
- **CC3. Centre d'appel ou centre de contact : quelle difference** — `/centres-contact/centre-appel-vs-centre-de-contact/` — *difference centre d'appel et centre de contact* — guide

## 6. Rubrique ajoutee : Telecoms & infrastructure

Silo oriente trafic/autorite (monetisation affiliation faible, cf. docs/programmes.md).

- **T1. Fournisseur de trunk SIP : comment choisir** — `/telecoms/fournisseur-trunk-sip/` — *fournisseur de trunk SIP pour entreprise* — comparatif (Telnyx, Twilio, acteurs locaux)
- **T2. Choisir son operateur et sa connectivite telecom** — `/telecoms/choisir-operateur-connectivite-pme/` — *choisir son operateur telecom pour une PME* — guide
- **T3. Telephones IP et materiel VoIP : bien choisir** — `/telecoms/telephones-ip-materiel-voip/` — *meilleur telephone IP pour entreprise* — comparatif (Yealink, Grandstream, Fanvil ; casques Jabra/Poly)

## 7. Feuille de route panafricaine (a venir)

Cibler les grands marches : Senegal, Nigeria, Maroc, Algerie, Afrique du Sud, Egypte, RDC, Ethiopie, Kenya, Rwanda, Tanzanie, etc. Contenus a decliner : comparatifs, formations/certifications IT, normes, materiels, par pays/region. Les marches anglophones (Nigeria, SA, Kenya...) renforcent l'interet d'activer la **version EN**.
