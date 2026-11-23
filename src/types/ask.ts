import type { ChatStatus, UIMessage } from 'ai';
import type { ReactNode } from 'react';

/** Plain-text codes the ask route answers with; the client maps them to copy. */
export type AskErrorCode =
	| 'bad_request'
	| 'blocked'
	| 'rate_limited'
	| 'too_long'
	| 'turn_limit'
	| 'unavailable';

export interface RateLimitResult {
	allowed: boolean;
	/** Seconds until the oldest request in the window expires. */
	retryAfter: number;
}

export interface RateLimiter {
	hit: (key: string, now?: number) => RateLimitResult;
}

export interface RateLimiterOptions {
	limit: number;
	windowMs: number;
}

/** A piece of an answer: text, emphasis or a link the model wrote. */
export type InlineToken =
	| { type: 'text'; text: string }
	| { type: 'strong'; text: string }
	| { type: 'link'; text: string; href: string };

/** A paragraph of an answer, keyed by where it starts in the text: earlier
 * paragraphs keep their key while later text streams in. */
export interface AnswerBlock {
	offset: number;
	tokens: InlineToken[];
}

export interface AnswerProps {
	text: string;
}

export interface AskChatProps {
	email: string;
	/** Rendered on the server (the signature) and shown in the question box. */
	mark: ReactNode;
}

export interface AskIntroProps {
	disabled: boolean;
	onAsk: (question: string) => void;
}

export interface ConversationProps {
	messages: readonly UIMessage[];
	status: ChatStatus;
}

export interface AskFormProps {
	busy: boolean;
	mark: ReactNode;
	onAsk: (question: string) => void;
	onStop: () => void;
	/** Present once a conversation exists. */
	onStartOver?: () => void;
}

export interface AskNoticeProps {
	email: string;
	code: AskErrorCode;
	onRetry: () => void;
}

export interface TurnLimitProps {
	email: string;
	onStartOver: () => void;
}

export interface Suggestion {
	label: string;
	question: string;
}

export interface KnowledgeSource {
	title: string;
	body: string;
}
