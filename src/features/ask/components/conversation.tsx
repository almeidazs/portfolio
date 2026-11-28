import type { ConversationProps } from '@/types/ask';

import { textOf } from '../lib/messages';
import { Answer } from './answer';

/** Questions in strong text on the right, answers as prose; a caret while streaming. */
export const Conversation = ({ messages, status }: ConversationProps) => {
	if (messages.length === 0) {
		return null;
	}
	const lastId = messages.at(-1)?.id;
	return (
		<ol aria-live="polite" className="flex flex-col gap-8">
			{messages.map((message) =>
				message.role === 'user' ? (
					<li
						className="text-strong max-w-[85%] self-end font-medium"
						key={message.id}
					>
						{textOf(message)}
					</li>
				) : (
					<li
						className={
							status === 'streaming' && message.id === lastId
								? 'is-streaming'
								: undefined
						}
						key={message.id}
					>
						<Answer text={textOf(message)} />
					</li>
				)
			)}
			{status === 'submitted' ? (
				<li className="thinking text-muted">Thinking</li>
			) : null}
		</ol>
	);
};
