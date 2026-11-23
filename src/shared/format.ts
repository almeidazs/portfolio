const longDate = new Intl.DateTimeFormat('en-US', {
	day: 'numeric',
	month: 'long',
	timeZone: 'UTC',
	year: 'numeric',
});

const monthYear = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	timeZone: 'UTC',
	year: 'numeric',
});

export const formatDate = (date: Date): string => longDate.format(date);

export const formatShortDate = (date: Date): string => monthYear.format(date);

/** `2026-07` → `Jul 2026` */
export const formatMonth = (yearMonth: string): string =>
	monthYear.format(new Date(`${yearMonth}-01T00:00:00Z`));

/** `2026-02`, `2026-05` → `Feb 2026 – May 2026`; no end → `… – Now`. */
export const formatMonthRange = (start: string, end?: string): string =>
	`${formatMonth(start)} – ${end ? formatMonth(end) : 'Now'}`;
