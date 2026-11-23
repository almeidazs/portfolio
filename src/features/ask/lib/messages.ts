import type { UIMessage } from 'ai';

/** The visible text of a chat message (its text parts, joined). */
export const textOf = (message: UIMessage): string =>
	message.parts
		.map((part) => (part.type === 'text' ? part.text : ''))
		.join('');
