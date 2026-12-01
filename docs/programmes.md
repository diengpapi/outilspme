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

## Prochaines actions pour Papi (resume)
1. **PayPal Senegal** : confirmer reception + retrait reel (point bloquant ci-dessus). Prevoir Payoneer/Wise en secours.
2. Creer les comptes affilies **toi-meme** (le brief l'exige) : commencer par **Namecheap/Impact** (seuil 10 USD, le plus accessible) et **Hostinger**.
3. Pour chaque programme accepte, noter l'identifiant de tracking et **remplacer l'URL** correspondante dans `src/data/affiliates.ts`, puis repasser son statut a « confirme » ici.
4. Reconfirmer seuils et conditions au moment de la candidature (les chiffres ci-dessus datent du 2026-11-30 et evoluent).
