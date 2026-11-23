import type { PostRegistry } from '@/types/blog';

// One line per post. Static imports keep every post statically analysable:
// no filesystem reads at runtime and no dynamic import paths.
export const posts = {
	sso: () => import('./sso/post.mdx'),
} satisfies PostRegistry;
