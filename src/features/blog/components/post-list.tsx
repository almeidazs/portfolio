import { IndexRow } from '@/components/index-row';
import { formatShortDate } from '@/shared/format';
import type { PostListProps } from '@/types/blog';

/** Posts as rows: title, optional description, month and year on the right. */
export const PostList = ({ posts, detailed = false }: PostListProps) =>
	posts.map((post) => (
		<IndexRow
			description={detailed ? post.description : undefined}
			href={`/blog/${post.slug}`}
			key={post.slug}
			meta={
				<time dateTime={post.publishedAt.toISOString()}>
					{post.draft ? 'Draft · ' : ''}
					{formatShortDate(post.publishedAt)}
				</time>
			}
			title={post.title}
		/>
	));
