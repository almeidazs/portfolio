import { describe, expect, test } from 'bun:test';

import { toParagraphs } from '@/shared/paragraphs';

const sentence = (words: number) =>
	`${Array.from({ length: words }, () => 'word').join(' ')}.`;

describe('toParagraphs', () => {
	test('keeps short text as one paragraph', () => {
		expect(toParagraphs('One short sentence. And another.')).toEqual([
			'One short sentence. And another.',
		]);
	});

	test('splits long text at sentence boundaries', () => {
		const text = [sentence(30), sentence(30), sentence(30)]
			.map((s) => `A ${s}`)
			.join(' ');
		const paragraphs = toParagraphs(text, 45);
		expect(paragraphs).toHaveLength(2);
		expect(paragraphs.join(' ')).toBe(text);
	});

	test('folds a short tail into the paragraph before it', () => {
		const text = `A ${sentence(50)} B tail.`;
		expect(toParagraphs(text, 45)).toEqual([text]);
	});

	test('does not split inside inline code', () => {
		expect(toParagraphs('Run `rock new` here. Then ship it.', 3)).toEqual([
			'Run `rock new` here.',
			'Then ship it.',
		]);
	});
});
