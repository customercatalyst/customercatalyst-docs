// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

/** One sidebar group per section folder; page order comes from each page's `sidebar.order`. */
const section = (label, directory, collapsed = false) => ({
	label,
	collapsed,
	items: [{ autogenerate: { directory } }],
});

export default defineConfig({
	site: 'https://help.customercatalyst.io',
	// Customer Journey became the Board view of Customers in the app.
	redirects: {
		'/customers/customer-journey/': '/customers/customer-board/',
	},
	integrations: [
		starlight({
			title: 'CustomerCatalyst Help',
			logo: {
				light: './src/assets/brand/logo-on-light.png',
				dark: './src/assets/brand/logo-on-dark.png',
				alt: 'CustomerCatalyst',
				replacesTitle: true,
			},
			favicon: '/favicon.png',
			head: [
				{ tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '32x32' } },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
				{ tag: 'link', attrs: { rel: 'preload', href: '/fonts/inter-latin-400-normal.woff2', as: 'font', type: 'font/woff2', crossorigin: '' } },
				{ tag: 'link', attrs: { rel: 'preload', href: '/fonts/inter-latin-500-normal.woff2', as: 'font', type: 'font/woff2', crossorigin: '' } },
				{ tag: 'link', attrs: { rel: 'preload', href: '/fonts/inter-latin-600-normal.woff2', as: 'font', type: 'font/woff2', crossorigin: '' } },
			],
			lastUpdated: true,
			customCss: [
				'./src/styles/fonts.css',
				'./src/styles/custom.css',
			],
			expressiveCode: {
				themes: ['github-dark-default', 'github-light'],
				styleOverrides: {
					borderRadius: '10px',
					borderColor: 'var(--sl-color-hairline)',
					codeFontSize: '0.8125rem',
					codeLineHeight: '1.7',
					uiFontSize: '0.75rem',
					frames: {
						shadowColor: 'transparent',
						frameBoxShadowCssValue: 'none',
					},
				},
			},
			components: {
				SiteTitle: './src/components/SiteTitle.astro',
				Sidebar: './src/components/Sidebar.astro',
				ThemeSelect: './src/components/ThemeToggle.astro',
				Search: './src/components/Search.astro',
				PageTitle: './src/components/PageTitle.astro',
				Hero: './src/components/Hero.astro',
				Pagination: './src/components/Pagination.astro',
			},
			routeMiddleware: './src/routeData.ts',
			sidebar: [
				section('Getting started', 'getting-started'),
				section('Customers', 'customers'),
				section('Health scores', 'health-scores'),
				// Projects, Spaces, Support, Surveys follow the app's sidebar order.
				section('Projects', 'projects'),
				section('Spaces', 'spaces'),
				section('Support', 'support'),
				section('Surveys', 'surveys'),
				section('Customer portal', 'customer-portal'),
				section('Integrations', 'integrations'),
				section('Settings', 'settings'),
				section('Developers', 'developers', true),
				{ label: 'Troubleshooting', link: '/troubleshooting/' },
			],
		}),
	],
});
