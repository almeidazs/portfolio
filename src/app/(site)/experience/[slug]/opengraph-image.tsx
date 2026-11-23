import { ImageResponse } from 'next/og';

import { OgCard } from '@/components/seo/og-card';
import { getCompany } from '@/features/experience/server';
import { ogSize } from '@/shared/og';
import { site } from '@/shared/site';
import type { SlugParams } from '@/types/seo';

export const alt = `Experience of ${site.author.name}`;

const Image = async ({ params }: SlugParams) => {
	const { slug } = await params;
	const company = getCompany(slug);
	return new ImageResponse(
		<OgCard
			eyebrow="Experience"
			title={
				company ? `${company.company}, chapter by chapter` : site.title
			}
		/>,
		ogSize
	);
};

export default Image;

export { getCompanyParams as generateStaticParams } from '@/features/experience/server';
export { ogContentType as contentType, ogSize as size } from '@/shared/og';
