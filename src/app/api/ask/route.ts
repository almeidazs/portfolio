import {
	Output,
	convertToModelMessages,
	createUIMessageStreamResponse,
	streamText,
	toUIMessageStream,
} from 'ai';
import { checkBotId } from 'botid/server';

import {
	clientKey,
	createRateLimiter,
	getSystemPrompt,
	isAllowedOrigin,
	parseAskBody,
	replySchema,
} from '@/features/ask/server';
import { ASK_LIMITS, ASK_MODEL } from '@/shared/ask';
import type { AskErrorCode } from '@/types/ask';

export const maxDuration = 30;

const limiter = createRateLimiter({
	limit: ASK_LIMITS.perIp,
	windowMs: ASK_LIMITS.windowMs,
});

// Errors are plain-text codes; the chat UI turns them into words.
const fail = (code: AskErrorCode, status: number, headers?: HeadersInit) =>
	new Response(code, {
		status,
		headers: { 'Content-Type': 'text/plain', ...headers },
	});

export const POST = async (request: Request) => {
	if (!isAllowedOrigin(request)) {
		return fail('blocked', 403);
	}
	const verification = await checkBotId();
	if (verification.isBot) {
		return fail('blocked', 403);
	}

	const body: unknown = await request.json().catch(() => null);
	const parsed = parseAskBody(body);
	if (!parsed.ok) {
		return fail(parsed.code, parsed.code === 'turn_limit' ? 429 : 400);
	}

	const limit = limiter.hit(clientKey(request));
	if (!limit.allowed) {
		return fail('rate_limited', 429, {
			'Retry-After': String(limit.retryAfter),
		});
	}

	const result = streamText({
		model: ASK_MODEL,
		system: `${await getSystemPrompt()}\n\nToday's date: ${new Date().toISOString().slice(0, 10)}.`,
		messages: await convertToModelMessages(parsed.messages),
		// Low, so a small model sticks to the question instead of wandering.
		temperature: 0.2,
		output: Output.object({ schema: replySchema }),
		maxOutputTokens: ASK_LIMITS.maxOutputTokens,
	});

	return createUIMessageStreamResponse({
		stream: toUIMessageStream({
			stream: result.stream,
			// Gateway failures (budget, capacity, auth) reach the visitor as one code.
			onError: () => 'unavailable',
		}),
	});
};
