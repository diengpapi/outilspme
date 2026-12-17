import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Langue du contenu. Phase 1 : tous les articles sont en 'fr'.
    lang: z.enum(['fr', 'en']).default('fr'),
    category: z.enum([
      'telephonie',
      'helpdesk',
      'hebergement',
      'formations',
      'marketing',
      'securite',
      'centres-contact',
      'telecoms',
      'pays',
    ]),
    type: z.enum(['comparatif', 'guide']),
    keyword: z.string(),
    intent: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // Semantique : l'article participe a un parcours d'affiliation (lien /go/ propre
    // OU renvoi direct vers un contenu affilie). Ne pilote PLUS l'affichage de la
    // divulgation (cf. showAffiliateDisclosure et la detection /go/ dans [slug].astro).
    hasAffiliate: z.boolean().default(true),
    // Force l'affichage de la mention de divulgation sur une page funnel-only
    // (sans lien /go/ propre). La divulgation s'affiche si l'article contient un
    // lien /go/ OU si ce drapeau vaut true.
    showAffiliateDisclosure: z.boolean().default(false),
    faq: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .default([]),
    sources: z
      .array(z.object({ label: z.string(), url: z.string() }))
      .default([]),
    // Slugs d'articles lies (maillage interne).
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // Statut de recherche (transparence E-E-A-T) :
    //   'analyse' = etudie sur documentation publique (defaut) ; 'teste' = teste en conditions reelles ; 'non-verifie'.
    reviewStatus: z.enum(['teste', 'analyse', 'non-verifie']).default('analyse'),
    // Date de derniere verification des informations (sinon on utilise updatedDate ou pubDate).
    verifiedDate: z.coerce.date().optional(),
    // Affiche une mention de transparence (methode : informations publiques, sans note inventee).
    exahtechDisclosure: z.boolean().default(false),
    // Illustration d'en-tete optionnelle (chemin public, ex. /img/illustrations/helpdesk.svg).
    image: z.string().optional(),
  }),
});

export const collections = { articles };
