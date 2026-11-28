import { waitUntil } from '@vercel/functions';
import {
	Output,
	consumeStream,
	convertToModelMessages,
	createUIMessageStreamResponse,
	streamText,
	toUIMessageStream,
} from 'ai';
import { checkBotId } from 'botid/server';

import {
	clientKey,
	createFlights,
	createRateLimiter,
	getSystemPrompt,
	isAllowedOrigin,
	parseAskBody,
	replayStream,
	replyCache,
	replyCacheKey,
	replySchema,
} from '@/features/ask/server';
import { ASK_CACHE, ASK_LIMITS, ASK_MODEL } from '@/shared/ask';
import type { AskErrorCode } from '@/types/ask';

export const maxDuration = 30;

const limiter = createRateLimiter({
	limit: ASK_LIMITS.perIp,
	windowMs: ASK_LIMITS.windowMs,
});

const flights = createFlights(ASK_CACHE.flightTimeoutMs);

const cachedResponse = (reply: string) =>
	createUIMessageStreamResponse({
		stream: replayStream(reply),
		headers: { 'X-Ask-Cache': 'HIT' },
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

	const prompt = await getSystemPrompt();
	// The date is last, so everything before it is the same all day long.
	const system = `${prompt}\n\nToday's date: ${new Date().toISOString().slice(0, 10)}.`;
	const key = replyCacheKey({
		model: ASK_MODEL,
		system,
		messages: parsed.messages,
	});

	// A reply we already validated, shared by every visitor.
	const cached = await replyCache.read(key);
	if (cached) {
		return cachedResponse(cached);
	}

	// An identical question may be generating right now: wait for it and read
	// its reply instead of making the same model call again.
	let flight = flights.enter(key);
	if (!flight.leader) {
		await flight.wait();
		const late = await replyCache.read(key);
		if (late) {
			return cachedResponse(late);
		}
		// The leader failed or timed out; one of the waiters takes over.
		flight = flights.enter(key);
	}
	const { release } = flight;

	const messages = await convertToModelMessages(parsed.messages);
	const result = streamText({
		model: ASK_MODEL,
		system,
		messages,
		// Low, so a small model sticks to the question instead of wandering.
		temperature: 0.2,
		output: Output.object({ schema: replySchema }),
		maxOutputTokens: ASK_LIMITS.maxOutputTokens,
		onFinish: ({ text, finishReason }) => {
			// Only a complete reply is kept. Followers are released once it is
			// stored, so they find it; the write outlives the response.
			const stored =
				finishReason === 'stop'
					? replyCache.write(key, text)
					: Promise.resolve(false);
			waitUntil(stored.finally(release));
		},
		onError: release,
		onAbort: release,
	});

	return createUIMessageStreamResponse({
		stream: toUIMessageStream({
			stream: result.stream,
			// Gateway failures (budget, capacity, auth) reach the visitor as one code.
			onError: () => 'unavailable',
		}),
		// If the visitor leaves mid-answer the model call still finishes, so the
		// reply is cached for the next one and identical waiters are released.
		consumeSseStream: consumeStream,
		headers: { 'X-Ask-Cache': 'MISS' },
	});
};
