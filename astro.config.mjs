// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

/** One sidebar group per section folder; page order comes from each page's `sidebar.order`. */
const section = (label, nb, directory, collapsed = false) => ({
	label,
	translations: { nb },
	collapsed,
	items: [{ autogenerate: { directory } }],
});

export default defineConfig({
	site: 'https://help.customercatalyst.io',
	// Customer Journey became the Board view of Customers in the app.
	redirects: {
		'/customers/customer-journey/': '/customers/customer-board/',
		'/nb/customers/customer-journey/': '/nb/customers/customer-board/',
	},
	integrations: [
		starlight({
			title: { en: 'CustomerCatalyst Help', nb: 'CustomerCatalyst Hjelp' },
			// English stays at the root URLs; Norwegian pages live in src/content/docs/nb/ and
			// untranslated ones fall back to the English page.
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				nb: { label: 'Norsk (bokmål)', lang: 'nb' },
			},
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
				section('Getting started', 'Kom i gang', 'getting-started'),
				section('Customers', 'Kunder', 'customers'),
				section('Health scores', 'Helsescore', 'health-scores'),
				// Projects, Spaces, Support, Surveys follow the app's sidebar order.
				section('Projects', 'Prosjekter', 'projects'),
				section('Spaces', 'Spaces', 'spaces'),
				section('Support', 'Kundestøtte', 'support'),
				section('Surveys', 'Undersøkelser', 'surveys'),
				section('Customer portal', 'Kundeportal', 'customer-portal'),
				section('Integrations', 'Integrasjoner', 'integrations'),
				section('Settings', 'Innstillinger', 'settings'),
				section('Developers', 'Utviklere', 'developers', true),
				{ label: 'Troubleshooting', translations: { nb: 'Feilsøking' }, slug: 'troubleshooting' },
			],
		}),
	],
});
