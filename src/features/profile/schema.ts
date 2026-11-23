import { z } from 'zod';

import type { Profile } from '@/types/profile';

const link = z.object({ label: z.string().min(1), href: z.url() });

export const profileSchema = z.object({
	name: z.string().min(1),
	handle: z.string().regex(/^[a-z0-9_.]+$/u, 'Handle without @'),
	role: z.string().min(1),
	company: link,
	email: z.email(),
	links: z.array(link).default([]),
	cv: z.string().startsWith('/').optional(),
}) satisfies z.ZodType<Profile>;
