# Programmes d'affiliation — journal de verification

> **Regle appliquee (contrainte 1 du brief).** Un programme n'est integre au site comme lien affilie **suivi** (avec identifiant de tracking) que si sa page officielle confirme les **trois** points : (a) il accepte les editeurs **residant au Senegal**, (b) il paie par **PayPal** (ou virement lisible depuis un compte PayPal), (c) il indique un **seuil minimum**. Si l'un des trois n'est pas clair, le programme est marque **A CONFIRMER** et **n'est pas integre** comme lien suivi.

**Date de verification de cette page : 2026-11-30.** Les conditions des programmes changent souvent ; re-verifier avant toute candidature.

---

## Resultat global : tous les programmes sont « A CONFIRMER »

A la date ci-dessus, **aucune** page officielle consultee ne confirme explicitement l'eligibilite des editeurs **residant au Senegal**. Les reseaux et marchands indiquent en general une couverture « mondiale » sans lister les pays, ou renvoient a la validation du compte. Le paiement PayPal et le seuil minimum sont, eux, souvent documentes.

**Consequence concrete sur le site :**
- L'infrastructure de redirection `/go/` est en place (voir `src/data/affiliates.ts`).
- Les liens pointent pour l'instant vers les **pages officielles publiques** des produits (URL propres, **sans identifiant d'affiliation**). Ils portent deja `rel="sponsored nofollow noopener"`.
- Des que Papi obtient un compte affilie valide, il remplace **une seule URL** dans `src/data/affiliates.ts` par son lien de tracking. Aucun article n'est a modifier.

---

## ⚠️ Point bloquant a verifier en priorite : PayPal au Senegal

- La documentation technique de PayPal classe le Senegal en **« Send, receive, and withdraw »** (envoyer / recevoir / retirer). Source : <https://developer.paypal.com/docs/payouts/standard/reference/country-feature/> (consulte le 2026-11-30).
- **Mais** PartnerStack avertit que, pour certains pays, « some accounts only allow money to be sent out » (certains comptes ne peuvent qu'**envoyer**, pas recevoir). Source : <https://support.partnerstack.com/hc/en-us/articles/360009377934> (consulte le 2026-11-30).
- Des sources tierces (non officielles) signalent que le **retrait vers une banque locale** senegalaise reste limite et couteux, et recommandent Payoneer/Wise. A traiter avec prudence, mais a verifier.

👉 **Action Papi (indispensable avant tout) :** confirmer directement avec PayPal, depuis ton compte senegalais, que tu peux (1) **recevoir** des paiements commerciaux et (2) les **retirer** vers ta banque. Si « envoi seulement », la plupart des programmes PayPal ci-dessous ne seront pas exploitables tels quels ; prevoir Payoneer/Wise comme alternative de retrait (certains reseaux comme Impact et 2Checkout/Verifone proposent Payoneer).

---

## Tableau de synthese

| Programme | Categorie | Reseau / canal | Paiement PayPal | Seuil mini (source officielle) | Eligibilite Senegal | Statut |
|-----------|-----------|----------------|-----------------|-------------------------------|---------------------|--------|
| Hostinger | Hebergement / domaines | Direct | Oui | ~50-100 USD (pages officielles divergentes) | Non precisee | **A CONFIRMER** |
| Namecheap | Domaines / hebergement | Impact | Oui (via Impact) | ~10 USD (equivalent) | Non precisee | **A CONFIRMER** |
| Cloudways | Hebergement infogere | Direct | Oui | 250 USD (PayPal) | Non precisee | **A CONFIRMER** |
| LiveAgent | Helpdesk / ticketing | Direct | Oui | 250 USD | Non precisee | **A CONFIRMER** |
| Zoho (affiliate) | Helpdesk / CRM / outils | Direct (Catalyst) | Oui (« preferred ») | 100 USD (prog. Catalyst) | Non precisee | **A CONFIRMER** |
| 3CX | Telephonie / PBX | Direct (partner) | Non verifie | Non verifie | Non verifiee | **A CONFIRMER** |
| Freshworks (Freshdesk) | Helpdesk | Direct / reseau | Non verifie | Non verifie | Non verifiee | **A CONFIRMER** |

Reseaux d'affiliation generalistes (a utiliser comme canal d'acces a plusieurs marchands) :

| Reseau | Paiement PayPal | Seuil mini | Remarque | Statut |
|--------|-----------------|-----------|----------|--------|
| Impact.com | Oui | fixe par le marchand (ex. 10 USD chez Namecheap) | Large couverture, Senegal non confirme | **A CONFIRMER** |
| Awin | **Non** (virement bancaire selon devise/pays) | 20 USD/EUR/GBP | Frais d'inscription 5 USD (rembourses) ; pas de PayPal => ne satisfait pas le critere (b) | **A CONFIRMER / ecarte pour PayPal** |
| PartnerStack | Oui (200+ pays) + Stripe/Airwallex | non indique par PartnerStack | Avertit : certains comptes « send only » | **A CONFIRMER** |
| 2Checkout / Verifone (ex-Avangate) | Non verifie (PayPal/Payoneer/virement selon sources) | Non verifie | A verifier directement | **A CONFIRMER** |

---

## Detail par programme

### Hostinger (hebergement, domaines)
- **PayPal :** oui (PayPal, virement, solde Hostinger).
- **Seuil :** pages officielles **divergentes** (50 USD PayPal / 200 USD virement sur une page ; 100 USD / 500 USD sur une autre ; 30 USD pour le solde Hostinger). A figer depuis le tableau de bord du compte.
- **Eligibilite Senegal :** **non precisee** sur les pages consultees.
- **Sources (consultees 2026-11-30) :** <https://www.hostinger.com/affiliates> · <https://support.hostinger.com/en/articles/1583263-how-do-i-get-paid> · <https://www.hostinger.com/support/6080777-how-to-use-the-referral-program/>
- **Statut : A CONFIRMER.**

### Namecheap (domaines, hebergement) — via Impact
- **PayPal :** oui, via la plateforme Impact. **Seuil :** equivalent de **10 USD** (toutes methodes), paiement automatique au seuil ou le 1er/15 du mois.
- **Eligibilite Senegal :** **non precisee** (depend de la validation du compte Impact).
- **Sources (2026-11-30) :** <https://www.namecheap.com/affiliates/> · <https://www.namecheap.com/support/knowledgebase/article.aspx/9994/2241/payment-options-and-minimum-payout-limits-for-affiliates>
- **Statut : A CONFIRMER.**

### Cloudways (hebergement infogere)
- **PayPal :** oui. **Seuil :** **250 USD** pour PayPal ; virement a partir de 1000 USD ; transfert vers compte d'hebergement a partir de 100 USD. Commission validee apres 2 factures payees par le filleul.
- **Eligibilite Senegal :** **non precisee**.
- **Sources (2026-11-30) :** <https://www.cloudways.com/en/affiliate-program.php> · <https://support.cloudways.com/how-to-join-affiliate-program-faqs-and-benefits>
- **Statut : A CONFIRMER.**

### LiveAgent (helpdesk / ticketing)
- **PayPal :** oui. **Seuil :** **250 USD** (page officielle), paiement le 15 du mois, 2 ventes requises. Commission 20 % recurrente (source : annuaire Post Affiliate Pro — a reconfirmer sur la page officielle).
- **Eligibilite Senegal :** **non precisee**.
- **Sources (2026-11-30) :** <https://www.liveagent.com/affiliate-program/>
- **Statut : A CONFIRMER.**

### Zoho (helpdesk, CRM, suite) — programme affilie Catalyst
- **PayPal :** oui (« Wire transfer and PayPal are the preferred mode of payments »). **Seuil :** **100 USD** pour le programme affilie Catalyst (le programme « Partner Store », distinct, demande 500 USD).
- **Eligibilite Senegal :** **non precisee**.
- **Sources (2026-11-30) :** <https://www.zoho.com/affiliate/faq.html> · <https://catalyst.zoho.com/affiliate-program.html>
- **Statut : A CONFIRMER.**

### 3CX (telephonie / PBX heberge)
- Programme partenaire existant mais **je n'ai pas verifie** PayPal ni le seuil ni l'eligibilite Senegal sur leur page officielle. Ne pas presumer.
- **A faire :** verifier sur <https://www.3cx.com/partners/> .
- **Statut : A CONFIRMER (non verifie).**

### Freshworks / Freshdesk (helpdesk)
- Programme partenaire/affilie existant mais **conditions PayPal + Senegal non verifiees**.
- **A faire :** verifier sur la page partenaires de Freshworks.
- **Statut : A CONFIRMER (non verifie).**

---

## Programmes a ne PAS integrer (hors niche / exclusions du brief)

Conformement a la contrainte 2 : **aucun** programme de **paris sportifs, casino, trading ou crypto** ne doit figurer sur le site, meme s'il paie bien par PayPal. Ne pas accepter ce type d'annonceur meme propose par un reseau.

---

## Rubriques Marketing et Securite (ajout verifie le 2026-12-01)

Meme regle : **aucune page officielle consultee ne confirme explicitement l'eligibilite d'un editeur residant au Senegal** → tous **A CONFIRMER**. PayPal et seuils ci-dessous proviennent des pages officielles ou, a defaut, de sources tierces (signale).

### Marketing & e-mailing

| Programme | Paiement PayPal | Seuil mini | Remarque | Statut |
|-----------|-----------------|-----------|----------|--------|
| Systeme.io | Oui (PayPal, Wise) | 30 USD (officiel) | Editeur francais, orientation affiliation forte | **A CONFIRMER** |
| GetResponse | Oui | 50 USD (200 USD virement) | Possible passage par PartnerStack | **A CONFIRMER** |
| Brevo (ex-Sendinblue) | Oui (via PartnerStack) + Stripe | ~100 EUR (tiers) | « alternative methods for non-PayPal regions » | **A CONFIRMER** |
| MailerLite | Oui (via Tipalti : PayPal/virement) | 100 USD + 2 ventes | Delai jusqu'a 45 j | **A CONFIRMER** |
| Zoho CRM | Oui (prog. affilie Zoho) | voir programme Zoho (cf. plus haut) | Pour le silo CRM | **A CONFIRMER** |

- **Systeme.io** — Sources (2026-12-01) : <https://systeme.io/fr/affiliate-management> · <https://systeme.io/fr/affiliate-agreement> · <https://help.systeme.io/article/1527-how-to-automate-affiliate-payouts-with-paypal>
- **GetResponse** — <https://www.getresponse.com/help/when-will-i-get-paid.html> · <https://www.getresponse.com/legal/affiliate-terms-of-service>
- **Brevo** — <https://help.brevo.com/hc/en-us/articles/16487784994322-The-Brevo-Affiliate-program> · <https://help.brevo.com/hc/en-us/articles/360021519779-Payouts>
- **MailerLite** — <https://www.mailerlite.com/affiliate> · <https://www.mailerlite.com/legal/affiliate-program-terms>

### Securite : VPN & gestionnaires de mots de passe

| Programme | Paiement PayPal | Seuil mini | Remarque | Statut |
|-----------|-----------------|-----------|----------|--------|
| NordVPN | PayPal + virement (selon reseau) | ~100 USD (tiers) | Via Awin / CJ / Impact : methode selon reseau | **A CONFIRMER** |
| Surfshark | Selon reseau (PayPal non garanti) | 100 USD | Programme sur plusieurs reseaux | **A CONFIRMER** |
| Proton VPN | Oui, mais **seuil PayPal 1 000 USD** (virement 100 USD) | 1 000 USD (PayPal) | Seuil PayPal tres eleve (officiel) | **A CONFIRMER** |
| NordPass | Comme NordVPN (meme groupe) | non verifie | Gestionnaire de mots de passe | **A CONFIRMER** |
| Bitwarden | non verifie | non verifie | Open source ; programme a verifier | **A CONFIRMER** |
| 1Password | non verifie | non verifie | A verifier | **A CONFIRMER** |

- **NordVPN** — Sources (2026-12-01) : <https://nordvpn.com/affiliate-guide/> · reseau Awin <https://ui.awin.com/merchant-profile-terms/15132>
- **Surfshark** — <https://surfshark.com/affiliate>
- **Proton VPN** — <https://proton.me/partners/faq> · <https://proton.me/partners>

> ⚠️ Pour les VPN, verifier aussi que le reseau d'affiliation (Awin, CJ, Impact...) accepte un editeur au Senegal ET propose PayPal : cela conditionne tout. Le seuil PayPal de Proton (1 000 USD) le rend peu interessant via PayPal au demarrage.

## Rubrique Centres de contact (ajout verifie le 2026-12-01)

### Aheeva
- **Nature :** editeur specialise de solutions de **centre de contact** (ACD, SVI/IVR, CTI, omnicanal, numerotation sortante, reporting). Base au Canada. Interface multilingue dont le **francais** (selon annuaires editeurs, a confirmer). Deploiement **cloud** (et hybride cloud/sur site selon certaines sources).
- **Affiliation / monetisation :** **aucun programme d'affiliation public** trouve. Aheeva fonctionne en **modele partenaire / revendeur** (un brouillon d'accord de revente circule, non officiel). Donc : pas de lien affilie classique PayPal possible en l'etat. Pour gagner de l'argent avec Aheeva, la voie est de **devenir partenaire/revendeur** (a etudier directement avec Aheeva), pas l'affiliation.
- **Sur le site :** Aheeva est presente editorialement (comparatif + page dediee) et le lien pointe vers le **site officiel** (sans tracking). Aucune note inventee.
- **Sources (2026-12-01) :** <https://www.aheeva.com/> · annuaires : <https://www.capterra.com/p/125969/AheevaCCS/> · <https://www.g2.com/products/aheevaccs/reviews>
- **Statut : A CONFIRMER** (verifier offre, langues, deploiement et modalites partenaire directement aupres d'Aheeva).

### Autres solutions de centre de contact
- Les grands acteurs du cloud (Genesys, Five9, Talkdesk...) proposent surtout des **programmes partenaires**, rarement une affiliation payee en PayPal : hors modele PayPal pour l'instant.
- Pistes deja presentes sur le site et reutilisables : 3CX (telephonie/centre d'appel), Zoho Desk et LiveAgent (support avec fonctions d'appel).

## Rubrique Telecoms & infrastructure (ajout verifie le 2026-12-01)

Ce silo vise surtout le **trafic et l'autorite** (sujets tres recherches) : la monetisation par affiliation PayPal y est faible, car la plupart de ces acteurs fonctionnent en **compte direct, partenaire ou revendeur**. Pistes de revenus : programmes partenaires, generation de leads, ou produits avec affiliation reelle a verifier.

| Acteur | Categorie | Affiliation PayPal | Statut |
|--------|-----------|--------------------|--------|
| Telnyx | Trunk SIP / voix API | Non verifie (compte direct) | **A CONFIRMER** |
| Twilio | Trunk SIP / communications API | Pas d'affiliation classique (compte direct) | **A CONFIRMER** |
| Yealink | Materiel (telephones IP) | Vente via distributeurs (pas d'affiliation directe connue) | **A CONFIRMER** |
| Grandstream | Materiel (telephones IP, passerelles) | Vente via distributeurs | **A CONFIRMER** |

- Sources (2026-12-01) : <https://telnyx.com/products/sip-trunking> · <https://www.twilio.com/sip-trunking> · <https://www.yealink.com/> · <https://www.grandstream.com/> · annuaire trunks 3CX <https://www.3cx.com/sip-trunk/>
- **Operateurs locaux** (Orange/Sonatel, MTN, Maroc Telecom, Vodacom, Safaricom, etc.) : pas d'affiliation ; cites a titre informatif uniquement.

## Rubrique ExahTech (Aheeva + BullTech) — A TRAITER AVEC TRANSPARENCE

> **Conflit d'interet declare :** l'editeur du site (Papi / SENIT Services) est lie a **ExahTech**. Toute mise en avant d'ExahTech/Aheeva/BullTech sur le site DOIT s'accompagner d'une **mention de transparence** (« l'editeur de ce site est lie a ExahTech »), sous peine de tromper le lecteur et de nuire a la credibilite du site. Presentation **mesuree** et fondee **uniquement sur des informations publiques** (pas d'info interne, regle n°6).

- **Public et verifiable (2026-12-01) :** registre federal canadien — « ExahTech Inc. », ancien nom « Aheeva Technologie Inc. » (<https://opengovca.com/corporation/4516125>) ; annonces LinkedIn officielles « Aheeva and BullTech are now one company: ExAhTech ». Pas de communique de presse formel trouve : rester prudent et attribuer aux sources.
- **A faire :** ajouter une page/section ExahTech avec mention de transparence, apres validation de la formulation par Papi. Ne rien publier qui ne soit pas public.

## Prochaines actions pour Papi (resume)
1. **PayPal Senegal** : confirmer reception + retrait reel (point bloquant ci-dessus). Prevoir Payoneer/Wise en secours.
2. Creer les comptes affilies **toi-meme** (le brief l'exige) : commencer par **Namecheap/Impact** (seuil 10 USD, le plus accessible) et **Hostinger**.
3. Pour chaque programme accepte, noter l'identifiant de tracking et **remplacer l'URL** correspondante dans `src/data/affiliates.ts`, puis repasser son statut a « confirme » ici.
4. Reconfirmer seuils et conditions au moment de la candidature (les chiffres ci-dessus datent du 2026-11-30 et evoluent).
