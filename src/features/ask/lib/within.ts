/** `work`, or `fallback` if it has not settled after `ms` (the timer is cleared either way). */
export const within = async <T>(
	work: Promise<T>,
	ms: number,
	fallback: T
): Promise<T> => {
	const { promise: late, resolve } = Promise.withResolvers<T>();
	const timer = setTimeout(() => resolve(fallback), ms);
	try {
		return await Promise.race([work, late]);
	} finally {
		clearTimeout(timer);
	}
};
