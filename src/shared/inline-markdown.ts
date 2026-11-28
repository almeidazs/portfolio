import type { AnswerBlock, InlineToken } from '@/types/ask';

// [label](href), **bold** or `code`. Anything else stays plain text. A span
// only counts once it is closed, so a half-streamed one reads as plain text.
const inlinePattern =
	/\[(?<label>[^\]]+)\]\((?<href>[^)\s]+)\)|\*\*(?<bold>[^*]+)\*\*|`(?<code>[^`\n]+)`/gu;

// A paragraph: lines up to the next blank line.
const paragraphPattern = /[^\n]+(?:\n(?!\n)[^\n]*)*/gu;

/** Only site paths, https and mailto links survive; others render as text. */
export const isSafeHref = (href: string): boolean =>
	(href.startsWith('/') && !href.startsWith('//')) ||
	href.startsWith('https://') ||
	href.startsWith('mailto:');

const parseInline = (line: string): InlineToken[] => {
	const tokens: InlineToken[] = [];
	let last = 0;
	for (const match of line.matchAll(inlinePattern)) {
		const index = match.index ?? 0;
		if (index > last) {
			tokens.push({ type: 'text', text: line.slice(last, index) });
		}
		const { label, href, bold, code } = match.groups ?? {};
		if (label !== undefined && href !== undefined) {
			tokens.push(
				isSafeHref(href)
					? { type: 'link', text: label, href }
					: { type: 'text', text: label }
			);
		} else if (bold !== undefined) {
			tokens.push({ type: 'strong', text: bold });
		} else if (code !== undefined) {
			tokens.push({ type: 'code', text: code });
		}
		last = index + match[0].length;
	}
	if (last < line.length) {
		tokens.push({ type: 'text', text: line.slice(last) });
	}
	return tokens;
};

/**
 * The tiny subset of Markdown the assistant is told to write: paragraphs,
 * links, bold and inline code. Parsed to tokens, never to HTML, so nothing is injected.
 * Each paragraph is keyed by its offset, which stays put while text streams.
 */
export const parseAnswer = (text: string): AnswerBlock[] => {
	const blocks: AnswerBlock[] = [];
	for (const match of text.matchAll(paragraphPattern)) {
		const paragraph = match[0].trim();
		if (paragraph) {
			blocks.push({
				offset: match.index ?? 0,
				tokens: parseInline(paragraph),
			});
		}
	}
	return blocks;
};
