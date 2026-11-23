const sentenceBreak = /(?<=[.!?])\s+(?=[A-Z@`"(])/u;

const wordCount = (text: string): number =>
	text.split(/\s+/u).filter(Boolean).length;

/**
 * Splits a long block of prose into paragraphs at sentence boundaries, about
 * `target` words each. A short tail joins the paragraph before it, so the
 * last one never dangles.
 */
export const toParagraphs = (text: string, target = 45): string[] => {
	const paragraphs: string[] = [];
	let current: string[] = [];
	let words = 0;
	for (const sentence of text.trim().split(sentenceBreak)) {
		current.push(sentence);
		words += wordCount(sentence);
		if (words >= target) {
			paragraphs.push(current.join(' '));
			current = [];
			words = 0;
		}
	}
	if (current.length > 0) {
		const tail = current.join(' ');
		const previous = paragraphs.at(-1);
		if (previous !== undefined && words < target / 3) {
			paragraphs[paragraphs.length - 1] = `${previous} ${tail}`;
		} else {
			paragraphs.push(tail);
		}
	}
	return paragraphs;
};
