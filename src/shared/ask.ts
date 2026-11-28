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
