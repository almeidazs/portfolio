import { ImageResponse } from 'next/og';

import { OgCard } from '@/components/seo/og-card';
import { getProject } from '@/features/projects/server';
import { ogSize } from '@/shared/og';
import { site } from '@/shared/site';
import type { SlugParams } from '@/types/seo';

export const alt = `Project by ${site.author.name}`;

const Image = async ({ params }: SlugParams) => {
	const { slug } = await params;
	const project = getProject(slug);
	return new ImageResponse(
		<OgCard eyebrow="Project" title={project?.name ?? site.title} />,
		ogSize
	);
};

export default Image;

export { getCaseStudyParams as generateStaticParams } from '@/features/projects/server';
export { ogContentType as contentType, ogSize as size } from '@/shared/og';
