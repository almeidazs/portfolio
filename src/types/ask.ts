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

/** The slice of the Runtime Cache the reply cache needs; tests pass a fake. */
export interface ReplyStore {
	get: (key: string) => Promise<unknown>;
	set: (
		key: string,
		value: unknown,
		options: { ttl: number; tags: string[] }
	) => Promise<void>;
}

/** What makes two requests the same one, as far as a reply is concerned. */
export interface ReplyKeyInput {
	model: string;
	/** The whole system prompt, so new content or a new day is a new key. */
	system: string;
	messages: readonly UIMessage[];
}

/** One request's place in line for a reply that is being generated. */
export interface Flight {
	/** True for the request that generates the reply; false for the others. */
	leader: boolean;
	/** For a follower: resolves when the leader is done, or after the timeout. */
	wait: () => Promise<void>;
	/** For the leader: say it is done (success or failure). Safe to repeat. */
	release: () => void;
}

/** Stores validated replies as JSON text, ready to replay. */
export interface ReplyCache {
	/** The cached reply, or `undefined` on a miss or any cache failure. */
	read: (key: string) => Promise<string | undefined>;
	/** Stores the reply when it is valid; reports whether it did. */
	write: (key: string, reply: string) => Promise<boolean>;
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
