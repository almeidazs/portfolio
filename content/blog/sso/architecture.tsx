import { SketchFigure } from '@/components/sketch/sketch-figure';
import { SketchTap } from '@/components/sketch/sketch-tap';
import { sketchArrow, sketchBox, sketchCylinder } from '@/shared/sketch';
import type { SketchEdge, SketchNode } from '@/types/sketch';

const WIDTH = 520;
const HEIGHT = 560;
const CX = 260;

const box = (
	id: string,
	x: number,
	y: number,
	w: number,
	h: number,
	label: string,
	sub: string | undefined,
	seed: number,
	note: string,
	cylinder = false
): SketchNode => ({
	id,
	label,
	note,
	hit: { x: x - 6, y: y - 6, w: w + 12, h: h + 12 },
	layer: (cylinder ? sketchCylinder : sketchBox)({
		x,
		y,
		w,
		h,
		label,
		sub,
		seed,
	}),
});

const nodes: SketchNode[] = [
	box(
		'browser',
		CX - 75,
		14,
		150,
		40,
		'Browser',
		undefined,
		1,
		'Everything happens on one origin, so the central session lives in a host-only cookie.'
	),
	box(
		'portal',
		CX - 90,
		96,
		180,
		50,
		'Next.js portal',
		'screens + proxy',
		2,
		'Login, consent, My account and the admin panel. It forwards the auth routes to the API, host headers included.'
	),
	box(
		'api',
		CX - 90,
		196,
		180,
		50,
		'NestJS API',
		'Better Auth + OIDC',
		3,
		"Better Auth runs here as the OpenID Provider. It doesn't accept traffic that arrives any other way."
	),
	box(
		'cache',
		CX - 80,
		296,
		160,
		58,
		'Cache and queues',
		undefined,
		4,
		'Cache and the queues the workers read from, so slow work leaves the request path.',
		true
	),
	box(
		'workers',
		CX - 95,
		398,
		190,
		52,
		'Workers',
		'email, webhooks, sync',
		5,
		'Email, webhook delivery, sync and maintenance, in the background.'
	),
	box(
		'database',
		40,
		486,
		140,
		60,
		'Database',
		undefined,
		6,
		'Users, memberships and the role catalog. Events are written in the same transaction as the change.',
		true
	),
	box(
		'clients',
		330,
		494,
		150,
		44,
		'Client systems',
		undefined,
		7,
		'The 12+ projects that sign in here. They get signed webhooks and back-channel logout.'
	),
];

const edge = (
	from: string,
	to: string,
	layer: SketchEdge['layer']
): SketchEdge => ({ from, to, layer });

const edges: SketchEdge[] = [
	edge(
		'browser',
		'portal',
		sketchArrow({ from: { x: CX, y: 58 }, to: { x: CX, y: 92 }, seed: 21 })
	),
	edge(
		'portal',
		'api',
		sketchArrow({
			from: { x: CX, y: 150 },
			to: { x: CX, y: 192 },
			seed: 22,
			label: 'auth routes',
			labelOffset: { x: 44, y: 4 },
		})
	),
	edge(
		'api',
		'cache',
		sketchArrow({
			from: { x: CX, y: 250 },
			to: { x: CX, y: 292 },
			seed: 23,
		})
	),
	edge(
		'cache',
		'workers',
		sketchArrow({
			from: { x: CX, y: 358 },
			to: { x: CX, y: 394 },
			seed: 24,
		})
	),
	edge(
		'api',
		'database',
		sketchArrow({
			from: { x: CX - 94, y: 228 },
			to: { x: 96, y: 482 },
			seed: 25,
			bend: 34,
		})
	),
	edge(
		'workers',
		'database',
		sketchArrow({
			from: { x: CX - 60, y: 454 },
			to: { x: 168, y: 492 },
			seed: 26,
		})
	),
	edge(
		'workers',
		'clients',
		sketchArrow({
			from: { x: CX + 50, y: 454 },
			to: { x: 380, y: 490 },
			seed: 27,
			label: 'signed webhooks',
			labelOffset: { x: -62, y: 8 },
		})
	),
	edge(
		'api',
		'clients',
		sketchArrow({
			from: { x: CX + 94, y: 228 },
			to: { x: 440, y: 490 },
			seed: 28,
			bend: -40,
			label: 'back-channel logout',
			labelOffset: { x: 4, y: -10 },
		})
	),
];

/** The pieces of Rockfeller Accounts behind one origin: tap one. */
export const Architecture = () => (
	<SketchFigure caption="Rockfeller Accounts architecture, with the portal in front of the API, database, cache and workers">
		<SketchTap
			edges={edges}
			height={HEIGHT}
			label="Architecture: browser, Next.js portal, NestJS API, cache and queues, workers, database and client systems"
			nodes={nodes}
			prompt="Tap a box."
			width={WIDTH}
		/>
	</SketchFigure>
);
