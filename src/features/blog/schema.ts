import { z } from 'zod';

import type { PostMetadata } from '@/types/blog';

/** Validates `export const metadata` in `content/blog/<slug>/post.mdx`. */
export const postMetadataSchema = z.object({
	title: z.string().min(1),
	description: z.string().min(1),
	publishedAt: z.coerce.date(),
	updatedAt: z.coerce.date().optional(),
	draft: z.boolean().default(false),
	tags: z.array(z.string()).default([]),
}) satisfies z.ZodType<PostMetadata>;
