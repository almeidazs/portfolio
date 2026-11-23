import { ImageResponse } from 'next/og';

import { IconMark } from '@/components/seo/icon-mark';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

const AppleIcon = () => new ImageResponse(<IconMark radius={0} />, size);

export default AppleIcon;
