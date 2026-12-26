import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';

// https://astro.build/config
export default defineConfig({
	site: 'https://antonsimanov.com',
	integrations: [mdx(), sitemap()],
	trailingSlash: 'ignore', // Options: 'always', 'never', or 'ignore'
	compressHTML: true,
	// Keep the remark/rehype markdown pipeline the posts were written against;
	// the v7 default (Sätteri) changes dash and quote typography and heading ids.
	markdown: {
		processor: unified(),
		// Code blocks carry a light and a dark colour; site.css picks one by scheme.
		shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false },
	},
});
