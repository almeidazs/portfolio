import type { Metadata } from 'next';

import type { JsonLdData, PageMetadataInput } from '@/types/seo';

import { absoluteUrl, site } from './site';

/**
 * Next replaces `openGraph` and `alternates` wholesale instead of merging
 * them with the parent layout, so every page builds the full set here.
 */
export const pageMetadata = ({
	title,
	description = site.description,
	path,
	openGraph,
}: PageMetadataInput): Metadata => ({
	title,
	description,
	alternates: {
		canonical: path,
		types: { 'application/rss+xml': absoluteUrl('/feed.xml') },
	},
	openGraph: {
		type: 'website',
		siteName: site.name,
		locale: site.locale,
		url: absoluteUrl(path),
		title: title ?? site.title,
		description,
		...openGraph,
	},
	twitter: {
		card: 'summary_large_image',
		creator: site.author.x,
		title: title ?? site.title,
		description,
	},
});

/** Serialise JSON-LD so it cannot close the surrounding script tag. */
export const serializeJsonLd = (data: JsonLdData): string =>
	JSON.stringify(data).replaceAll('<', '\\u003c');

export const personJsonLd = (): JsonLdData => ({
	'@context': 'https://schema.org',
	'@type': 'Person',
	name: site.author.name,
	url: site.url,
});
