import { describe, expect, test } from 'bun:test';

import { buildSystemPrompt, mdxToText } from '@/features/ask';
import { createRateLimiter } from '@/features/ask/lib/rate-limit';
import { parseAskBody } from '@/features/ask/lib/request';
import { ASK_LIMITS, toAskErrorCode } from '@/shared/ask';

const message = (
	role: 'assistant' | 'user',
	text: string,
	id = crypto.randomUUID()
) => ({
	id,
	role,
	parts: [{ type: 'text', text }],
});

describe('createRateLimiter', () => {
	test('allows up to the limit inside the window, then blocks with a retry time', () => {
		const limiter = createRateLimiter({ limit: 2, windowMs: 1000 });
		expect(limiter.hit('ip', 0).allowed).toBe(true);
		expect(limiter.hit('ip', 100).allowed).toBe(true);
		const blocked = limiter.hit('ip', 200);
		expect(blocked.allowed).toBe(false);
		expect(blocked.retryAfter).toBe(1);
		expect(limiter.hit('ip', 1001).allowed).toBe(true);
		expect(limiter.hit('other', 200).allowed).toBe(true);
	});
});

describe('parseAskBody', () => {
	test('accepts a conversation ending in a question and keeps only text', () => {
		const result = parseAskBody({ messages: [message('user', 'Hi')] });
		expect(result.ok).toBe(true);
	});

	test('sends an earlier reply back as its answer, not as JSON', () => {
		const reply = JSON.stringify({
			timeline: [],
			answer: 'I work at Rockfeller.',
			next: ['More?'],
		});
		const result = parseAskBody({
			messages: [
				message('user', 'Where?'),
				message('assistant', reply),
				message('user', 'And before?'),
			],
		});
		expect(result.ok).toBe(true);
		if (result.ok) {
			expect(result.messages[1]?.parts).toEqual([
				{ type: 'text', text: 'I work at Rockfeller.' },
			]);
		}
	});

	test('rejects an earlier reply that is longer than any reply can be', () => {
		const forged = 'x'.repeat(ASK_LIMITS.replyLength + 1);
		expect(
			parseAskBody({
				messages: [
					message('user', 'Hi'),
					message('assistant', forged),
					message('user', 'And?'),
				],
			})
		).toEqual({ ok: false, code: 'bad_request' });
	});

	test('rejects questions over the length limit', () => {
		const long = 'x'.repeat(ASK_LIMITS.questionLength + 1);
		expect(parseAskBody({ messages: [message('user', long)] })).toEqual({
			ok: false,
			code: 'too_long',
		});
	});

	test('rejects conversations past the turn limit', () => {
		const messages = Array.from(
			{ length: ASK_LIMITS.turns + 1 },
			(_, index) => [
				message('user', `q${index}`),
				message('assistant', `a${index}`),
			]
		)
			.flat()
			.slice(0, -1);
		expect(parseAskBody({ messages })).toEqual({
			ok: false,
			code: 'turn_limit',
		});
	});

	test('rejects malformed bodies and conversations not ending in a question', () => {
		expect(parseAskBody(null)).toEqual({ ok: false, code: 'bad_request' });
		expect(
			parseAskBody({ messages: [message('assistant', 'hi')] })
		).toEqual({
			ok: false,
			code: 'bad_request',
		});
	});
});

describe('prompt', () => {
	test('strips MDX-only syntax', () => {
		const text = mdxToText(
			"export const metadata = {\n\ttitle: 'x',\n};\n\nimport { Outbox } from './outbox';\n\nHello <Stars repo=\"a/b\" fallback={1} /> stars.\n\n<Outbox />\n\n```ts\nimport { sso } from './lib/sso';\n```"
		);
		// Imports inside code blocks (nested paths) are content and stay.
		expect(text).toBe(
			"Hello hundreds of stars.\n\n\n```ts\nimport { sso } from './lib/sso';\n```"
		);
	});

	test('includes the rules and the knowledge', () => {
		const prompt = buildSystemPrompt({
			name: 'Hiago Almeida',
			email: 'me@almeidazs.com',
			sources: [{ title: 'Notes', body: 'I like Go.' }],
		});
		expect(prompt).toContain('Use only the knowledge below');
		expect(prompt).toContain(
			'<source title="Notes">\nI like Go.\n</source>'
		);
	});
});

describe('toAskErrorCode', () => {
	test('maps known codes and falls back to unavailable', () => {
		expect(toAskErrorCode('rate_limited')).toBe('rate_limited');
		expect(toAskErrorCode('Failed to fetch')).toBe('unavailable');
		expect(toAskErrorCode(undefined)).toBe('unavailable');
	});
});
