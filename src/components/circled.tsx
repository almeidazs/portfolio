import { circlePath } from '@/shared/scribbles';
import type { CircledProps } from '@/types/ui';

/** Text circled by hand, not a link (headings, labels). */
export const Circled = ({ children }: CircledProps) => (
	<span className="circled-link">
		{children}
		<svg
			aria-hidden
			className="scribble-circle"
			preserveAspectRatio="none"
			viewBox="0 0 100 40"
		>
			<path d={circlePath} pathLength={1} />
		</svg>
	</span>
);
