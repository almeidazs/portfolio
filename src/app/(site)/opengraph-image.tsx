import { ImageResponse } from 'next/og';

import { OgCard } from '@/components/seo/og-card';
import { ogSize } from '@/shared/og';
import { site } from '@/shared/site';

export const alt = site.title;

const Image = () => new ImageResponse(<OgCard title={site.title} />, ogSize);

export default Image;

export { ogContentType as contentType, ogSize as size } from '@/shared/og';
