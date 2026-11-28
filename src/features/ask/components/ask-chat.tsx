'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';

import { ASK_LIMITS, toAskErrorCode } from '@/shared/ask';
import type { AskChatProps } from '@/types/ask';

import { AskForm } from './ask-form';
import { AskIntro } from './ask-intro';
import { AskNotice, TurnLimit } from './ask-notice';
import { Conversation } from './conversation';

const transport = new DefaultChatTransport({ api: '/api/ask' });

/**
 * "Ask me anything": suggestions, the conversation and the question box.
 * State comes from `useChat`; there are no effects.
 */
export const AskChat = ({ mark }: AskChatProps) => {
	const {
		messages,
		sendMessage,
		status,
		stop,
		error,
		regenerate,
		setMessages,
		clearError,
	} = useChat({ transport });

	const busy = status === 'submitted' || status === 'streaming';
	const asked = messages.filter((message) => message.role === 'user').length;
	const outOfTurns = asked >= ASK_LIMITS.turns;

	const ask = (question: string) => {
		if (busy || outOfTurns) {
			return;
		}
		clearError();
		sendMessage({ text: question.trim() });
	};

	const startOver = () => {
		stop();
		setMessages([]);
		clearError();
	};

	return (
		<div className="flex flex-col gap-10">
			<AskIntro disabled={busy || outOfTurns} onAsk={ask} />
			<Conversation
				messages={messages}
				onAsk={outOfTurns ? undefined : ask}
				status={status}
			/>
			{error ? (
				<AskNotice
					code={toAskErrorCode(error.message)}
					onRetry={() => regenerate()}
				/>
			) : null}
			{outOfTurns ? (
				<TurnLimit onStartOver={startOver} />
			) : (
				<AskForm
					busy={busy}
					mark={mark}
					onAsk={ask}
					onStartOver={messages.length > 0 ? startOver : undefined}
					onStop={() => stop()}
				/>
			)}
		</div>
	);
};
