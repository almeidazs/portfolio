import 'server-only';
import type { UIMessage } from 'ai';
import { z } from 'zod';

import { ASK_LIMITS } from '@/shared/ask';
import { parseReply } from '@/shared/reply';
import { site } from '@/shared/site';
import type { AskErrorCode } from '@/types/ask';

const messagesSchema = z.object({
	messages: z
		.array(
			z.object({
				id: z.string().max(100),
				role: z.enum(['user', 'assistant']),
				parts: z
					.array(
						z.object({
							type: z.string(),
							text: z.string().optional(),
						})
					)
					.max(20),
			})
		)
		.min(1)
		// One past the turn limit, so it surfaces as `turn_limit`, not a bad request.
		.max(ASK_LIMITS.turns * 2 + 1),
});

const textOf = (message: { parts: { type: string; text?: string }[] }) =>
	message.parts
		.map((part) => (part.type === 'text' ? (part.text ?? '') : ''))
		.join('');

/** Validates the chat body and the limits that depend on it. */
export const parseAskBody = (
	body: unknown
): { ok: true; messages: UIMessage[] } | { ok: false; code: AskErrorCode } => {
	const result = messagesSchema.safeParse(body);
	if (!result.success) {
		return { ok: false, code: 'bad_request' };
	}
	const { messages } = result.data;
	const questions = messages.filter((message) => message.role === 'user');
	const last = messages.at(-1);
	if (last?.role !== 'user') {
		return { ok: false, code: 'bad_request' };
	}
	if (questions.length > ASK_LIMITS.turns) {
		return { ok: false, code: 'turn_limit' };
	}
	// An earlier reply comes back from the client, so it is not trusted to be
	// the size a reply can be: a forged one would inflate every prompt.
	if (
		messages.some(
			(message) =>
				message.role === 'assistant' &&
				textOf(message).length > ASK_LIMITS.replyLength
		)
	) {
		return { ok: false, code: 'bad_request' };
	}
	if (
		questions.some(
			(message) => textOf(message).length > ASK_LIMITS.questionLength
		)
	) {
		return { ok: false, code: 'too_long' };
	}
	// Only text parts go to the model, whatever the client sent. An earlier
	// reply goes back as its answer alone, not as the JSON it was sent in.
	const clean = messages.map((message) => ({
		id: message.id,
		role: message.role,
		parts: [
			{
				type: 'text' as const,
				text:
					message.role === 'assistant'
						? parseReply(textOf(message)).answer
						: textOf(message),
			},
		],
	}));
	return { ok: true, messages: clean };
};

/** No Origin header (same-origin GET-like requests) passes; a malformed one fails. */
const isSameOrigin = (origin: string | null, host: string): boolean => {
	if (!origin) {
		return true;
	}
	try {
		return new URL(origin).host === host;
	} catch {
		return false;
	}
};

/**
 * Paid calls only answer from this site: same origin, and in production only
 * on the real domain (not the *.vercel.app alias). Previews and local
 * development are allowed for testing.
 */
export const isAllowedOrigin = (request: Request): boolean => {
	const host = request.headers.get('host') ?? '';
	const origin = request.headers.get('origin');
	if (!isSameOrigin(origin, host)) {
		return false;
	}
	if (process.env.VERCEL_ENV === 'production') {
		const siteHost = new URL(site.url).host;
		return host === siteHost || host === `www.${siteHost}`;
	}
	return true;
};

/** The client IP as Vercel reports it; one shared key when running locally. */
export const clientKey = (request: Request): string =>
	request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
