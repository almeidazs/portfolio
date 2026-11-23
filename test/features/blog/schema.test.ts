import { describe, expect, test } from 'bun:test';

import { postMetadataSchema } from '@/features/blog';

describe('postMetadataSchema', () => {
	test('coerces dates and applies defaults', () => {
		const parsed = postMetadataSchema.parse({
			title: 'Hello',
			description: 'World',
			publishedAt: '2026-11-22',
		});
		expect(parsed.publishedAt).toBeInstanceOf(Date);
		expect(parsed.draft).toBe(false);
		expect(parsed.tags).toEqual([]);
	});

	test('rejects posts without a title', () => {
		expect(
			postMetadataSchema.safeParse({
				description: 'x',
				publishedAt: '2026-11-22',
			}).success
		).toBe(false);
	});
});
