// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// L'URL de production. A modifier apres l'achat du domaine (voir README + src/consts.ts).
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
    }),
  ],
  build: {
    format: 'directory',
  },
});
