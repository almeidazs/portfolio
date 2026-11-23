// Merges with the `*.mdx` declaration from @types/mdx: posts also export
// their frontmatter as a plain object, validated at load time.
declare module '*.mdx' {
	export const metadata: unknown;
	/** Minutes, added by src/shared/remark-reading-time.mjs. */
	export const readingTime: number;
}
