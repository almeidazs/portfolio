import { describe, expect, test } from 'bun:test';

import { replayStream } from '@/features/ask/lib/replay';
import {
	createReplyCache,
	replyCacheKey,
} from '@/features/ask/lib/response-cache';
import { ASK_CACHE } from '@/shared/ask';
import type { ReplyStore } from '@/types/ask';

const message = (role: 'assistant' | 'user', text: string) => ({
	id: crypto.randomUUID(),
	role,
	parts: [{ type: 'text' as const, text }],
});

const reply = (answer: string) =>
	JSON.stringify({ timeline: [], answer, next: ['A?', 'B?', 'C?'] });

const keyFor = (
	messages: ReturnType<typeof message>[],
	overrides: { model?: string; system?: string } = {}
) =>
	replyCacheKey({
		model: overrides.model ?? 'google/gemini',
		system: overrides.system ?? 'prompt. Today is 2026-11-28.',
		messages,
	});

const fakeStore = () => {
	const entries = new Map<string, unknown>();
	const calls: { ttl: number; tags: string[] }[] = [];
	const store: ReplyStore = {
		get: (key) => Promise.resolve(entries.get(key) ?? null),
		set: (key, value, options) => {
			entries.set(key, value);
			calls.push(options);
			return Promise.resolve();
		},
	};
	return { store, entries, calls };
};

const key = (text: string) => keyFor([message('user', text)]);

describe('replyCacheKey', () => {
	test('never merges two different questions', () => {
		expect(key('C#?')).not.toBe(key('C++?'));
		expect(key('🙂')).not.toBe(key('👍'));
		expect(key('está pronto?')).not.toBe(key('esta pronto?'));
		expect(key('???')).not.toBe(key('!!!'));
	});

	test('still ignores casing, spacing and trailing punctuation', () => {
		expect(key('What is your name?')).toBe(key('  what  is your NAME?! '));
		expect(key('Where do you live')).toBe(key('where do you live.'));
	});

	test('a different question, model, prompt or day is a different key', () => {
		const base = keyFor([message('user', 'Where do you live?')]);
		expect(keyFor([message('user', 'Where do you work?')])).not.toBe(base);
		expect(
			keyFor([message('user', 'Where do you live?')], {
				model: 'other/x',
			})
		).not.toBe(base);
		expect(
			keyFor([message('user', 'Where do you live?')], {
				system: 'prompt. Today is 2026-11-29.',
			})
		).not.toBe(base);
	});

	test('a follow-up is keyed by the whole conversation before it', () => {
		const question = message('user', 'And before that?');
		const afterA = keyFor([
			message('user', 'Where do you work?'),
			message('assistant', reply('At Rockfeller.')),
			question,
		]);
		const afterAAgain = keyFor([
			message('user', 'Where do you work?'),
			message('assistant', reply('At Rockfeller.')),
			question,
		]);
		const afterB = keyFor([
			message('user', 'Where do you work?'),
			message('assistant', reply('At Rewrite.')),
			question,
		]);
		expect(afterA).toBe(afterAAgain);
		expect(afterA).not.toBe(afterB);
	});

	test('is namespaced, so projects sharing a cache never collide', () => {
		expect(
			keyFor([message('user', 'Hi')]).startsWith(ASK_CACHE.namespace)
		).toBe(true);
	});
});

describe('createReplyCache', () => {
	test('a store that never answers cannot hold up a request', async () => {
		const { promise: hung } = Promise.withResolvers<never>();
		const cache = createReplyCache(
			{ get: () => hung, set: () => hung },
			{ timeoutMs: 30 }
		);
		const started = Date.now();
		expect(await cache.read('k')).toBeUndefined();
		expect(await cache.write('k', reply('Fine.'))).toBe(false);
		expect(Date.now() - started).toBeLessThan(500);
	});

	test('stores a valid reply with a TTL and a tag, and reads it back', async () => {
		const { store, calls } = fakeStore();
		const cache = createReplyCache(store);
		expect(await cache.write('k', reply('I live in Santa Catarina.'))).toBe(
			true
		);
		expect(calls).toEqual([
			{ ttl: ASK_CACHE.ttlSeconds, tags: [ASK_CACHE.tag] },
		]);
		const hit = await cache.read('k');
		expect(JSON.parse(hit ?? '{}').answer).toBe(
			'I live in Santa Catarina.'
		);
	});

	test('keeps the fields in the order the page streams them', async () => {
		const { store } = fakeStore();
		const cache = createReplyCache(store);
		await cache.write(
			'k',
			JSON.stringify({ next: ['x'], answer: 'Hi.', timeline: [] })
		);
		const hit = await cache.read('k');
		expect(Object.keys(JSON.parse(hit ?? '{}'))).toEqual([
			'timeline',
			'answer',
			'next',
		]);
	});

	test('refuses anything that is not a complete, valid reply', async () => {
		const { store, entries } = fakeStore();
		const cache = createReplyCache(store);
		expect(await cache.write('a', '{"timeline":[],"answer":"cut off')).toBe(
			false
		);
		expect(await cache.write('b', reply('   '))).toBe(false);
		expect(await cache.write('c', 'plain text, not JSON')).toBe(false);
		expect(await cache.write('d', '{"answer": 5}')).toBe(false);
		expect(entries.size).toBe(0);
	});

	test('a tampered or foreign entry reads as a miss', async () => {
		const { store, entries } = fakeStore();
		const cache = createReplyCache(store);
		entries.set('x', { answer: 'not a string entry' });
		entries.set('y', '{"answer": 5}');
		expect(await cache.read('x')).toBeUndefined();
		expect(await cache.read('y')).toBeUndefined();
		expect(await cache.read('missing')).toBeUndefined();
	});

	test('a failing store never throws: reads miss, writes report false', async () => {
		const cache = createReplyCache({
			get: () => Promise.reject(new Error('cache down')),
			set: () => Promise.reject(new Error('cache down')),
		});
		expect(await cache.read('k')).toBeUndefined();
		expect(await cache.write('k', reply('Fine.'))).toBe(false);
	});
});

interface Chunk {
	type: string;
	delta?: string;
}

const collect = async (stream: ReadableStream<Chunk>): Promise<Chunk[]> => {
	const chunks: Chunk[] = [];
	await stream.pipeTo(
		new WritableStream({
			write: (chunk) => {
				chunks.push(chunk);
			},
		})
	);
	return chunks;
};

describe('replayStream', () => {
	test('replays the reply as the same stream a live answer produces', async () => {
		const text = reply('A fairly long answer. '.repeat(12));
		const chunks = await collect(replayStream(text));
		expect(chunks.map((chunk) => chunk.type)[0]).toBe('start');
		expect(chunks.at(-1)?.type).toBe('finish');
		expect(
			chunks
				.filter((chunk) => chunk.type === 'text-delta')
				.map((chunk) => chunk.delta)
				.join('')
		).toBe(text);
		// In pieces, so it types out instead of arriving whole.
		expect(
			chunks.filter((chunk) => chunk.type === 'text-delta').length
		).toBeGreaterThan(3);
	});
});
