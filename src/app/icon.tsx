import { ImageResponse } from 'next/og';

import { IconMark } from '@/components/seo/icon-mark';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

const Icon = () => new ImageResponse(<IconMark radius={7} />, size);

export default Icon;
