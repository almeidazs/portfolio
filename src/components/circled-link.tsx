import Link from 'next/link';

import { circlePath } from '@/shared/scribbles';
import type { CircledLinkProps } from '@/types/ui';

/** The page's main call to action, circled by hand. */
export const CircledLink = ({ href, children }: CircledLinkProps) => (
	<Link className="circled-link" href={href as never}>
		{children}
		<svg
			aria-hidden
			className="scribble-circle"
			preserveAspectRatio="none"
			viewBox="0 0 100 40"
		>
			<path d={circlePath} pathLength={1} />
		</svg>
	</Link>
);
