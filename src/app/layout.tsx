import type { Metadata, Viewport } from 'next';

import { HeadScript } from '@/components/head-script';
import { SiteFooter } from '@/components/layout/site-footer';
import { JsonLd } from '@/components/seo/json-ld';
import { THEME_COLOR } from '@/shared/head-script';
import { pageMetadata, personJsonLd } from '@/shared/seo';
import { site } from '@/shared/site';
import { cn } from '@/shared/utils';
import { geistMono, geistSans } from '@/styles/fonts';

import '@/styles/globals.css';

export const metadata: Metadata = {
	...pageMetadata({ path: '/' }),
	metadataBase: new URL(site.url),
	title: { default: site.title, template: `%s · ${site.name}` },
	authors: [{ name: site.author.name, url: site.url }],
	creator: site.author.name,
};

export const viewport: Viewport = {
	colorScheme: 'dark',
	themeColor: THEME_COLOR,
};

const RootLayout = ({ children }: LayoutProps<'/'>) => (
	<html
		className={cn(geistSans.variable, geistMono.variable)}
		lang="en"
		// The head script adds `.js` before hydration.
		suppressHydrationWarning
	>
		<head>
			<HeadScript />
		</head>
		<body className="min-h-dvh">
			<a
				className="bg-fill-1 text-strong sr-only rounded-md px-3 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
				href="#content"
			>
				Skip to content
			</a>
			<div className="max-w-column mx-auto flex min-h-dvh w-full flex-col px-6">
				<main className="flex-1" id="content">
					{children}
				</main>
				<SiteFooter />
			</div>
			<JsonLd data={personJsonLd()} />
		</body>
	</html>
);

export default RootLayout;
