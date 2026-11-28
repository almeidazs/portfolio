import { parsePartialJson } from '@/shared/partial-json';
import type { AskReply, TimelineEntry } from '@/types/ask';

const MAX_TIMELINE = 6;
const MAX_NEXT = 3;
const MAX_FIELD = 400;
const MAX_QUESTION = 120;

const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

const text = (value: unknown, max = MAX_FIELD): string =>
	typeof value === 'string' ? value.slice(0, max).trim() : '';

/** Only a path on this site survives: no other origin, no `//host` tricks. */
const sitePath = (value: unknown): string | undefined => {
	const href = text(value);
	return href.startsWith('/') && !href.startsWith('//') ? href : undefined;
};

const list = (value: unknown, max: number): unknown[] =>
	Array.isArray(value) ? value.slice(0, max) : [];

const toTimeline = (value: unknown): TimelineEntry[] =>
	list(value, MAX_TIMELINE).flatMap((item) => {
		if (!isRecord(item)) {
			return [];
		}
		const role = text(item.role);
		const company = text(item.company);
		return role && company
			? [
					{
						role,
						company,
						href: sitePath(item.href),
						period: text(item.period),
						summary: text(item.summary),
					},
				]
			: [];
	});

const toQuestions = (value: unknown): string[] =>
	list(value, MAX_NEXT).flatMap((item) => {
		const question = text(item, MAX_QUESTION);
		return question ? [question] : [];
	});

/**
 * Reads the assistant's reply, which may still be arriving. Anything that is
 * not the expected JSON object (a plain-text reply, say) becomes the answer
 * itself, so the visitor always sees something.
 */
export const parseReply = (source: string): AskReply => {
	// Some models wrap JSON in a ```json fence; the fence is not part of it.
	const trimmed = source.trim().replace(/^```(?:json)?\s*/u, '');
	if (trimmed.startsWith('{')) {
		const value = parsePartialJson(trimmed);
		if (isRecord(value)) {
			return {
				timeline: toTimeline(value.timeline),
				answer: typeof value.answer === 'string' ? value.answer : '',
				next: toQuestions(value.next),
			};
		}
		// Nothing readable yet: the opening of the object is not an answer.
		return { timeline: [], answer: '', next: [] };
	}
	return { timeline: [], answer: source, next: [] };
};
