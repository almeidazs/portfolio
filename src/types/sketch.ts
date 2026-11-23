import type { CSSProperties, ReactNode } from 'react';

export interface SketchPoint {
	x: number;
	y: number;
}

/** Stroke weight in the theme: strong ink, muted ink or a faint guide. */
export type SketchTone = 'faint' | 'muted' | 'strong';

export interface SketchPath {
	d: string;
	tone?: SketchTone;
	/** Dashed guides (lifelines) never "draw in". */
	dashed?: boolean;
	/** Solid fill (arrowheads, the envelope), not a stroke. */
	filled?: boolean;
	/** Painted in the frame colour, to hide lines underneath (the envelope). */
	background?: boolean;
	/** A translucent highlight fill (a box lighting up). */
	tint?: boolean;
}

export interface SketchText {
	x: number;
	y: number;
	text: string;
	anchor?: 'end' | 'middle' | 'start';
	tone?: SketchTone;
	size?: 'md' | 'sm';
}

/** A set of strokes and labels drawn together. */
export interface SketchLayer {
	paths: SketchPath[];
	texts: SketchText[];
}

export interface SketchBoxInput {
	x: number;
	y: number;
	w: number;
	h: number;
	label: string;
	sub?: string;
	seed: number;
	tone?: SketchTone;
}

export interface SketchArrowInput {
	from: SketchPoint;
	to: SketchPoint;
	seed: number;
	/** Bends the line sideways by this many units (0 = straight). */
	bend?: number;
	label?: string;
	labelOffset?: SketchPoint;
	dashed?: boolean;
	tone?: SketchTone;
}

export interface SketchSize {
	width: number;
	height: number;
	/** What the drawing shows, for screen readers. */
	label: string;
}

export interface SketchFigureProps {
	caption: string;
	children: ReactNode;
}

export interface SketchLayerViewProps {
	layer: SketchLayer;
	className?: string;
	style?: CSSProperties;
}

export interface SketchCanvasProps extends SketchSize {
	children: ReactNode;
	className?: string;
	/** HTML laid over the drawing (tap targets), positioned in % of it. */
	overlay?: ReactNode;
}

export interface SketchHintProps {
	children: ReactNode;
}

export interface SketchStep {
	layer: SketchLayer;
	note: string;
}

export interface SketchStepsProps extends SketchSize {
	base: SketchLayer;
	steps: SketchStep[];
}

export interface SketchNode {
	id: string;
	label: string;
	layer: SketchLayer;
	/** Tap target, in drawing units. */
	hit: { x: number; y: number; w: number; h: number };
	note: string;
}

export interface SketchEdge {
	from: string;
	to: string;
	layer: SketchLayer;
}

export interface SketchTapProps extends SketchSize {
	nodes: SketchNode[];
	edges: SketchEdge[];
	prompt: string;
}

/**
 * How a timed event shows up: `flash` lights a box up and leaves it lit,
 * `draw` draws strokes in, `show` fades in and stays, `blip` appears and
 * fades out again.
 */
export type SketchEventKind = 'blip' | 'draw' | 'flash' | 'show';

export interface SketchEvent {
	/** Stable within its timeline (events are created in a fixed order). */
	id: string;
	atMs: number;
	kind: SketchEventKind;
	layer: SketchLayer;
}

/** One run of a token along a drawing: where it goes, when, and what happens. */
export interface SketchTimeline {
	/** Smooth path the token follows (SMIL `animateMotion`). */
	path: string;
	keyPoints: string;
	keyTimes: string;
	durationMs: number;
	events: SketchEvent[];
	/** Shown under the drawing when the run ends. */
	result: string;
}

/** A piece of a run, in order: move, curve, wait, or mark the moment. */
export type SketchSegment =
	| { to: SketchPoint; ms: number }
	| { curve: [SketchPoint, SketchPoint, SketchPoint]; ms: number }
	| { holdMs: number }
	| { event: SketchEventKind; layer: SketchLayer };

export interface SketchRunProps {
	timeline: SketchTimeline;
	token: SketchLayer;
}

export interface SketchTravelProps extends SketchSize {
	base: SketchLayer;
	/** The envelope, drawn around (0, 0). */
	token: SketchLayer;
	ok: SketchTimeline;
	failing: SketchTimeline;
	sendLabel: string;
	failLabel: string;
	prompt: string;
}

export interface SketchGateRow {
	/** Accessible name of the condition, e.g. `account.active`. */
	label: string;
	hit: { x: number; y: number; w: number; h: number };
	/** Drawn over the row while the condition is switched off. */
	struck: SketchLayer;
}

export interface SketchGateProps extends SketchSize {
	base: SketchLayer;
	token: SketchLayer;
	rows: SketchGateRow[];
	/** One per row (the request stops there) plus a last one: allowed. */
	timelines: SketchTimeline[];
	runLabel: string;
	prompt: string;
}
