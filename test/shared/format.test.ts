import { describe, expect, test } from 'bun:test';

import { formatMonth, formatMonthRange } from '@/shared/format';

describe('formatMonth', () => {
	test('formats YYYY-MM as a short month and year', () => {
		expect(formatMonth('2026-07')).toBe('Jul 2026');
	});
});

describe('formatMonthRange', () => {
	test('renders an open-ended range as Now', () => {
		expect(formatMonthRange('2026-07')).toBe('Jul 2026 – Now');
	});

	test('renders a closed range', () => {
		expect(formatMonthRange('2026-02', '2026-05')).toBe(
			'Feb 2026 – May 2026'
		);
	});
});
