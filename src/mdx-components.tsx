import type { MDXComponents } from 'mdx/types';

import { mdxComponents } from '@/components/mdx/mdx-components';

// Required by @next/mdx. The actual mapping lives in components/mdx.
export const useMDXComponents = (): MDXComponents => mdxComponents;
