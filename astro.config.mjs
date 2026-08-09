import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export const locales = {
	root: { label: 'English', lang: 'en' },
	de: { label: 'Deutsch', lang: 'de' },
/*	es: { label: 'Español', lang: 'es' },
	ja: { label: '日本語', lang: 'ja' },*/
	fr: { label: 'Français', lang: 'fr' },
/*  it: { label: 'Italiano', lang: 'it' },
	id: { label: 'Bahasa Indonesia', lang: 'id' },
	'zh-cn': { label: '简体中文', lang: 'zh-CN' },
	'pt-br': { label: 'Português do Brasil', lang: 'pt-BR' },
	'pt-pt': { label: 'Português', lang: 'pt-PT' },
	ko: { label: '한국어', lang: 'ko' },
	tr: { label: 'Türkçe', lang: 'tr' },
	ru: { label: 'Русский', lang: 'ru' },
	hi: { label: 'हिंदी', lang: 'hi' },
	da: { label: 'Dansk', lang: 'da' },
	uk: { label: 'Українська', lang: 'uk' },
	fa: { label: 'فارسی', lang: 'fa', dir: 'rtl' },*/
};

export default defineConfig({
  site: 'https://Valouxx.github.io',
  base: '/poc_docEnLigne',
  integrations: [
    starlight({
      title: {
        en: 'Online documentation',
        fr: 'Documentation en ligne',
      },
      description: 'Documentation statique basée sur Markdown, Astro et Starlight.',
      locales,
      sidebar: [
        {
          label: 'Start here',
					translations: {
						de: 'Beginne hier',
						es: 'Comienza aqui',
						ja: 'ここからはじめる',
						fr: 'Commencez ici',
						it: 'Inizia qui',
						id: 'Mulai dari sini',
						'zh-CN': '从这里开始',
						'pt-BR': 'Comece Aqui',
						'pt-PT': 'Comece Aqui',
						ko: '시작 안내',
						tr: 'Buradan Başlayın',
						ru: 'Первые шаги',
						hi: 'यहाँ से शुरू करे',
						uk: 'Почніть звідси',
						fa: 'از اینجا آغاز کنید',
					},
          items: [{ autogenerate: { directory: '/guides' } }],
        },
        {
          label: 'Testing',
          translations: {
						fr: 'Test',
					},
          items: [
            {
              slug: 'doss/dosstest',
            },
            {
              label: 'Recipes',
              translations: {
                fr: 'Recettes',
              },
              items: [
                {
                  autogenerate: {
                    directory: 'doss/recettes',
                  },
                },
              ],
            },
            {
              label: 'Models',
              translations: {
                fr: 'Modèles',
              },
              items: [
                {
                  autogenerate: {
                    directory: 'doss/modèles',
                  },
                },
              ],
            },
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
