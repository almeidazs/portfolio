import 'server-only';
import { createHash } from 'node:crypto';

import { getCache } from '@vercel/functions';

import { ASK_CACHE } from '@/shared/ask';
import type { ReplyCache, ReplyKeyInput, ReplyStore } from '@/types/ask';

import { textOf } from './messages';
import { replySchema } from './reply-schema';
import { within } from './within';

const sha256 = (text: string): string =>
	createHash('sha256').update(text).digest('hex');

/**
 * "What is your NAME?" and "  what is your name?! " are the same question.
 * Nothing else is folded away: "C#?" and "C++?", or "está" and "esta", are
 * different questions, and so is a question made only of symbols.
 */
const normalize = (text: string): string => {
	const spaced = text
		.normalize('NFKC')
		.toLowerCase()
		.replaceAll(/\s+/gu, ' ');
	const stripped = spaced.replace(/[\s.!?]+$/u, '').trim();
	return stripped || spaced.trim();
};

/**
 * The key of a request: the model, the full system prompt and the whole
 * conversation, questions and earlier answers alike. A follow-up chosen from
 * "Ask next" therefore hits too, while the same words after a different
 * earlier answer do not.
 */
export const replyCacheKey = ({
	model,
	system,
	messages,
}: ReplyKeyInput): string => {
	const turns = messages.map(
		(message) => `${message.role}:${normalize(textOf(message))}`
	);
	const digest = sha256(
		JSON.stringify([ASK_CACHE.version, model, system, turns])
	);

	return `${ASK_CACHE.namespace}:${digest}`;
};

/**
 * Only a reply that passes the same schema the model is held to is worth
 * keeping or replaying; anything else (a cut-off JSON, an empty answer, a
 * tampered entry) is treated as absent. The stored text is the schema's own
 * output, so its fields keep the order the client streams them in.
 */
const canonical = (text: string): string | undefined => {
	let value: unknown;

	try {
		value = JSON.parse(text);
	} catch {
		return undefined;
	}

	const parsed = replySchema.safeParse(value);

	return parsed.success && parsed.data.answer.trim()
		? JSON.stringify(parsed.data)
		: undefined;
};

/**
 * A cache outage, or a slow one, must never stop the assistant from
 * answering: every failure and every timeout is a miss.
 */
export const createReplyCache = (
	store: ReplyStore,
	{ timeoutMs = ASK_CACHE.timeoutMs }: { timeoutMs?: number } = {}
): ReplyCache => ({
	read: async (key) => {
		const value = await within(
			Promise.resolve()
				.then(() => store.get(key))
				.catch(() => null),
			timeoutMs,
			null
		);
		return typeof value === 'string' ? canonical(value) : undefined;
	},
	write: (key, reply) => {
		const valid = canonical(reply);
		if (!valid) {
			return Promise.resolve(false);
		}
		return within(
			Promise.resolve()
				.then(() =>
					store.set(key, valid, {
						ttl: ASK_CACHE.ttlSeconds,
						tags: [ASK_CACHE.tag],
					})
				)
				.then(() => true)
				.catch(() => false),
			timeoutMs,
			false
		);
	},
});

// `getCache` is resolved per call: it reads the request's Vercel context, and
// outside Vercel (local dev, tests) it falls back to an in-memory cache.
export const replyCache = createReplyCache({
	get: (key) => getCache().get(key),
	set: (key, value, options) => getCache().set(key, value, options),
});
