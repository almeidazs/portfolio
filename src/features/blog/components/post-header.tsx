import { PageHeader } from '@/components/page-header';
import { formatDate, formatMonth } from '@/shared/format';
import type { PostHeaderProps } from '@/types/blog';

/** Title, description and one mono line: date · reading time · draft. */
export const PostHeader = ({ post }: PostHeaderProps) => {
	const updated = post.updatedAt
		? post.updatedAt.toISOString().slice(0, 7)
		: undefined;
	return (
		<PageHeader description={post.description} title={post.title}>
			<p className="text-label text-muted font-mono tabular-nums">
				<time dateTime={post.publishedAt.toISOString()}>
					{formatDate(post.publishedAt)}
				</time>
				{post.readingTime ? ` · ${post.readingTime} min read` : null}
				{updated ? ` · Updated ${formatMonth(updated)}` : null}
				{post.draft ? ' · Draft' : null}
			</p>
		</PageHeader>
	);
};
