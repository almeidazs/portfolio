import type { InlineCodeTextProps } from '@/types/experience';

/** Plain text where `backticked` spans render as code. */
export const InlineCodeText = ({ text }: InlineCodeTextProps) => {
	const parts = text.split('`');
	return parts.map((part, index) =>
		// Odd parts sit between backticks. The split is stable for a given text.
		index % 2 === 1 ? (
			<code key={`${index}:${part}`}>{part}</code>
		) : (
			<span key={`${index}:${part}`}>{part}</span>
		)
	);
};
