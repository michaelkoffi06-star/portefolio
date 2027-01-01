// @ts-check
import { defineConfig, envField, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  // Adresse publique : sert aux liens complets (sitemap, aperçus de partage).
  site: 'https://kmichael.educonnect-ci.org',
  integrations: [sitemap()],
  // Les pages restent statiques ; Vercel exécute seulement /api/contact.
  adapter: vercel(),
  // Variables secrètes : lues par le serveur, jamais envoyées au navigateur.
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret' }),
      CONTACT_TO_EMAIL: envField.string({ context: 'server', access: 'secret' }),
    },
  },
  // Astro télécharge ces polices et les sert depuis ton site :
  // le navigateur du visiteur ne contacte pas Google.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Bricolage Grotesque',
      cssVariable: '--police-titre',
      weights: ['700 800'],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.google(),
      name: 'Instrument Sans',
      cssVariable: '--police-texte',
      weights: ['400 600'],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--police-code',
      weights: ['400 500'],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
