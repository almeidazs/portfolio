import type { SketchLayerViewProps, SketchPath } from '@/types/sketch';

const pathClass = (path: SketchPath): string => {
	if (path.background) {
		return 'sketch-bg';
	}
	if (path.tint) {
		return 'sketch-tint';
	}
	const kind = path.dashed ? 'sketch-dashed' : 'sketch-stroke';
	return `sketch-${path.tone ?? 'strong'} ${kind}${path.filled ? ' sketch-filled' : ''}`;
};

/** Strokes and labels of one layer. Works in server and client trees. */
export const SketchLayerView = ({
	layer,
	className,
	style,
}: SketchLayerViewProps) => (
	<g className={className} style={style}>
		{layer.paths.map((path, index) => (
			<path
				className={pathClass(path)}
				d={path.d}
				// Paths are static geometry, so their order is their identity.
				// oxlint-disable-next-line react/no-array-index-key
				key={index}
				pathLength={
					path.dashed || path.background || path.tint ? undefined : 1
				}
			/>
		))}
		{layer.texts.map((text) => (
			<text
				className={`sketch-text sketch-${text.tone ?? 'strong'} sketch-text-${text.size ?? 'md'}`}
				key={`${text.x}:${text.y}:${text.text}`}
				textAnchor={text.anchor ?? 'start'}
				x={text.x}
				y={text.y}
			>
				{text.text}
			</text>
		))}
	</g>
);
