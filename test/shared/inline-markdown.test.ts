import { describe, expect, test } from 'bun:test';

import { isSafeHref, parseAnswer } from '@/shared/inline-markdown';

// Built at runtime so the test file itself holds no script URL literal.
const scriptUrl = ['javascript', 'alert(1)'].join(':');

describe('parseAnswer', () => {
	test('splits paragraphs and parses links and bold', () => {
		expect(
			parseAnswer('I built **an SSO**.\n\nRead [the post](/blog/sso).')
		).toEqual([
			{
				offset: 0,
				tokens: [
					{ type: 'text', text: 'I built ' },
					{ type: 'strong', text: 'an SSO' },
					{ type: 'text', text: '.' },
				],
			},
			{
				offset: 21,
				tokens: [
					{ type: 'text', text: 'Read ' },
					{ type: 'link', text: 'the post', href: '/blog/sso' },
					{ type: 'text', text: '.' },
				],
			},
		]);
	});

	test('parses inline code and leaves an unclosed backtick as text', () => {
		expect(parseAnswer('Run `rock new` now')[0]?.tokens).toEqual([
			{ type: 'text', text: 'Run ' },
			{ type: 'code', text: 'rock new' },
			{ type: 'text', text: ' now' },
		]);
		expect(parseAnswer('Run `rock ne')[0]?.tokens).toEqual([
			{ type: 'text', text: 'Run `rock ne' },
		]);
	});

	test('keeps paragraph keys stable while the text grows', () => {
		const before = parseAnswer('First paragraph.\n\nSecond');
		const after = parseAnswer(
			'First paragraph.\n\nSecond paragraph, longer now.'
		);
		expect(after.map((block) => block.offset)).toEqual(
			before.map((block) => block.offset)
		);
	});

	test('renders unsafe links as plain text', () => {
		expect(parseAnswer(`[click](${scriptUrl})`)[0]?.tokens).toEqual([
			{ type: 'text', text: 'click' },
			{ type: 'text', text: ')' },
		]);
	});
});

describe('isSafeHref', () => {
	test('allows site paths, https and mailto only', () => {
		expect(isSafeHref('/projects/serenity')).toBe(true);
		expect(isSafeHref('https://github.com/almeidazs')).toBe(true);
		expect(isSafeHref('mailto:me@almeidazs.com')).toBe(true);
		expect(isSafeHref('//evil.example')).toBe(false);
		expect(isSafeHref('http://insecure.example')).toBe(false);
		expect(isSafeHref(scriptUrl)).toBe(false);
	});
});
