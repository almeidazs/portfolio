const productionUrl = 'https://almeidazs.com';

const resolveSiteUrl = (): string => {
	if (process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL) {
		return `https://${process.env.VERCEL_URL}`;
	}
	if (process.env.NODE_ENV === 'development') {
		return `http://localhost:${process.env.PORT ?? '3000'}`;
	}
	return productionUrl;
};

export const site = {
	name: 'Hiago Almeida',
	handle: 'almeidazs',
	title: 'Hiago Almeida · Software Engineer',
	description:
		'Software engineer building fast, careful products for the web.',
	url: resolveSiteUrl(),
	locale: 'en_US',
	repository: 'https://github.com/almeidazs/almeidazs.com',
	// A constant keeps the footer prerenderable (no `new Date()` at render).
	copyrightYear: 2026,
	author: {
		name: 'Hiago Almeida',
		x: '@almeidazs',
	},
} as const;

/** Drafts are visible locally and on Vercel previews, never in production. */
export const showDrafts =
	process.env.NODE_ENV !== 'production' ||
	process.env.VERCEL_ENV === 'preview';

export const absoluteUrl = (path = '/'): string =>
	new URL(path, site.url).toString();
