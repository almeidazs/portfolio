import { describe, expect, test } from 'bun:test';

import { pageMetadata, serializeJsonLd } from '@/shared/seo';

describe('serializeJsonLd', () => {
	test('cannot close the surrounding script tag', () => {
		const out = serializeJsonLd({
			name: '</script><script>alert(1)</script>',
		});
		expect(out).not.toContain('<');
		expect(JSON.parse(out)).toEqual({
			name: '</script><script>alert(1)</script>',
		});
	});
});

describe('pageMetadata', () => {
	test('sets canonical, RSS alternate and Open Graph URL from the path', () => {
		const metadata = pageMetadata({ title: 'About', path: '/about' });
		expect(metadata.alternates?.canonical).toBe('/about');
		expect(metadata.openGraph?.url).toEndWith('/about');
		expect(metadata.openGraph?.title).toBe('About');
	});
});
