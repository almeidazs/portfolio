import { describe, expect, test } from 'bun:test';

import {
	groupByYear,
	sortPosts,
	visiblePosts,
} from '@/features/blog/lib/collection';
import type { Post } from '@/types/blog';

const post = (slug: string, publishedAt: string, draft = false): Post => ({
	slug,
	title: slug,
	description: slug,
	publishedAt: new Date(publishedAt),
	draft,
	tags: [],
});

describe('sortPosts', () => {
	test('orders newest first without mutating the input', () => {
		const input = [post('old', '2024-01-01'), post('new', '2026-01-01')];
		expect(sortPosts(input).map((p) => p.slug)).toEqual(['new', 'old']);
		expect(input[0]?.slug).toBe('old');
	});
});

describe('visiblePosts', () => {
	const posts = [
		post('published', '2025-01-01'),
		post('draft', '2026-01-01', true),
	];

	test('hides drafts when they are not allowed', () => {
		expect(
			visiblePosts(posts, { includeDrafts: false }).map((p) => p.slug)
		).toEqual(['published']);
	});

	test('keeps drafts when they are allowed', () => {
		expect(visiblePosts(posts, { includeDrafts: true })).toHaveLength(2);
	});
});

describe('groupByYear', () => {
	test('groups newest year first, keeping newest-first order inside', () => {
		const groups = groupByYear([
			post('a', '2025-03-01'),
			post('b', '2026-01-01'),
			post('c', '2026-06-01'),
		]);
		expect(groups.map((group) => group.year)).toEqual([2026, 2025]);
		expect(groups[0]?.posts.map((p) => p.slug)).toEqual(['c', 'b']);
	});
});
