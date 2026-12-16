# OUTILSPME — Inventaire commercial (affiliation + conversion)

> Lecture seule. Aucun lien affilié modifié/créé, aucune inscription. Date : 2026-12-16.
> Statuts : **[V]** vérifié · **[PV]** partiel · **[AC]** à confirmer.

## 1. Liens affiliés existants

**Source unique** : `src/data/affiliates.ts` (24 programmes). Chaque lien passe par `/go/<slug>/` → redirection `noindex,nofollow`, `rel="sponsored nofollow noopener"` (uniforme, **[V]**). **Statut : les 24 sont `a-confirmer`** → URL = page publique **sans identifiant d'affiliation → 0 commission possible aujourd'hui.** **[V]**

### Carte d'usage (nb de pages d'articles référençant `/go/<slug>/`) — [V]
| Slug | Marque | Catégorie | Pages | Statut |
|---|---|---|---:|---|
| namecheap | Namecheap | domaines | 28 | a-confirmer |
| hostinger | Hostinger | hébergement | 24 | a-confirmer |
| 3cx | 3CX | téléphonie | 14 | a-confirmer |
| liveagent | LiveAgent | helpdesk | 11 | a-confirmer |
| zoho-desk | Zoho Desk | helpdesk | 9 | a-confirmer |
| freshdesk | Freshdesk | helpdesk | 7 | a-confirmer |
| cloudways | Cloudways | hébergement | 6 | a-confirmer |
| brevo | Brevo | marketing | 6 | a-confirmer |
| aheeva | Aheeva | centres-contact | 6 | a-confirmer ⚠️ conflit d'intérêt |
| mailerlite | MailerLite | marketing | 4 | a-confirmer |
| zoho-crm | Zoho CRM | marketing/CRM | 2 | a-confirmer |
| getresponse | GetResponse | marketing | 2 | a-confirmer |
| systeme-io | Systeme.io | marketing | 2 | a-confirmer |
| nordvpn | NordVPN | sécurité | 2 | a-confirmer |
| surfshark | Surfshark | sécurité | 2 | a-confirmer |
| proton-vpn | Proton VPN | sécurité | 2 | a-confirmer (seuil PayPal 1000 USD) |
| nordpass | NordPass | sécurité | 2 | a-confirmer |
| bitwarden | Bitwarden | sécurité | 2 | a-confirmer |
| 1password | 1Password | sécurité | 2 | a-confirmer |
| telnyx | Telnyx | télécoms | 2 | a-confirmer (compte direct) |
| twilio | Twilio | télécoms | 2 | a-confirmer (compte direct) |
| yealink | Yealink | télécoms/matériel | 2 | a-confirmer (distributeurs) |
| grandstream | Grandstream | télécoms/matériel | 2 | a-confirmer (distributeurs) |
| bulltech | BullTech | centres-contact | 2 | a-confirmer ⚠️ conflit d'intérêt |

- **Pas de doublon** de slug ; chaque slug est utilisé (min. 2 pages). **[V]**
- **Pertinence produit/contenu** : cohérente (hébergement/domaines sur pays+hébergement ; helpdesk sur support ; VPN/mots de passe sur sécurité). **[V]**
- **Redirections** : testées sur `/go/hostinger/` etc. → redirigent bien ; en prod, liens affiliés présents sur les pages pays (namecheap+hostinger, 2 `sponsored` par page). **[V]**
- **CTA** : les liens sont intégrés en contexte (« via un registrar comme Namecheap », comparatifs). **Pas de bloc CTA dédié** (bouton « Voir l'offre ») → piste d'amélioration de conversion. **[PV]**

## 2. Priorisation d'activation (rappel) — voir `docs/activation-affiliation.md`
**Vague 1** : Namecheap (Impact, seuil ~10 USD), Systeme.io (PayPal+Wise, 30 USD), Hostinger (produit phare). **Vague 2** : GetResponse, MailerLite, LiveAgent, Zoho, Cloudways. **Écarter** : Proton (1000 USD PayPal), Telnyx/Twilio/Yealink/Grandstream (pas d'affiliation PayPal), Aheeva (partenaire). **Prérequis bloquant** : encaissement (PayPal recevoir/retirer, sinon Payoneer/Wise).

## 3. Manque à gagner : pages à forte intention commerciale SANS lien affilié — [V]
8 pages `intent: commerciale` sans aucun `/go/` :
| Page | Catégorie | Piste d'affiliation |
|---|---|---|
| `meilleure-plateforme-formation-it-en-ligne` | formations FR | Coursera / Udemy / DataCamp / Pluralsight (programmes à vérifier) |
| `best-online-it-training-platforms` | formations EN | idem |
| `certifications-it-afrique` | formations FR | plateformes de certif / formation |
| `it-certifications-africa` | formations EN | idem |
| `logiciel-supervision-reseau-pme` | helpdesk FR | SaaS de supervision (ex. programmes à vérifier) |
| `network-monitoring-software-sme` | helpdesk EN | idem |
| `acheter-materiel-it-telecom-afrique` | télécoms FR | matériel = modèle distributeur (peu d'affiliation) |
| `buy-it-telecom-hardware-africa` | télécoms EN | idem |

→ **Priorité la plus nette : le silo Formations** (4 pages, 0 affilié aujourd'hui, programmes d'affiliation connus et souvent accessibles). Le silo matériel reste difficile (distributeurs).

## 4. Produits cités dans les comparatifs à explorer (programmes officiels possibles) — [AC]
À vérifier (sans rien créer, sans supposer l'éligibilité Sénégal) : plateformes de formation (Coursera/Udemy/DataCamp), CRM additionnels (HubSpot a un programme d'affiliation connu), e-mailing additionnels (ActiveCampaign, ConvertKit/Kit), hébergement (Kinsta, IONOS). **Ne pas intégrer sans vérification PayPal + éligibilité, conformément à `docs/programmes.md`.**

## 5. Axe SENIT Services — opportunités de conversion
Le site ne comporte **aucun** dispositif commercial SENIT aujourd'hui (pas de page service, pas de formulaire, pas de CTA devis). **[V]** Pourtant plusieurs contenus sont **adjacents aux prestations** :

| Prestation SENIT | Pages du site qui « nourrissent » la demande |
|---|---|
| **Audit informatique & réseau** | `logiciel-supervision-reseau-pme`, `checklist-securite-informatique-pme`, pages pays (connectivité) |
| **Téléphonie IP / VoIP / centres de contact** | silo téléphonie (VoIP, PBX), `centres-contact/*`, `choisir-operateur-connectivite-pme` |
| **Installation / config GLPI** | helpdesk (`comment-choisir-logiciel-support-client`), supervision réseau |
| **Formation & accompagnement** | silo `formations/*` |

**Architecture commerciale proposée (simple, sans surcharger) :**
1. **Une page « Services » / « Nos prestations »** (bilingue) décrivant les 4 prestations, avec la **mention de transparence** distinguant clairement *contenu éditorial indépendant* vs *prestation commerciale SENIT*.
2. **Un formulaire de demande de devis** (qualification) — champs utiles : nom, entreprise, pays, e-mail/téléphone, besoin (liste : audit / VoIP / GLPI / formation / autre), taille PME, délai, budget indicatif, message. *(Site statique : prévoir un service de formulaire — ex. Cloudflare Pages Forms / Formspree / e-mail — à décider.)*
3. **CTA contextuels** « Besoin d'aide pour mettre en place ceci ? Demandez un devis » en bas des pages adjacentes (silo téléphonie, helpdesk/GLPI, supervision, formations, pays).

**Risque à gérer** : ne pas brouiller l'indépendance éditoriale. Les CTA SENIT doivent être **visuellement distincts** du contenu et honnêtes (le site recommande des outils ET propose des prestations). **[V]**

## 6. Fonctionnalités évaluées (ROI pour ce site)
| Fonctionnalité | Besoin réel ? | Reco | Dépend du trafic |
|---|---|---|---|
| Formulaire de devis | **Oui** (axe SENIT) | **À faire (P0/P1)** | Non |
| Page(s) Services SENIT | **Oui** | **À faire (P0/P1)** | Non |
| Suivi des clics affiliés | Oui (piloter) | Utile ; les tableaux affiliés le font déjà → P1 léger | Non |
| Newsletter | Oui à terme (fidélisation, remarketing) | P2 (quand il y a du trafic à capter) | Oui |
| Comparateur interactif | Partiel (les comparatifs existent en tableaux) | P2/P3 (coût élevé) | Oui |
| Bibliothèque de ressources / cahiers des charges | Oui (lead magnet pour SENIT) | P2 (bon pour capter des devis) | Moyen |
| Assistant de choix de logiciels | Nice-to-have | P3 (coût élevé, ROI incertain) | Oui |
| Annuaire de prestataires IT | Hors cœur | **Non** (dispersion, modération) | Oui |

## 7. Typologie des revenus (distincts)
- **Affiliation** : commissions sur SaaS/hébergement (déjà câblé, à activer). Dépend du **trafic**.
- **Prestations SENIT** : audit, VoIP/centres de contact, GLPI, formation. **Ne dépend pas du trafic de masse** — quelques demandes qualifiées suffisent (cohérent avec l'objectif 300-500 €/mois). **Levier le plus rapide à ce stade.**
- **Apport d'affaires / partenariats** : ex. revente/partenariat Aheeva-BullTech (ExahTech) — modèle partenaire, **à encadrer (transparence)**, hors affiliation classique.
- *(Aucune prévision de revenu garantie ici : le CA dépend du trafic, du taux de conversion et des taux de commission réels.)*
