import type { SketchFigureProps, SketchHintProps } from '@/types/sketch';

/** Frame for a drawing; the hint row (prompt and controls) sits inside it. */
export const SketchFigure = ({ caption, children }: SketchFigureProps) => (
	<figure className="sketch-figure">
		{children}
		<figcaption className="sr-only">{caption}</figcaption>
	</figure>
);

/** "Tap a box.": the mono line under a drawing, with its controls. */
export const SketchHint = ({ children }: SketchHintProps) => (
	<div className="text-muted mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 px-3 font-mono text-[0.8125rem] sm:px-0">
		{children}
	</div>
);
