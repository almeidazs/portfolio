import { absoluteUrl } from '@/shared/site';

// A route handler rather than `robots.ts`: the metadata convention is only
// picked up at the app root, and this keeps it with the other meta routes.
// Preview deployments must never be indexed.
export const GET = () => {
	const body =
		process.env.VERCEL_ENV === 'preview'
			? 'User-agent: *\nDisallow: /\n'
			: `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`;

	return new Response(body, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
