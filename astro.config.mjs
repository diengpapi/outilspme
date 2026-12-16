// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// Source UNIQUE des correspondances FR<->EN (meme mapping que les hreflang HTML de C-1).
import { counterpartSlug } from './src/i18n/article-pairs';
// Prestations SENIT (pour annoter le hreflang des pages /services/ dans le sitemap).
import { SERVICES } from './src/data/services';

// Domaine de production (aussi present dans src/consts.ts et public/robots.txt).
const SITE_URL = 'https://www.outilspme.net';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Exclut du sitemap : la racine (redirige vers /fr/), les redirections
      // affiliees (/go/) et les pages noindex (legales).
      filter: (page) => {
        const { pathname } = new URL(page);
        if (pathname === '/') return false;
        if (pathname.startsWith('/go/')) return false;
        if (pathname.includes('/mentions-legales')) return false;
        if (pathname.includes('/politique-de-confidentialite')) return false;
        return true;
      },
      // Annotations hreflang du sitemap pour les 36 paires d'articles FR/EN.
      // On reutilise counterpartSlug() (src/i18n/article-pairs.ts) : aucune seconde liste.
      // Les articles orphelins et les pages accueil/categories restent inchanges.
      serialize(item) {
        const { pathname } = new URL(item.url);
        const parts = pathname.split('/').filter(Boolean); // [lang, category, slug] pour un article

        // Pages Services (hub + detail) : hreflang FR/EN propre, sans toucher
        // aux articles ni aux autres pages (parts[1] === 'services' uniquement ici).
        if (parts[1] === 'services') {
          if (parts.length === 2) {
            // Hub /<lang>/services/ (meme slug entre langues).
            item.links = [
              { lang: 'fr', url: `${SITE_URL}/fr/services/` },
              { lang: 'en', url: `${SITE_URL}/en/services/` },
              { lang: 'x-default', url: `${SITE_URL}/fr/services/` },
            ];
          } else if (parts.length === 3) {
            // Page detail : slugs potentiellement differents entre langues.
            const [lang, , slug] = parts;
            const svc = SERVICES.find((s) => s.slug[lang] === slug);
            if (svc) {
              const frUrl = `${SITE_URL}/fr/services/${svc.slug.fr}/`;
              const enUrl = `${SITE_URL}/en/services/${svc.slug.en}/`;
              item.links = [
                { lang: 'fr', url: frUrl },
                { lang: 'en', url: enUrl },
                { lang: 'x-default', url: frUrl },
              ];
            }
          }
          return item;
        }

        if (parts.length === 3) {
          const [lang, category, slug] = parts;
          if (lang === 'fr' || lang === 'en') {
            const other = counterpartSlug(lang, slug);
            if (other) {
              const frSlug = lang === 'fr' ? slug : other;
              const enSlug = lang === 'en' ? slug : other;
              const frUrl = `${SITE_URL}/fr/${category}/${frSlug}/`;
              const enUrl = `${SITE_URL}/en/${category}/${enSlug}/`;
              item.links = [
                { lang: 'fr', url: frUrl },
                { lang: 'en', url: enUrl },
                { lang: 'x-default', url: frUrl },
              ];
            }
          }
        }
        return item;
      },
    }),
  ],
  build: {
    format: 'directory',
  },
});
