import type { Post, PostVisibility, PostYearGroup } from '@/types/blog';

/** Newest first. Pure so it can be unit-tested without loading MDX. */
export const sortPosts = (posts: readonly Post[]): Post[] =>
	posts.toSorted((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

export const visiblePosts = (
	posts: readonly Post[],
	{ includeDrafts }: PostVisibility
): Post[] =>
	sortPosts(includeDrafts ? posts : posts.filter((post) => !post.draft));

/** Newest year first; posts keep their order inside each year. */
export const groupByYear = (posts: readonly Post[]): PostYearGroup[] => {
	const groups = new Map<number, Post[]>();
	for (const post of sortPosts(posts)) {
		const year = post.publishedAt.getUTCFullYear();
		groups.set(year, [...(groups.get(year) ?? []), post]);
	}
	return [...groups].map(([year, list]) => ({ year, posts: list }));
};
