import type { StarCountProps } from '@/types/project';

import { getStarCount } from '../lib/stars';

const starFormat = new Intl.NumberFormat('en-US');

/** `<Stars repo="owner/name" fallback={376} />` inside a case study's MDX. */
export const StarCount = async ({ repo, fallback }: StarCountProps) => {
	const stars = await getStarCount({ repo, fallback });
	return <span className="tabular-nums">{starFormat.format(stars)}</span>;
};
