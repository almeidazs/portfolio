import type { MetadataRoute } from 'next';

import { getPosts } from '@/features/blog/server';
import { getCompanyParams } from '@/features/experience/server';
import { getCaseStudyParams } from '@/features/projects/server';
import { absoluteUrl } from '@/shared/site';

const staticRoutes = [
	'/',
	'/experience',
	'/projects',
	'/blog',
	'/ask',
] as const;

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
	const posts = await getPosts();

	return [
		...staticRoutes.map((route) => ({ url: absoluteUrl(route) })),
		...getCaseStudyParams().map(({ slug }) => ({
			url: absoluteUrl(`/projects/${slug}`),
		})),
		...getCompanyParams().map(({ slug }) => ({
			url: absoluteUrl(`/experience/${slug}`),
		})),
		...posts.map((post) => ({
			url: absoluteUrl(`/blog/${post.slug}`),
			lastModified: post.updatedAt ?? post.publishedAt,
		})),
	];
};

export default sitemap;
