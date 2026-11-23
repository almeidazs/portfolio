import { z } from 'zod';

import type { ProjectData } from '@/types/project';

export const projectSchema = z.object({
	slug: z.string().regex(/^[a-z0-9-]+$/u, 'Use kebab-case slugs'),
	name: z.string().min(1),
	summary: z.string().min(1),
	year: z.number().int(),
	role: z.string().min(1),
	status: z.enum(['Open source', 'Sold']),
	stack: z.array(z.string()).default([]),
	links: z
		.object({
			live: z.url().optional(),
			repo: z.url().optional(),
		})
		.default({}),
	featured: z.boolean().default(false),
	experience: z.string().optional(),
	stars: z
		.object({
			repo: z.string().regex(/^[\w.-]+\/[\w.-]+$/u, 'Use owner/name'),
			fallback: z.number().int().nonnegative(),
		})
		.optional(),
}) satisfies z.ZodType<ProjectData>;
