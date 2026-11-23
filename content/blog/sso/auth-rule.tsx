import { SketchFigure } from '@/components/sketch/sketch-figure';
import { SketchGate } from '@/components/sketch/sketch-gate';
import {
	buildTimeline,
	mergeLayers,
	sketchBox,
	sketchCheck,
	sketchCross,
	sketchDot,
	sketchGuide,
	sketchLine,
	sketchNote,
	strokesOf,
	textsOf,
} from '@/shared/sketch';
import type { SketchGateRow, SketchLayer, SketchSegment } from '@/types/sketch';

const WIDTH = 470;
const HEIGHT = 392;
const RAIL = 22;
const BOX_X = 44;
const CODE_X = 76;
const FIRST_ROW = 88;
const ROW = 44;
const CHAR = 7.55;

// Each line of the rule, and what it means when it's false.
const conditions: [string, string][] = [
	['account.active &&', 'The account is disabled.'],
	[
		'app.accessGranted &&',
		'This person was never given access to this system.',
	],
	['membership.validFor(schoolId) &&', 'No valid membership at this school.'],
	[
		"permissions.includes('students.read') &&",
		"The role doesn't grant students.read.",
	],
	[
		'(await resourceBelongsTo(studentId, schoolId)) &&',
		"That student isn't from this school.",
	],
	[
		'authIsRecentEnough(permission, session.authTime);',
		'Signed in too long ago for this. Sign in again.',
	],
];

const rowY = (index: number) => FIRST_ROW + index * ROW;
const VERDICT_Y = rowY(conditions.length) + 4;

const base: SketchLayer = mergeLayers(
	sketchNote(
		{ x: BOX_X, y: 30 },
		'// Deny by default: each line is a necessary condition.'
	),
	{ paths: [], texts: [{ x: BOX_X, y: 56, text: 'const allowed =' }] },
	sketchGuide({ x: RAIL, y: 40 }, { x: RAIL, y: VERDICT_Y + 14 }),
	...conditions.map(([code], index) =>
		mergeLayers(
			sketchBox({
				x: BOX_X,
				y: rowY(index) - 13,
				w: 18,
				h: 18,
				label: '',
				seed: 200 + index,
				tone: 'muted',
			}),
			{
				paths: [],
				texts: [{ x: CODE_X, y: rowY(index) + 1, text: code }],
			}
		)
	)
);

const rows: SketchGateRow[] = conditions.map(([code], index) => ({
	label: code.replace(/\s*(?:&&|;)$/u, ''),
	hit: {
		x: BOX_X - 8,
		y: rowY(index) - 22,
		w: CODE_X + code.length * CHAR - BOX_X + 16,
		h: 36,
	},
	struck: sketchLine(
		{ x: CODE_X - 4, y: rowY(index) - 3 },
		{ x: CODE_X + code.length * CHAR, y: rowY(index) - 5 },
		300 + index
	),
}));

const token = sketchDot(7, 90);

const check = (index: number): SketchSegment => ({
	event: 'draw',
	layer: sketchCheck({ x: BOX_X + 3, y: rowY(index) - 2 }, 400 + index),
});

const allowedBox = sketchBox({
	x: BOX_X,
	y: VERDICT_Y - 16,
	w: 150,
	h: 34,
	label: '200 · allowed',
	seed: 500,
});

const timeline = (stopAt: number) => {
	const segments: SketchSegment[] = [{ holdMs: 300 }];
	const passed = Math.min(stopAt, conditions.length);
	for (let index = 0; index < passed; index += 1) {
		segments.push(
			{ to: { x: RAIL, y: rowY(index) }, ms: 650 },
			check(index),
			{ holdMs: 350 }
		);
	}
	if (stopAt < conditions.length) {
		segments.push(
			{ to: { x: RAIL, y: rowY(stopAt) }, ms: 650 },
			{
				event: 'draw',
				layer: sketchCross(
					{ x: BOX_X + 9, y: rowY(stopAt) - 4 },
					450 + stopAt
				),
			},
			{
				event: 'show',
				layer: sketchNote(
					{ x: BOX_X, y: VERDICT_Y + 6 },
					'403 · denied, nothing else is checked'
				),
			},
			{ holdMs: 500 }
		);
		return buildTimeline(
			{ x: RAIL, y: 40 },
			segments,
			`Denied. ${conditions[stopAt]?.[1] ?? ''}`
		);
	}
	segments.push(
		{ to: { x: RAIL, y: VERDICT_Y }, ms: 650 },
		{ event: 'draw', layer: strokesOf(allowedBox) },
		{ event: 'show', layer: textsOf(allowedBox) },
		{ holdMs: 500 }
	);
	return buildTimeline(
		{ x: RAIL, y: 40 },
		segments,
		'Allowed: every line held.'
	);
};

// One timeline per place the request can stop, plus "allowed" last.
const timelines = Array.from({ length: conditions.length + 1 }, (_, stopAt) =>
	timeline(stopAt)
);

/** The authorization rule as a gate: switch lines off, then run a request. */
export const AuthRule = () => (
	<SketchFigure caption="Authorization rule: six conditions, each necessary, checked in order; the request stops at the first one that fails">
		<SketchGate
			base={base}
			height={HEIGHT}
			label="Authorization rule with six necessary conditions"
			prompt="Tap a line to make it false, then run a request."
			rows={rows}
			runLabel="Run a request"
			timelines={timelines}
			token={token}
			width={WIDTH}
		/>
	</SketchFigure>
);
