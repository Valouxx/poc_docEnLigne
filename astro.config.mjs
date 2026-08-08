import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://Valouxx.github.io',
  base: '/poc_docEnLigne',
  integrations: [
    starlight({
      title: 'Documentation en ligne',
      description: 'Documentation statique basée sur Markdown, Astro et Starlight.',
      defaultLocale: 'fr',
      locales: {
        root: {
          label: 'Français',
          lang: 'fr',
        },
      },
      sidebar: [
        {
          label: 'Démarrage',
          items: [
            { label: 'Bienvenue', slug: 'index' },
            { label: 'Installation', slug: 'guides/installation' },
          ],
        },
        {
          label: 'Documentation',
          items: [
            { label: 'Écrire en Markdown', slug: 'guides/markdown' },
          ],
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/Valouxx/poc_docEnLigne/edit/main/',
      },
      social: [
      {
        icon: 'github',
        label: 'GitHub',
        href: 'https://github.com/Valouxx/poc_docEnLigne',
      },
    ],
    }),
  ],
});
