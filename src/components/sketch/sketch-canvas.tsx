import type { SketchCanvasProps } from '@/types/sketch';

/**
 * The SVG surface, scaled to fit its frame (the frame goes edge to edge on
 * phones so labels stay legible). Strokes draw themselves as it scrolls into
 * view. An optional overlay holds real HTML controls placed over it.
 */
export const SketchCanvas = ({
	width,
	height,
	label,
	className,
	overlay,
	children,
}: SketchCanvasProps) => (
	<div className="relative mx-auto" style={{ maxWidth: width }}>
		<svg
			aria-label={label}
			className={`sketch block h-auto w-full ${className ?? ''}`}
			role="img"
			viewBox={`0 0 ${width} ${height}`}
		>
			{children}
		</svg>
		{overlay}
	</div>
);
