import rough from 'roughjs';

import type {
	SketchArrowInput,
	SketchBoxInput,
	SketchLayer,
	SketchPath,
	SketchPoint,
	SketchSegment,
	SketchText,
	SketchTimeline,
	SketchTone,
} from '@/types/sketch';

/**
 * Hand-drawn geometry for diagrams. roughjs generates the wobbly strokes
 * from a fixed seed, so a drawing looks the same on every render; this runs
 * on the server and only path strings reach the browser.
 */
const generator = rough.generator();
const ROUGHNESS = 0.9;
const BOWING = 0.9;
const MONO_CHAR_WIDTH = 7.4;

// Rough paths carry 15-digit floats; one decimal is invisible and much smaller.
const compact = (d: string): string =>
	d.replaceAll(/-?\d+\.\d+/gu, (n) =>
		String(Math.round(Number(n) * 10) / 10)
	);

const toPaths = (
	drawable: ReturnType<typeof generator.line>,
	tone?: SketchTone
): SketchPath[] =>
	generator.toPaths(drawable).map((info) => ({ d: compact(info.d), tone }));

const options = (seed: number) => ({
	seed,
	roughness: ROUGHNESS,
	bowing: BOWING,
});

export const emptyLayer = (): SketchLayer => ({ paths: [], texts: [] });

export const mergeLayers = (...layers: SketchLayer[]): SketchLayer => ({
	paths: layers.flatMap((layer) => layer.paths),
	texts: layers.flatMap((layer) => layer.texts),
});

/** Width a mono label needs, padding included. */
export const labelWidth = (text: string, padding = 28): number =>
	Math.ceil(text.length * MONO_CHAR_WIDTH + padding);

const centredLabels = ({
	x,
	y,
	w,
	h,
	label,
	sub,
}: SketchBoxInput): SketchText[] => {
	const cx = x + w / 2;
	if (!sub) {
		return [
			{
				x: cx,
				y: y + h / 2 + 4,
				text: label,
				anchor: 'middle',
				tone: 'strong',
			},
		];
	}
	return [
		{
			x: cx,
			y: y + h / 2 - 3,
			text: label,
			anchor: 'middle',
			tone: 'strong',
		},
		{
			x: cx,
			y: y + h / 2 + 13,
			text: sub,
			anchor: 'middle',
			tone: 'muted',
			size: 'sm',
		},
	];
};

export const sketchBox = (input: SketchBoxInput): SketchLayer => ({
	paths: toPaths(
		generator.rectangle(
			input.x,
			input.y,
			input.w,
			input.h,
			options(input.seed)
		),
		input.tone
	),
	texts: centredLabels(input),
});

/** A database: an ellipse on top, two sides and the bottom curve. */
export const sketchCylinder = (input: SketchBoxInput): SketchLayer => {
	const { x, y, w, h, seed, tone } = input;
	const lid = 12;
	const sides = generator.linearPath(
		[
			[x, y + lid / 2],
			[x, y + h - lid / 2],
		],
		options(seed)
	);
	const right = generator.linearPath(
		[
			[x + w, y + lid / 2],
			[x + w, y + h - lid / 2],
		],
		options(seed + 1)
	);
	const bottom = generator.arc(
		x + w / 2,
		y + h - lid / 2,
		w,
		lid,
		0,
		Math.PI,
		false,
		options(seed + 2)
	);
	return {
		paths: [
			...toPaths(
				generator.ellipse(
					x + w / 2,
					y + lid / 2,
					w,
					lid,
					options(seed + 3)
				),
				tone
			),
			...toPaths(sides, tone),
			...toPaths(right, tone),
			...toPaths(bottom, tone),
		],
		texts: centredLabels({ ...input, y: y + lid / 2, h: h - lid / 2 }),
	};
};

const arrowHead = (
	tip: SketchPoint,
	from: SketchPoint,
	seed: number,
	tone?: SketchTone
): SketchPath[] => {
	const angle = Math.atan2(tip.y - from.y, tip.x - from.x);
	const size = 8;
	const spread = 0.45;
	const wing = (side: number): [number, number] => [
		tip.x - size * Math.cos(angle + side * spread),
		tip.y - size * Math.sin(angle + side * spread),
	];
	return toPaths(
		generator.linearPath([wing(1), [tip.x, tip.y], wing(-1)], {
			...options(seed),
			roughness: 0.4,
		}),
		tone
	);
};

/** A line (optionally bent) with a hand-drawn arrowhead and a mono label. */
export const sketchArrow = ({
	from,
	to,
	seed,
	bend = 0,
	label,
	labelOffset = { x: 0, y: -7 },
	dashed = false,
	tone,
}: SketchArrowInput): SketchLayer => {
	const mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
	const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
	// Bend perpendicular to the line.
	const control = {
		x: mid.x - ((to.y - from.y) / length) * bend,
		y: mid.y + ((to.x - from.x) / length) * bend,
	};
	const line =
		bend === 0
			? generator.linearPath(
					[
						[from.x, from.y],
						[to.x, to.y],
					],
					options(seed)
				)
			: generator.curve(
					[
						[from.x, from.y],
						[control.x, control.y],
						[to.x, to.y],
					],
					options(seed)
				);
	const paths = toPaths(line, tone).map((path) => ({ ...path, dashed }));
	const headFrom = bend === 0 ? from : control;
	const texts: SketchText[] = label
		? [
				{
					x: (bend === 0 ? mid.x : control.x) + labelOffset.x,
					y: (bend === 0 ? mid.y : control.y) + labelOffset.y,
					text: label,
					anchor: 'middle',
					tone: 'muted',
					size: 'sm',
				},
			]
		: [];
	return {
		paths: [...paths, ...arrowHead(to, headFrom, seed + 7, tone)],
		texts,
	};
};

/** A message to oneself: a small loop out to the right and back. */
export const sketchSelfArrow = ({
	at,
	seed,
	label,
	tone,
	labelSide = 'right',
}: {
	at: SketchPoint;
	seed: number;
	label?: string;
	tone?: SketchTone;
	/** Put the label left of the lifeline when the loop is near the edge. */
	labelSide?: 'left' | 'right';
}): SketchLayer => {
	const loop = generator.curve(
		[
			[at.x, at.y - 9],
			[at.x + 26, at.y - 10],
			[at.x + 28, at.y + 4],
			[at.x + 4, at.y + 9],
		],
		options(seed)
	);
	return {
		paths: [
			...toPaths(loop, tone),
			...arrowHead(
				{ x: at.x + 2, y: at.y + 9 },
				{ x: at.x + 20, y: at.y + 8 },
				seed,
				tone
			),
		],
		texts: label
			? [
					labelSide === 'right'
						? {
								x: at.x + 36,
								y: at.y + 4,
								text: label,
								anchor: 'start',
								tone: 'muted',
								size: 'sm',
							}
						: {
								x: at.x - 8,
								y: at.y + 4,
								text: label,
								anchor: 'end',
								tone: 'muted',
								size: 'sm',
							},
				]
			: [],
	};
};

/** A straight dashed guide, e.g. a lifeline. Not hand-drawn on purpose. */
export const sketchGuide = (
	from: SketchPoint,
	to: SketchPoint
): SketchLayer => ({
	paths: [
		{
			d: `M${from.x} ${from.y}L${to.x} ${to.y}`,
			dashed: true,
			tone: 'faint',
		},
	],
	texts: [],
});

const cubicLength = (
	from: SketchPoint,
	[c1, c2, to]: [SketchPoint, SketchPoint, SketchPoint]
): number => {
	const steps = 24;
	let length = 0;
	let previous = from;
	for (let index = 1; index <= steps; index += 1) {
		const t = index / steps;
		const u = 1 - t;
		const point = {
			x:
				u ** 3 * from.x +
				3 * u ** 2 * t * c1.x +
				3 * u * t ** 2 * c2.x +
				t ** 3 * to.x,
			y:
				u ** 3 * from.y +
				3 * u ** 2 * t * c1.y +
				3 * u * t ** 2 * c2.y +
				t ** 3 * to.y,
		};
		length += Math.hypot(point.x - previous.x, point.y - previous.y);
		previous = point;
	}
	return length;
};

const round = (value: number): string =>
	String(Math.round(value * 10_000) / 10_000);

/**
 * Turns a list of moves, waits and marked moments into a SMIL motion path
 * with key points/times (so waits hold the token still) and events stamped
 * with the time they happen. Runs on the server.
 */
export const buildTimeline = (
	start: SketchPoint,
	segments: readonly SketchSegment[],
	result: string
): SketchTimeline => {
	let d = `M${start.x} ${start.y}`;
	let at = start;
	let length = 0;
	let time = 0;
	const marks: { length: number; time: number }[] = [{ length: 0, time: 0 }];
	const events: SketchTimeline['events'] = [];

	for (const segment of segments) {
		if ('event' in segment) {
			events.push({
				id: `${segment.event}-${events.length}`,
				atMs: time,
				kind: segment.event,
				layer: segment.layer,
			});
		} else if ('holdMs' in segment) {
			time += segment.holdMs;
			marks.push({ length, time });
		} else if ('to' in segment) {
			length += Math.hypot(segment.to.x - at.x, segment.to.y - at.y);
			d += ` L${segment.to.x} ${segment.to.y}`;
			at = segment.to;
			time += segment.ms;
			marks.push({ length, time });
		} else {
			length += cubicLength(at, segment.curve);
			const [c1, c2, to] = segment.curve;
			d += ` C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${to.x} ${to.y}`;
			at = to;
			time += segment.ms;
			marks.push({ length, time });
		}
	}

	const total = Math.max(length, 1);
	const duration = Math.max(time, 1);
	return {
		path: d,
		keyPoints: marks.map((mark) => round(mark.length / total)).join(';'),
		keyTimes: marks.map((mark) => round(mark.time / duration)).join(';'),
		durationMs: duration,
		events,
		result,
	};
};

/** A box lighting up: a translucent fill plus a heavier outline. */
export const sketchHighlight = (
	input: Omit<SketchBoxInput, 'label' | 'sub'>
): SketchLayer => ({
	paths: [
		{
			d: `M${input.x} ${input.y}h${input.w}v${input.h}h${-input.w}Z`,
			tint: true,
		},
		...sketchBox({ ...input, label: '' }).paths,
	],
	texts: [],
});

/** A hand-drawn tick, its corner at (x, y). */
export const sketchCheck = (
	at: SketchPoint,
	seed: number,
	size = 12
): SketchLayer => ({
	paths: toPaths(
		generator.linearPath(
			[
				[at.x, at.y],
				[at.x + size * 0.4, at.y + size * 0.45],
				[at.x + size, at.y - size * 0.55],
			],
			{ ...options(seed), roughness: 0.6 }
		)
	),
	texts: [],
});

/** A hand-drawn cross centred on (x, y). */
export const sketchCross = (
	at: SketchPoint,
	seed: number,
	size = 10
): SketchLayer => ({
	paths: [
		...toPaths(
			generator.linearPath(
				[
					[at.x - size / 2, at.y - size / 2],
					[at.x + size / 2, at.y + size / 2],
				],
				{ ...options(seed), roughness: 0.6 }
			)
		),
		...toPaths(
			generator.linearPath(
				[
					[at.x + size / 2, at.y - size / 2],
					[at.x - size / 2, at.y + size / 2],
				],
				{ ...options(seed + 1), roughness: 0.6 }
			)
		),
	],
	texts: [],
});

/** A mono note placed anywhere (labels for timed events). */
export const sketchNote = (
	at: SketchPoint,
	text: string,
	anchor: 'end' | 'middle' | 'start' = 'start'
): SketchLayer => ({
	paths: [],
	texts: [{ x: at.x, y: at.y, text, anchor, tone: 'muted', size: 'sm' }],
});

/** A plain hand-drawn line (strike-throughs, underlines). */
export const sketchLine = (
	from: SketchPoint,
	to: SketchPoint,
	seed: number,
	tone?: SketchTone
): SketchLayer => ({
	paths: toPaths(
		generator.linearPath(
			[
				[from.x, from.y],
				[to.x, to.y],
			],
			options(seed)
		),
		tone
	),
	texts: [],
});

/** A hand-drawn circle with a patch behind it, used as a moving token. */
export const sketchDot = (radius: number, seed: number): SketchLayer => ({
	paths: [
		{
			d: `M${-radius} 0a${radius} ${radius} 0 1 0 ${radius * 2} 0a${radius} ${radius} 0 1 0 ${-radius * 2} 0`,
			background: true,
		},
		...toPaths(generator.circle(0, 0, radius * 2, options(seed))),
	],
	texts: [],
});

/** Only the strokes of a layer (to draw them in while texts fade in apart). */
export const strokesOf = (layer: SketchLayer): SketchLayer => ({
	paths: layer.paths,
	texts: [],
});

/** Only the labels of a layer. */
export const textsOf = (layer: SketchLayer): SketchLayer => ({
	paths: [],
	texts: layer.texts,
});

/**
 * A hand-drawn vertical stroke in a 10×100 box, meant to be stretched to any
 * height (`preserveAspectRatio="none"` + non-scaling stroke): a timeline rail.
 */
export const sketchRail = (seed: number): string =>
	toPaths(
		generator.linearPath(
			[
				[5, 0],
				[5, 100],
			],
			// One stroke, so the scroll-driven trace reads as a single line.
			{
				...options(seed),
				roughness: 0.6,
				bowing: 0.4,
				disableMultiStroke: true,
			}
		)
	)
		.map((path) => path.d)
		.join(' ');

/** A small hand-drawn ring in a 16×16 box: a timeline marker. */
export const sketchMarker = (seed: number): string =>
	toPaths(generator.circle(8, 8, 11, options(seed)))
		.map((path) => path.d)
		.join(' ');
