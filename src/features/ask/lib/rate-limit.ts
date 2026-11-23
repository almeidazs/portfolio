import type { RateLimiter, RateLimiterOptions } from '@/types/ask';

/**
 * Sliding-window limiter kept in memory. On Vercel it is per function
 * instance (Fluid Compute reuses instances, so it still catches bursts);
 * the AI Gateway budget is the hard ceiling behind it.
 */
export const createRateLimiter = ({
	limit,
	windowMs,
}: RateLimiterOptions): RateLimiter => {
	const hits = new Map<string, number[]>();
	return {
		hit: (key, now = Date.now()) => {
			const recent = (hits.get(key) ?? []).filter(
				(time) => now - time < windowMs
			);
			if (recent.length >= limit) {
				hits.set(key, recent);
				const oldest = recent[0] ?? now;
				return {
					allowed: false,
					retryAfter: Math.ceil((oldest + windowMs - now) / 1000),
				};
			}
			recent.push(now);
			hits.set(key, recent);
			return { allowed: true, retryAfter: 0 };
		},
	};
};
