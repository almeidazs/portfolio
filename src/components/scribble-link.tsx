import Link from 'next/link';

import {
	isExternalHref,
	isPlainHref,
	pickVariant,
	underlinePaths,
} from '@/shared/scribbles';
import type { ScribbleLinkProps } from '@/types/ui';

/** A link underlined by a hand-drawn stroke that re-traces on hover. */
export const ScribbleLink = ({
	href,
	children,
	download = false,
}: ScribbleLinkProps) => {
	const path = underlinePaths[pickVariant(href, underlinePaths.length)];
	const body = (
		<>
			{children}
			<svg
				aria-hidden
				className="scribble-underline"
				preserveAspectRatio="none"
				viewBox="0 0 100 7"
			>
				<path d={path} pathLength={1} />
			</svg>
		</>
	);

	if (download || isPlainHref(href)) {
		return (
			<a
				className="scribble-link"
				download={download || undefined}
				href={href}
			>
				{body}
			</a>
		);
	}
	if (isExternalHref(href)) {
		return (
			<a
				className="scribble-link"
				href={href}
				rel="noopener noreferrer"
				target="_blank"
			>
				{body}
			</a>
		);
	}
	return (
		// Authored hrefs (MDX, content) cannot be typed routes.
		<Link className="scribble-link" href={href as never}>
			{body}
		</Link>
	);
};
