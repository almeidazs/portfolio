import { fileURLToPath } from 'node:url';

import createMDX from '@next/mdx';
import { withBotId } from 'botid/next/config';
import type { NextConfig } from 'next';

const securityHeaders = [
	{
		key: 'Strict-Transport-Security',
		value: 'max-age=63072000; includeSubDomains; preload',
	},
	{ key: 'X-Content-Type-Options', value: 'nosniff' },
	{ key: 'X-Frame-Options', value: 'DENY' },
	{ key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
	{
		key: 'Permissions-Policy',
		value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
	},
];

const nextConfig: NextConfig = {
	cacheComponents: true,
	partialPrefetching: true,
	pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
	poweredByHeader: false,
	// Don't let `next dev` write its managed block into AGENTS.md.
	agentRules: false,
	reactStrictMode: true,
	typedRoutes: true,
	// The assistant reads content/ as text at runtime (see features/ask).
	outputFileTracingIncludes: {
		'/api/ask': ['./content/**/*.{md,mdx}'],
	},
	headers: () =>
		Promise.resolve([{ source: '/:path*', headers: securityHeaders }]),
};

// The MDX loader resolves plugins from its own directory, so local plugins
// need an absolute path.
const readingTimePlugin = fileURLToPath(
	new URL('src/shared/remark-reading-time.mjs', import.meta.url)
);

// Turbopack runs plugins in Rust, so they are referenced by name and their
// options must be serialisable.
const withMDX = createMDX({
	options: {
		remarkPlugins: ['remark-gfm', readingTimePlugin],
		rehypePlugins: [
			'rehype-slug',
			[
				'rehype-pretty-code',
				{
					defaultLang: { block: 'plaintext' },
					keepBackground: false,
					theme: 'github-dark',
				},
			],
		],
	},
});

export default withBotId(withMDX(nextConfig));
