import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { SiteHeader } from '@/components/layout/site-header';
import { JsonLd } from '@/components/seo/json-ld';
import { PostEnd, PostHeader } from '@/features/blog';
import { getPost, getPostContent } from '@/features/blog/server';
import { getProfile } from '@/features/profile/server';
import { pageMetadata } from '@/shared/seo';
import { absoluteUrl, site } from '@/shared/site';
import type { SlugParams } from '@/types/seo';

export const generateMetadata = async ({
	params,
}: SlugParams): Promise<Metadata> => {
	const { slug } = await params;
	const post = await getPost(slug);
	if (!post) {
		return {};
	}
	return pageMetadata({
		title: post.title,
		description: post.description,
		path: `/blog/${post.slug}`,
		openGraph: {
			type: 'article',
			publishedTime: post.publishedAt.toISOString(),
			modifiedTime: post.updatedAt?.toISOString(),
			authors: [site.author.name],
			tags: post.tags,
		},
	});
};

const Article = async ({ params }: SlugParams) => {
	const { slug } = await params;
	const post = await getPost(slug);
	const Content = post ? await getPostContent(slug) : undefined;
	if (!(post && Content)) {
		notFound();
	}

	return (
		<article>
			<PostHeader post={post} />
			<div className="[&>:first-child]:mt-0">
				<Content />
			</div>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'BlogPosting',
					headline: post.title,
					description: post.description,
					datePublished: post.publishedAt.toISOString(),
					dateModified: (
						post.updatedAt ?? post.publishedAt
					).toISOString(),
					url: absoluteUrl(`/blog/${post.slug}`),
					author: {
						'@type': 'Person',
						name: site.author.name,
						url: site.url,
					},
				}}
			/>
			<PostEnd email={getProfile().email} />
		</article>
	);
};

// `params` is awaited inside Suspense so the route keeps a static shell.
const PostPage = ({ params }: SlugParams) => (
	<>
		<SiteHeader back={{ href: '/blog', label: 'Writing' }} />
		<Suspense>
			<Article params={params} />
		</Suspense>
	</>
);

export default PostPage;

export { getPostParams as generateStaticParams } from '@/features/blog/server';
