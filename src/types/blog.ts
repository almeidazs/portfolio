import type { MdxLoader } from './mdx';

export interface PostMetadata {
	title: string;
	description: string;
	publishedAt: Date;
	updatedAt?: Date;
	draft: boolean;
	tags: string[];
}

export interface Post extends PostMetadata {
	slug: string;
	/** Minutes, computed at build time. */
	readingTime?: number;
}

export interface PostYearGroup {
	year: number;
	posts: Post[];
}

/** `content/blog/index.ts`: slug → lazy MDX import. */
export type PostRegistry = Record<string, MdxLoader>;

export interface PostVisibility {
	includeDrafts: boolean;
}

export interface PostListProps {
	posts: readonly Post[];
	/** Show each post's description under its title. */
	detailed?: boolean;
}

export interface PostHeaderProps {
	post: Post;
}

export interface PostEndProps {
	email: string;
}
