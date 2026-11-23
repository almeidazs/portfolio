import { z } from 'zod';

import type { Company } from '@/types/experience';

const yearMonth = z.string().regex(/^\d{4}-\d{2}$/u, 'Use YYYY-MM');

export const companySchema = z.object({
	slug: z.string().regex(/^[a-z0-9-]+$/u, 'Use kebab-case slugs'),
	company: z.string().min(1),
	href: z.url().optional(),
	role: z.string().min(1),
	start: yearMonth,
	end: yearMonth.optional(),
	location: z.string().optional(),
	summary: z.string().min(1),
	chapters: z
		.array(
			z.object({
				at: yearMonth.optional(),
				title: z.string().min(1),
				description: z.string().min(1),
				tech: z.array(z.string()).default([]),
			})
		)
		.default([]),
}) satisfies z.ZodType<Company>;
