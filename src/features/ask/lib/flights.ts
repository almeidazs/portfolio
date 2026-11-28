import type { Flight } from '@/types/ask';

import { within } from './within';

// A follower has nothing to release, and a leader has nothing to wait for.
const nothing = () => {
	/* intentionally empty */
};

/**
 * Collapses simultaneous identical requests into one model call: the first is
 * the leader and generates, the others wait for it and then read what it
 * cached. A link shared on social media sends a burst of the same question;
 * without this every one of them would reach the model, and the free tier
 * allows only a handful of calls a minute.
 *
 * Every wait is bounded and a leader that never reports back is released on
 * its own, so a crashed or aborted request cannot hold the others up.
 */
export const createFlights = (timeoutMs: number) => {
	const active = new Map<string, { done: Promise<undefined> }>();

	const enter = (key: string): Flight => {
		const current = active.get(key);
		if (current) {
			return {
				leader: false,
				wait: () => within(current.done, timeoutMs, undefined),
				release: nothing,
			};
		}
		const { promise: done, resolve: finish } =
			Promise.withResolvers<undefined>();
		const entry = { done };
		active.set(key, entry);
		const release = () => {
			clearTimeout(timer);
			// A late release from an old leader must not free a newer one.
			if (active.get(key) === entry) {
				active.delete(key);
			}
			finish();
		};
		const timer = setTimeout(release, timeoutMs);
		return { leader: true, wait: () => Promise.resolve(), release };
	};

	return { enter };
};
