import { describe, expect, test } from 'bun:test';

import { projectHref, projectSchema } from '@/features/projects';
import type { Project } from '@/types/project';

describe('projectSchema', () => {
	test('applies defaults', () => {
		const project = projectSchema.parse({
			slug: 'portfolio',
			name: 'Portfolio',
			summary: 'This site.',
			year: 2026,
			role: 'Author',
			status: 'Open source',
		});
		expect(project.featured).toBe(false);
		expect(project.links).toEqual({});
		expect(project.stack).toEqual([]);
	});

	test('rejects slugs that are not kebab-case', () => {
		expect(
			projectSchema.safeParse({
				slug: 'My Project',
				name: 'x',
				summary: 'x',
				year: 2026,
			}).success
		).toBe(false);
	});
});

describe('projectHref', () => {
	const base: Project = {
		slug: 'x',
		name: 'X',
		summary: 'x',
		year: 2026,
		role: 'Author',
		status: 'Open source',
		stack: [],
		links: {},
		featured: false,
		hasCaseStudy: false,
	};

	test('prefers the case study page', () => {
		expect(
			projectHref({
				...base,
				hasCaseStudy: true,
				links: { live: 'https://x.dev' },
			})
		).toEqual({ href: '/projects/x', external: false });
	});

	test('falls back to the live site, then the source', () => {
		expect(
			projectHref({ ...base, links: { repo: 'https://github.com/x' } })
		).toEqual({
			href: 'https://github.com/x',
			external: true,
		});
	});

	test('returns nothing when there is nowhere to go', () => {
		expect(projectHref(base)).toBeUndefined();
	});
});
