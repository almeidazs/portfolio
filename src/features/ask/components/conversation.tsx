import { parseReply } from '@/shared/reply';
import type { ConversationProps } from '@/types/ask';

import { textOf } from '../lib/messages';
import { AssistantMessage } from './assistant-message';

/**
 * Questions in strong text on the right, replies on the left with their
 * timeline and follow-ups; a caret while streaming.
 */
export const Conversation = ({
	messages,
	status,
	onAsk,
}: ConversationProps) => {
	if (messages.length === 0) {
		return null;
	}
	const lastId = messages.at(-1)?.id;
	return (
		<ol aria-live="polite" className="flex flex-col gap-8">
			{messages.map((message) => {
				if (message.role === 'user') {
					return (
						<li
							className="text-strong max-w-[85%] self-end font-medium"
							key={message.id}
						>
							{textOf(message)}
						</li>
					);
				}
				const latest = message.id === lastId;
				return (
					<li
						className={
							status === 'streaming' && latest
								? 'is-streaming'
								: undefined
						}
						key={message.id}
					>
						<AssistantMessage
							// Follow-ups only on the latest answer, once it is complete.
							onAsk={
								latest && status === 'ready' ? onAsk : undefined
							}
							reply={parseReply(textOf(message))}
						/>
					</li>
				);
			})}
			{status === 'submitted' ? (
				<li className="thinking text-muted">Thinking</li>
			) : null}
		</ol>
	);
};
