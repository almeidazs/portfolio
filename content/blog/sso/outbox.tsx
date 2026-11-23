import { SketchFigure } from '@/components/sketch/sketch-figure';
import { SketchTravel } from '@/components/sketch/sketch-travel';
import {
	buildTimeline,
	mergeLayers,
	sketchArrow,
	sketchBox,
	sketchCheck,
	sketchCylinder,
	sketchHighlight,
	sketchNote,
} from '@/shared/sketch';
import type {
	SketchBoxInput,
	SketchLayer,
	SketchSegment,
} from '@/types/sketch';

const WIDTH = 520;
const HEIGHT = 620;
const CX = 260;

const boxes = {
	change: {
		x: CX - 80,
		y: 14,
		w: 160,
		h: 40,
		label: 'Account change',
		seed: 1,
	},
	tx: {
		x: CX - 90,
		y: 86,
		w: 180,
		h: 40,
		label: 'Same transaction',
		seed: 2,
	},
	store: {
		x: CX - 95,
		y: 158,
		w: 190,
		h: 62,
		label: 'Event + pending',
		sub: 'deliveries',
		seed: 3,
	},
	worker: {
		x: CX - 112,
		y: 252,
		w: 224,
		h: 48,
		label: 'Worker claims pending',
		sub: 'FOR UPDATE SKIP LOCKED',
		seed: 4,
	},
	queue: {
		x: CX - 100,
		y: 332,
		w: 200,
		h: 48,
		label: 'Queue',
		sub: 'deterministic jobId',
		seed: 5,
	},
	delivery: {
		x: CX - 100,
		y: 412,
		w: 200,
		h: 48,
		label: 'Signed HTTP delivery',
		sub: 'HMAC-SHA256',
		seed: 6,
	},
	delivered: { x: 60, y: 528, w: 150, h: 40, label: 'Delivered', seed: 7 },
	retry: {
		x: 300,
		y: 528,
		w: 170,
		h: 40,
		label: 'Retry with backoff',
		seed: 8,
	},
} satisfies Record<string, SketchBoxInput>;

const base: SketchLayer = mergeLayers(
	sketchBox(boxes.change),
	sketchBox(boxes.tx),
	sketchCylinder(boxes.store),
	sketchBox(boxes.worker),
	sketchBox(boxes.queue),
	sketchBox(boxes.delivery),
	sketchBox(boxes.delivered),
	sketchBox(boxes.retry),
	sketchArrow({ from: { x: CX, y: 58 }, to: { x: CX, y: 82 }, seed: 11 }),
	sketchArrow({ from: { x: CX, y: 130 }, to: { x: CX, y: 156 }, seed: 12 }),
	sketchArrow({ from: { x: CX, y: 224 }, to: { x: CX, y: 248 }, seed: 13 }),
	sketchArrow({ from: { x: CX, y: 304 }, to: { x: CX, y: 328 }, seed: 14 }),
	sketchArrow({ from: { x: CX, y: 384 }, to: { x: CX, y: 408 }, seed: 15 }),
	sketchArrow({
		from: { x: CX - 50, y: 464 },
		to: { x: 140, y: 524 },
		seed: 16,
		label: '2xx',
		labelOffset: { x: -18, y: 0 },
	}),
	sketchArrow({
		from: { x: CX + 30, y: 464 },
		to: { x: 370, y: 524 },
		seed: 17,
		label: 'temporary failure',
		labelOffset: { x: -62, y: 20 },
	}),
	sketchArrow({
		from: { x: 440, y: 524 },
		to: { x: CX + 104, y: 440 },
		seed: 18,
		bend: 30,
	})
);

// An envelope: a filled patch to hide lines underneath, its outline and flap.
const token: SketchLayer = {
	paths: [
		{ d: 'M-11 -8H11V8H-11Z', background: true },
		...sketchBox({ x: -11, y: -8, w: 22, h: 16, label: '', seed: 40 })
			.paths,
		...sketchArrow({
			from: { x: -10, y: -7 },
			to: { x: 0, y: 1 },
			seed: 41,
		}).paths.slice(0, 1),
		...sketchArrow({
			from: { x: 10, y: -7 },
			to: { x: 0, y: 1 },
			seed: 42,
		}).paths.slice(0, 1),
	],
	texts: [],
};

const flash = (box: SketchBoxInput): SketchSegment => ({
	event: 'flash',
	layer: sketchHighlight(box),
});
const note = (
	x: number,
	y: number,
	text: string,
	kind: 'blip' | 'show' = 'blip',
	anchor: 'middle' | 'start' = 'start'
): SketchSegment => ({
	event: kind,
	layer: sketchNote({ x, y }, text, anchor),
});

// The trip every change makes, slow enough to follow.
const trunk: SketchSegment[] = [
	flash(boxes.change),
	{ holdMs: 500 },
	{ to: { x: CX, y: 106 }, ms: 800 },
	flash(boxes.tx),
	note(CX + 100, 110, 'BEGIN … COMMIT'),
	{ holdMs: 500 },
	{ to: { x: CX, y: 189 }, ms: 800 },
	flash(boxes.store),
	note(CX + 105, 193, 'committed'),
	{ holdMs: 700 },
	{ to: { x: CX, y: 276 }, ms: 800 },
	flash(boxes.worker),
	note(CX + 122, 280, 'claimed'),
	{ holdMs: 500 },
	{ to: { x: CX, y: 356 }, ms: 800 },
	flash(boxes.queue),
	note(CX + 110, 360, 'enqueued once'),
	{ holdMs: 500 },
	{ to: { x: CX, y: 436 }, ms: 800 },
	flash(boxes.delivery),
	note(CX + 110, 440, 'signed'),
	{ holdMs: 500 },
];

const arrive: SketchSegment[] = [
	{ to: { x: 135, y: 512 }, ms: 900 },
	flash(boxes.delivered),
	{ event: 'draw', layer: sketchCheck({ x: 186, y: 548 }, 60) },
	{ holdMs: 300 },
];

const START = { x: CX, y: 34 };

const ok = buildTimeline(
	START,
	[...trunk, ...arrive],
	'Delivered. The system dedupes on webhook-id.'
);

const failing = buildTimeline(
	START,
	[
		...trunk,
		{ to: { x: 385, y: 512 }, ms: 900 },
		flash(boxes.retry),
		note(385, 592, 'backoff + jitter…', 'blip', 'middle'),
		{ holdMs: 1800 },
		{
			curve: [
				{ x: 470, y: 500 },
				{ x: 450, y: 450 },
				{ x: CX + 60, y: 436 },
			],
			ms: 1200,
		},
		flash(boxes.delivery),
		note(CX + 110, 440, 'same webhook-id'),
		{ holdMs: 600 },
		...arrive,
	],
	'Failed, waited with backoff and jitter, retried with the same webhook-id, then delivered. No duplicate.'
);

/** The transactional outbox, with an envelope you can send (and fail). */
export const Outbox = () => (
	<SketchFigure caption="Transactional outbox, from the database commit to the signed delivery to the client system">
		<SketchTravel
			base={base}
			failLabel="make the client fail"
			failing={failing}
			height={HEIGHT}
			label="Transactional outbox: account change, same transaction, event and pending deliveries, worker, queue, signed delivery, delivered or retry"
			ok={ok}
			prompt="Watch one go out, then make it fail."
			sendLabel="Send a change"
			token={token}
			width={WIDTH}
		/>
	</SketchFigure>
);
