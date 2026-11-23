import { getPosts } from '@/features/blog/server';
import { buildRssFeed } from '@/shared/feed';
import { absoluteUrl, site } from '@/shared/site';

export const GET = async () => {
	const posts = await getPosts();
	const xml = buildRssFeed({
		title: site.title,
		description: site.description,
		siteUrl: site.url,
		feedUrl: absoluteUrl('/feed.xml'),
		items: posts.map((post) => ({
			title: post.title,
			description: post.description,
			url: absoluteUrl(`/blog/${post.slug}`),
			publishedAt: post.publishedAt,
		})),
	});

	return new Response(xml, {
		headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
	});
};
