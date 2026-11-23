import type { MDXContent } from 'mdx/types';

export interface MdxModule {
	default: MDXContent;
	metadata?: unknown;
	readingTime?: number;
}

export type MdxLoader = () => Promise<MdxModule>;
