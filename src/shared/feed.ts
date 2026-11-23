import type { FeedInput, FeedItem } from '@/types/feed';

const escapeXml = (value: string): string =>
	value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');

const renderItem = (item: FeedItem): string =>
	[
		'<item>',
		`<title>${escapeXml(item.title)}</title>`,
		`<link>${escapeXml(item.url)}</link>`,
		`<guid isPermaLink="true">${escapeXml(item.url)}</guid>`,
		`<description>${escapeXml(item.description)}</description>`,
		`<pubDate>${item.publishedAt.toUTCString()}</pubDate>`,
		'</item>',
	].join('');

/** Build an RSS 2.0 document. */
export const buildRssFeed = ({
	title,
	description,
	siteUrl,
	feedUrl,
	items,
}: FeedInput): string =>
	[
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
		'<channel>',
		`<title>${escapeXml(title)}</title>`,
		`<link>${escapeXml(siteUrl)}</link>`,
		`<description>${escapeXml(description)}</description>`,
		'<language>en</language>',
		`<atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml"/>`,
		...items.map(renderItem),
		'</channel>',
		'</rss>',
	].join('');
