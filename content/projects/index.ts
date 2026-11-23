import type { CaseStudyRegistry, ProjectInput } from '@/types/project';

// Newest first. Summaries are one line for lists; the story is in each MDX.
export const projects = [
	{
		slug: 'better-drizzle',
		name: 'better-drizzle',
		summary: 'A type-safe repository layer for Drizzle ORM.',
		year: 2026,
		role: 'Author',
		status: 'Open source',
		stack: ['TypeScript', 'Drizzle ORM', 'PostgreSQL', 'Type inference'],
		links: {
			live: 'https://better-drizzle.com',
			repo: 'https://github.com/almeidazs/better-drizzle',
		},
		featured: true,
		stars: { repo: 'almeidazs/better-drizzle', fallback: 376 },
	},
	{
		slug: 'rewrite',
		name: 'Rewrite',
		summary: 'SMS infrastructure I co-founded as CTO. Sold four months in.',
		year: 2026,
		role: 'Co-founder & CTO',
		status: 'Sold',
		stack: [
			'TypeScript',
			'Bun',
			'NestJS',
			'Go',
			'PostgreSQL',
			'Drizzle ORM',
			'BullMQ',
			'Redis',
		],
		links: {
			live: 'https://rewritetoday.com',
			repo: 'https://github.com/rewritetoday',
		},
		featured: true,
		experience: 'rewrite',
	},
	{
		slug: 'abacatepay',
		name: 'AbacatePay',
		summary:
			'Payments for indie hackers. I made the first charge take minutes instead of a sprint.',
		year: 2026,
		role: 'Backend Engineer',
		status: 'Open source',
		stack: ['TypeScript', 'Go', 'Bun', 'Zod', 'ElysiaJS', 'MongoDB'],
		links: {
			live: 'https://abacatepay.com',
			repo: 'https://github.com/abacatepay',
		},
		experience: 'abacatepay',
	},
	{
		slug: 'serenity',
		name: 'Serenity',
		summary:
			'A Go linter fast enough that teams keep it in CI. I lead its development.',
		year: 2025,
		role: 'Author',
		status: 'Open source',
		stack: ['Go', 'AST analysis', 'CLI', 'GitHub Actions'],
		links: { repo: 'https://github.com/serenitysz' },
		featured: true,
	},
] satisfies ProjectInput[];

/** Case study pages, keyed by project slug. */
export const caseStudies = {
	'better-drizzle': () => import('./better-drizzle.mdx'),
	rewrite: () => import('./rewrite.mdx'),
	abacatepay: () => import('./abacatepay.mdx'),
	serenity: () => import('./serenity.mdx'),
} satisfies CaseStudyRegistry;
