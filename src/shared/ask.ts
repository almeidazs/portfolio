import type { AskErrorCode, Suggestion } from '@/types/ask';

/** Model id from the AI Gateway catalogue; overridable per environment. */
export const ASK_MODEL =
	process.env.AI_GATEWAY_MODEL ?? 'google/gemini-2.5-flash-lite';

export const ASK_LIMITS = {
	/** Characters per question. */
	questionLength: 500,
	/** Show the counter from here on. */
	counterFrom: 400,
	/** Questions per conversation before suggesting email. */
	turns: 6,
	/** Questions per IP per window. */
	perIp: 10,
	windowMs: 60 * 60 * 1000,
	// The JSON reply (timeline, sources, follow-ups) weighs more than the text.
	maxOutputTokens: 900,
	/** Characters of an earlier reply the client may send back (the JSON a reply can be). */
	replyLength: 6000,
} as const;

/**
 * Replies are cached across visitors: the same question, in the same
 * conversation, on the same day and with the same knowledge gets the same
 * answer without a model call. The key carries all of that, so changing the
 * content, the prompt or the model starts a fresh cache by itself.
 */
export const ASK_CACHE = {
	/** Bump to discard every stored reply (a new reply shape, say). */
	version: 1,
	/** Namespaced: on Hobby, every project in the team shares one cache. */
	namespace: 'almeidazs:ask:reply',
	tag: 'ask-reply',
	ttlSeconds: 24 * 60 * 60,
	/** The cache is an optimisation: past this, a read or write is skipped. */
	timeoutMs: 400,
	/** Longest a request waits for an identical one that is generating. */
	flightTimeoutMs: 25_000,
	/** Pause between replayed pieces, so a cached reply still types out. */
	replayDelayMs: 6,
	replayPieceLength: 32,
} as const;

export const askSuggestions: readonly Suggestion[] = [
	{
		label: "what I'm building",
		question: 'What are you building right now?',
	},
	{
		label: "where I've worked",
		question: 'Where have you worked, and what did you build there?',
	},
	{
		label: 'my projects',
		question: 'Which of your projects are you proudest of, and why?',
	},
	{ label: 'my writing', question: 'What have you written about?' },
	{
		label: 'where to find me',
		question: "What's the best way to reach you?",
	},
];

const codes: readonly AskErrorCode[] = [
	'bad_request',
	'blocked',
	'rate_limited',
	'too_long',
	'turn_limit',
	'unavailable',
];

/** Turns an error from the chat transport into one of our codes. */
export const toAskErrorCode = (message: string | undefined): AskErrorCode => {
	const code = message?.trim();
	return codes.find((known) => known === code) ?? 'unavailable';
};
