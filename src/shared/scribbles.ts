/**
 * Hand-drawn strokes, authored in a stretchable viewBox. Links pick a variant
 * from their href so the same link always gets the same line.
 */
export const underlinePaths = [
	'M1 4.2 C 14 2.6, 26 5.4, 40 3.6 S 66 2.4, 80 4.4 S 95 3.4, 99 3',
	'M1 3.4 C 18 4.8, 30 2.4, 48 3.8 S 74 5, 88 3.2 S 97 3.6, 99 4.4',
	'M1 4.6 C 10 3, 28 3.2, 44 4.2 S 70 2.6, 84 3.6 S 96 4.8, 99 3.4',
] as const;

export const circlePath =
	'M58 3 C 30 1, 4 8, 3 21 C 2 34, 34 39, 58 37 C 84 35, 98 28, 97 17 C 96 7, 74 2, 44 4.5';

export const pickVariant = (seed: string, count: number): number => {
	let hash = 0;
	for (const char of seed) {
		hash = (hash * 31 + (char.codePointAt(0) ?? 0)) % 9973;
	}
	return hash % count;
};

/** Internal paths and mail links stay in the tab; other sites open a new one. */
export const isExternalHref = (href: string): boolean =>
	!(
		href.startsWith('/') ||
		href.startsWith('#') ||
		href.startsWith('mailto:')
	);

/** Links the Next router can't handle: mail links and static files on this site. */
export const isPlainHref = (href: string): boolean =>
	href.startsWith('mailto:') ||
	(href.startsWith('/') && /\.[a-z0-9]+$/iu.test(href));
