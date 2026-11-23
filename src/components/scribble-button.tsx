import { pickVariant, underlinePaths } from '@/shared/scribbles';
import type { ScribbleButtonProps } from '@/types/ui';

/** A button that looks like a scribble link: for actions inside prose. */
export const ScribbleButton = ({
	children,
	onClick,
	disabled = false,
}: ScribbleButtonProps) => {
	const seed = typeof children === 'string' ? children : 'button';
	const path = underlinePaths[pickVariant(seed, underlinePaths.length)];
	return (
		<button
			className="scribble-link cursor-pointer disabled:cursor-not-allowed"
			disabled={disabled}
			onClick={onClick}
			type="button"
		>
			{children}
			<svg
				aria-hidden
				className="scribble-underline"
				preserveAspectRatio="none"
				viewBox="0 0 100 7"
			>
				<path d={path} pathLength={1} />
			</svg>
		</button>
	);
};
