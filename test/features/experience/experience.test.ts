import { describe, expect, test } from 'bun:test';

import { experience } from '@content/experience';

import { chapterAnchor, companySchema, slugify } from '@/features/experience';

describe('slugify', () => {
	test('turns titles into URL-safe anchors', () => {
		expect(
			slugify('Rock Flow, because spreadsheets are not a system')
		).toBe('rock-flow-because-spreadsheets-are-not-a-system');
		expect(slugify('Ação & reação')).toBe('acao-reacao');
	});
});

describe('experience content', () => {
	const companies = companySchema.array().parse(experience);

	test('is valid', () => {
		expect(companies.length).toBeGreaterThan(0);
	});

	test('every chapter anchor is unique, so deep links never collide', () => {
		const anchors = companies.flatMap((company) =>
			company.chapters.map((chapter) =>
				chapterAnchor(company.slug, chapter.title)
			)
		);
		expect(new Set(anchors).size).toBe(anchors.length);
	});
});
