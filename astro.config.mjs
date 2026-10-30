// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://help.customercatalyst.io',
	integrations: [
		starlight({
			title: 'CustomerCatalyst Help',
			logo: { src: './src/assets/logo.svg', alt: 'CustomerCatalyst' },
			favicon: '/favicon.svg',
			customCss: ['@fontsource/inter/400.css', '@fontsource/inter/500.css', '@fontsource/inter/600.css', './src/styles/custom.css'],
			sidebar: [
				{ label: 'Home', link: '/' },
				{ label: 'Getting started', link: '/getting-started/' },
				{
					label: 'Messenger',
					items: [
						{ label: 'Set up Messenger', link: '/messenger/set-up/' },
						{ label: 'Appearance', link: '/messenger/appearance/' },
						{ label: 'Texts', link: '/messenger/texts/' },
						{ label: 'Add it to your site', link: '/messenger/add-to-your-site/' },
						{ label: 'Open from your own button', link: '/messenger/open-from-your-button/' },
						{ label: 'Conversations and replies', link: '/messenger/conversations/' },
						{ label: 'What visitors see', link: '/messenger/privacy/' },
					],
				},
				{
					label: 'Support form',
					items: [
						{ label: 'Add the form to your site', link: '/support-form/add-to-your-site/' },
						{ label: 'Topics, fields and files', link: '/support-form/topics-and-fields/' },
						{ label: 'After sending', link: '/support-form/after-sending/' },
					],
				},
				{ label: 'API keys and allowed sites', link: '/api-keys/' },
				{ label: 'Ticket rules', link: '/ticket-rules/' },
				{ label: 'Troubleshooting', link: '/troubleshooting/' },
				{
					label: 'Developers',
					items: [
						{ label: 'Embed reference', link: '/developers/embed-reference/' },
						{ label: 'JavaScript API', link: '/developers/javascript-api/' },
						{ label: 'Content Security Policy', link: '/developers/content-security-policy/' },
						{ label: 'Metrics API', link: '/developers/metrics-api/' },
					],
				},
			],
		}),
	],
});
