import 'server-only';
import { z } from 'zod';

import type { AskReply } from '@/types/ask';

/**
 * The shape of every reply. Field order matters: the model writes them in this
 * order, so the timeline streams in above the answer and the follow-ups
 * come last. The descriptions are what the model reads.
 */
export const replySchema = z.object({
	timeline: z
		.array(
			z.object({
				role: z
					.string()
					.describe('Job title, for example "Software Engineer".'),
				company: z.string(),
				href: z
					.string()
					.optional()
					.describe(
						'The company page on this site, such as /experience/rockfeller.'
					),
				period: z
					.string()
					.describe(
						'Years only, never months: "2026 - now" or "2024 - 2026".'
					),
				summary: z
					.string()
					.describe('At most twelve words, first person.'),
			})
		)
		.describe(
			'Roles in order, newest first. Fill it only when the question asks where I have worked or which roles I held and there are two or more; otherwise use an empty array.'
		),
	answer: z
		.string()
		.describe(
			'The reply text, in the first person. Paragraphs are separated by a blank line.'
		),
	next: z
		.array(z.string())
		.describe(
			'Exactly three short follow-up questions the visitor could ask next, written as the visitor. Pick topics the knowledge covers in depth (my work, projects, writing, background), never small talk. Never repeat an earlier question.'
		),
}) satisfies z.ZodType<AskReply>;
