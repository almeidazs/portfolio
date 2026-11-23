import { ImageResponse } from 'next/og';

import { OgCard } from '@/components/seo/og-card';
import { getPost } from '@/features/blog/server';
import { ogSize } from '@/shared/og';
import { site } from '@/shared/site';
import type { SlugParams } from '@/types/seo';

export const alt = `Writing by ${site.author.name}`;

const Image = async ({ params }: SlugParams) => {
	const { slug } = await params;
	const post = await getPost(slug);
	return new ImageResponse(
		<OgCard eyebrow="Writing" title={post?.title ?? site.title} />,
		ogSize
	);
};

export default Image;

export { getPostParams as generateStaticParams } from '@/features/blog/server';
export { ogContentType as contentType, ogSize as size } from '@/shared/og';
