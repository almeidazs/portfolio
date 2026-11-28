import 'server-only';
import { simulateReadableStream } from 'ai';
import type { UIMessageChunk } from 'ai';

import { ASK_CACHE } from '@/shared/ask';

/**
 * A cached reply as the same stream the model would have produced, in small
 * pieces, so the page renders it exactly like a live one. It arrives in a
 * fraction of the time, but still types out instead of jumping in whole.
 */
export const replayStream = (reply: string): ReadableStream<UIMessageChunk> => {
	const pattern = new RegExp(
		`[\\s\\S]{1,${ASK_CACHE.replayPieceLength}}`,
		'gu'
	);

	const pieces = reply.match(pattern) ?? [];

	const chunks: UIMessageChunk[] = [
		{ type: 'start' },
		{ type: 'start-step' },
		{ type: 'text-start', id: '0' },
		...pieces.map((delta) => ({
			type: 'text-delta' as const,
			id: '0',
			delta,
		})),
		{ type: 'text-end', id: '0' },
		{ type: 'finish-step' },
		{ type: 'finish' },
	];

	return simulateReadableStream({
		chunks,
		initialDelayInMs: 0,
		chunkDelayInMs: ASK_CACHE.replayDelayMs,
	});
};
