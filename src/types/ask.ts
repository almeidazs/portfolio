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

/** A piece of an answer: text, emphasis, inline code or a link the model wrote. */
export type InlineToken =
	| { type: 'text'; text: string }
	| { type: 'strong'; text: string }
	| { type: 'code'; text: string }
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
	/** Rendered on the server (the signature) and shown in the question box. */
	mark: ReactNode;
}

export interface AskIntroProps {
	disabled: boolean;
	onAsk: (question: string) => void;
}

/** One stop on the career timeline an answer can carry. */
export interface TimelineEntry {
	role: string;
	company: string;
	/** A path on this site (the company's story), never an outside URL. */
	href?: string;
	period: string;
	summary: string;
}

/**
 * What the assistant replies with: a JSON object whose fields stream in this
 * order, so the timeline appears above the text it introduces.
 */
export interface AskReply {
	timeline: TimelineEntry[];
	answer: string;
	next: string[];
}

export interface ConversationProps {
	messages: readonly UIMessage[];
	status: ChatStatus;
	/** Absent once the conversation is out of turns: no follow-ups then. */
	onAsk?: (question: string) => void;
}

export interface AssistantMessageProps {
	reply: AskReply;
	/** Given only to the latest finished answer, which then offers follow-ups. */
	onAsk?: (question: string) => void;
}

export interface TimelineProps {
	entries: readonly TimelineEntry[];
}

export interface AskNextProps {
	questions: readonly string[];
	onAsk: (question: string) => void;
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
	code: AskErrorCode;
	onRetry: () => void;
}

export interface TurnLimitProps {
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
