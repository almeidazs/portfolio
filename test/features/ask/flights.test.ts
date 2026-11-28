import { describe, expect, test } from 'bun:test';

import { createFlights } from '@/features/ask/lib/flights';

const pause = (ms: number) => Bun.sleep(ms);

describe('createFlights', () => {
	test('the first request for a key leads, the rest follow it', () => {
		const flights = createFlights(1000);
		const first = flights.enter('k');
		const second = flights.enter('k');
		expect(first.leader).toBe(true);
		expect(second.leader).toBe(false);
		expect(flights.enter('other').leader).toBe(true);
		first.release();
	});

	test('followers wake up when the leader finishes', async () => {
		const flights = createFlights(1000);
		const leader = flights.enter('k');
		const follower = flights.enter('k');
		let woke = false;
		const waiting = (async () => {
			await follower.wait();
			woke = true;
		})();
		await pause(20);
		expect(woke).toBe(false);
		leader.release();
		await waiting;
		expect(woke).toBe(true);
	});

	test('a follower stops waiting after the timeout, so a stuck leader cannot block it', async () => {
		const flights = createFlights(40);
		flights.enter('k');
		const started = Date.now();
		await flights.enter('k').wait();
		expect(Date.now() - started).toBeLessThan(400);
	});

	test('a finished key can lead again, and releasing twice is harmless', () => {
		const flights = createFlights(1000);
		const first = flights.enter('k');
		first.release();
		first.release();
		expect(flights.enter('k').leader).toBe(true);
	});

	test('a leader that never reports back is released by itself', async () => {
		const flights = createFlights(30);
		flights.enter('k');
		await pause(80);
		expect(flights.enter('k').leader).toBe(true);
	});

	test('a late release from an old leader does not free a newer one', async () => {
		const flights = createFlights(30);
		const old = flights.enter('k');
		await pause(80);
		const current = flights.enter('k');
		expect(current.leader).toBe(true);
		old.release();
		expect(flights.enter('k').leader).toBe(false);
		current.release();
	});
});
