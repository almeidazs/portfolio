import { describe, expect, test } from 'bun:test';

import { parseReply } from '@/shared/reply';

// Built at runtime so the test file itself holds no script URL literal.
const scriptUrl = ['javascript', 'alert(1)'].join(':');

describe('parseReply', () => {
	test('reads a complete reply', () => {
		const reply = parseReply(
			JSON.stringify({
				timeline: [
					{
						role: 'Engineer',
						company: 'Rockfeller',
						href: '/experience/rockfeller',
						period: '2026 - now',
						summary: 'I build things.',
					},
				],
				answer: 'Hello.',
				next: ['One?', 'Two?', 'Three?'],
			})
		);
		expect(reply.timeline[0]?.company).toBe('Rockfeller');
		expect(reply.answer).toBe('Hello.');
		expect(reply.next).toHaveLength(3);
	});

	test('streams: the answer appears before the later fields exist', () => {
		const reply = parseReply('{"timeline":[],"answer":"I work at Rock');
		expect(reply.answer).toBe('I work at Rock');
		expect(reply.next).toEqual([]);
	});

	test('treats the bare opening of the object as no answer yet', () => {
		expect(parseReply('{').answer).toBe('');
		expect(parseReply('{"timeline":[').answer).toBe('');
	});

	test('reads a reply wrapped in a code fence, even half-streamed', () => {
		const fenced = '```json\n{"timeline":[],"answer":"Hi there';
		expect(parseReply(fenced).answer).toBe('Hi there');
		expect(
			parseReply('```json\n{"timeline":[],"answer":"Done."}\n```').answer
		).toBe('Done.');
	});

	test('a plain-text reply becomes the answer', () => {
		expect(parseReply('Just words.').answer).toBe('Just words.');
	});

	test('keeps only paths on this site as links', () => {
		const reply = parseReply(
			JSON.stringify({
				timeline: [
					{ role: 'A', company: 'B', href: 'https://evil.example' },
					{ role: 'C', company: 'D', href: '//evil.example' },
					{ role: 'E', company: 'F', href: scriptUrl },
				],
				answer: 'x',
				next: [],
			})
		);
		expect(reply.timeline.map((entry) => entry.href)).toEqual([
			undefined,
			undefined,
			undefined,
		]);
	});

	test('drops malformed entries and caps the lists', () => {
		const reply = parseReply(
			JSON.stringify({
				timeline: [null, { role: 'only role' }, 'x'],
				answer: 'x',
				next: ['a', 'b', 'c', 'd', 5],
			})
		);
		expect(reply.timeline).toEqual([]);
		expect(reply.next).toEqual(['a', 'b', 'c']);
	});
});
