import 'server-only';
import { posts as registry } from '@content/blog';
import type { MDXContent } from 'mdx/types';
import { cache } from 'react';

import { showDrafts } from '@/shared/site';
import type { Post } from '@/types/blog';

import { postMetadataSchema } from '../schema';
import { visiblePosts } from './collection';

// A Map avoids prototype keys such as `constructor` resolving as slugs.
const loaders = new Map(Object.entries(registry));

const loadPost = cache(async (slug: string) => {
	const load = loaders.get(slug);
	if (!load) {
		return;
	}
	const mod = await load();
	const result = postMetadataSchema.safeParse(mod.metadata);
	if (!result.success) {
		throw new Error(
			`Invalid metadata in content/blog/${slug}/post.mdx: ${result.error.message}`
		);
	}
	const post: Post = { slug, ...result.data, readingTime: mod.readingTime };
	return { post, Content: mod.default };
});

/** Every registered post, drafts included. */
export const getAllPosts = async (): Promise<Post[]> => {
	const loaded = await Promise.all([...loaders.keys()].map(loadPost));
	return visiblePosts(
		loaded.flatMap((entry) => (entry ? [entry.post] : [])),
		{ includeDrafts: true }
	);
};

/** Posts that should be listed in the current environment. */
export const getPosts = async (): Promise<Post[]> => {
	const posts = await getAllPosts();
	return visiblePosts(posts, { includeDrafts: showDrafts });
};

/**
 * Static params for `/blog/[slug]`. Drafts are included and 404 in
 * production through `getPost`, so an all-draft blog still has the single
 * param Cache Components requires.
 */
export const getPostParams = (): { slug: string }[] =>
	[...loaders.keys()].map((slug) => ({ slug }));

export const getPost = async (slug: string): Promise<Post | undefined> => {
	const entry = await loadPost(slug);
	if (!entry || (entry.post.draft && !showDrafts)) {
		return;
	}
	return entry.post;
};

export const getPostContent = async (
	slug: string
): Promise<MDXContent | undefined> => {
	const entry = await loadPost(slug);
	return entry?.Content;
};
