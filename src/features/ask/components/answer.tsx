import { ScribbleLink } from '@/components/scribble-link';
import { parseAnswer } from '@/shared/inline-markdown';
import type { AnswerProps, InlineToken } from '@/types/ask';

const renderToken = (token: InlineToken, key: string) => {
	if (token.type === 'link') {
		return (
			<ScribbleLink href={token.href} key={key}>
				{token.text}
			</ScribbleLink>
		);
	}
	if (token.type === 'strong') {
		return (
			<strong className="text-strong font-semibold" key={key}>
				{token.text}
			</strong>
		);
	}
	if (token.type === 'code') {
		return <code key={key}>{token.text}</code>;
	}
	return <span key={key}>{token.text}</span>;
};

/** Renders the assistant's text as paragraphs with links, bold and inline code, no HTML. */
export const Answer = ({ text }: AnswerProps) => (
	<div className="answer flex flex-col gap-4">
		{parseAnswer(text).map(({ offset, tokens }) => (
			<p key={offset}>
				{tokens.map((token, index) =>
					renderToken(token, `${offset}:${index}`)
				)}
			</p>
		))}
	</div>
);
