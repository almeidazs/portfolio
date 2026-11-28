import type { AssistantMessageProps } from '@/types/ask';

import { Answer } from './answer';
import { AskNext } from './ask-next';
import { Timeline } from './timeline';

/**
 * One reply: the timeline when the question asked for one, the text and
 * what to ask next. Each part appears as the
 * model writes it, so nothing above the text moves once the text is there.
 */
export const AssistantMessage = ({ reply, onAsk }: AssistantMessageProps) => (
	<div className="flex flex-col gap-4">
		{/* A single stop is not a timeline; it reads better as plain text. */}
		{reply.timeline.length > 1 ? (
			<Timeline entries={reply.timeline} />
		) : null}
		{reply.answer ? <Answer text={reply.answer} /> : null}
		{onAsk && reply.next.length > 0 ? (
			<AskNext onAsk={onAsk} questions={reply.next} />
		) : null}
	</div>
);
