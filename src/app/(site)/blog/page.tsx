import Link from 'next/link';

import { SiteHeader } from '@/components/layout/site-header';
import { PageHeader } from '@/components/page-header';
import { Section } from '@/components/section';
import { PostList, groupByYear } from '@/features/blog';
import { getPosts } from '@/features/blog/server';
import { pageMetadata } from '@/shared/seo';

const description =
	'Notes on what I build: the decisions, the mistakes and what I would do again.';

export const metadata = pageMetadata({
	title: 'Writing',
	description,
	path: '/blog',
});

const BlogPage = async () => {
	const posts = await getPosts();
	const years = groupByYear(posts);

	return (
		<>
			<SiteHeader back={{ href: '/', label: 'Home' }} />
			<PageHeader description={description} title="Writing" />

			{posts.length === 0 ? (
				<p className="text-muted">The first post is on its way.</p>
			) : (
				<div className="flex flex-col gap-12">
					{years.map(({ year, posts: yearPosts }) => (
						<Section
							id={`posts-${year}`}
							key={year}
							// One year needs no year heading.
							label={
								years.length > 1 ? String(year) : 'All writing'
							}
						>
							<PostList detailed posts={yearPosts} />
						</Section>
					))}
				</div>
			)}

			<p className="text-muted text-small mt-10">
				Follow along via{' '}
				<Link
					className="text-text hover:text-strong underline underline-offset-4"
					href="/feed.xml"
					prefetch={false}
				>
					RSS
				</Link>
				.
			</p>
		</>
	);
};

export default BlogPage;
