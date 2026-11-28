import { describe, expect, test } from 'bun:test';

import { parsePartialJson } from '@/shared/partial-json';

const full = JSON.stringify({
	timeline: [{ role: 'Engineer', company: 'Acme' }],
	answer: 'Line "one"\n\nLine two',
	next: ['a', 'b'],
});

describe('parsePartialJson', () => {
	test('parses complete JSON as is', () => {
		expect(parsePartialJson(full)).toEqual(JSON.parse(full));
	});

	test('shows the text of a string that is still being written', () => {
		expect(parsePartialJson('{"answer":"I buil')).toEqual({
			answer: 'I buil',
		});
		expect(parsePartialJson('{"answer":"quote \\')).toEqual({
			answer: 'quote ',
		});
	});

	test('drops a key that has no value yet', () => {
		expect(parsePartialJson('{"timeline":[],"answer":')).toEqual({
			timeline: [],
		});
		expect(parsePartialJson('{"timeline":[],"ans')).toEqual({
			timeline: [],
		});
		expect(parsePartialJson('{"a":1,')).toEqual({ a: 1 });
	});

	test('closes nested arrays and objects', () => {
		expect(
			parsePartialJson('{"timeline":[{"role":"Eng","company":"Ac')
		).toEqual({ timeline: [{ role: 'Eng', company: 'Ac' }] });
	});

	test('never throws on any prefix of a reply', () => {
		for (let end = 0; end <= full.length; end += 1) {
			expect(() => parsePartialJson(full.slice(0, end))).not.toThrow();
		}
	});

	test('keeps a growing answer readable at every step', () => {
		let previous = '';
		for (let end = 1; end <= full.length; end += 1) {
			const value = parsePartialJson(full.slice(0, end)) as
				| { answer?: string }
				| undefined;
			const answer = value?.answer ?? previous;
			// The text only ever grows while it streams.
			expect(answer.startsWith(previous)).toBe(true);
			previous = answer;
		}
		expect(previous).toBe('Line "one"\n\nLine two');
	});
});
