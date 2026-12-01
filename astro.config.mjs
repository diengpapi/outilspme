// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// L'URL de production (Cloudflare Pages pour l'instant).
// A remplacer par le vrai domaine apres l'achat (ici + src/consts.ts + public/robots.txt).
const SITE_URL = 'https://outilspme.pages.dev';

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
    }),
  ],
  build: {
    format: 'directory',
  },
});
