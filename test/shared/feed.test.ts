import { describe, expect, test } from 'bun:test';

import { buildRssFeed } from '@/shared/feed';

describe('buildRssFeed', () => {
	const xml = buildRssFeed({
		title: 'Tom & Jerry <blog>',
		description: 'desc',
		siteUrl: 'https://example.com',
		feedUrl: 'https://example.com/feed.xml',
		items: [
			{
				title: 'A "quoted" post',
				description: 'd',
				url: 'https://example.com/blog/a',
				publishedAt: new Date('2026-11-22T00:00:00Z'),
			},
		],
	});

	test('escapes XML special characters', () => {
		expect(xml).toContain('Tom &amp; Jerry &lt;blog&gt;');
		expect(xml).toContain('A &quot;quoted&quot; post');
	});

	test('renders items with RFC 822 dates', () => {
		expect(xml).toContain(
			'<pubDate>Sun, 22 Nov 2026 00:00:00 GMT</pubDate>'
		);
		expect(xml).toContain(
			'<guid isPermaLink="true">https://example.com/blog/a</guid>'
		);
	});
});
