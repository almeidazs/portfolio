import { SketchFigure } from '@/components/sketch/sketch-figure';
import { SketchSteps } from '@/components/sketch/sketch-steps';
import {
	mergeLayers,
	sketchArrow,
	sketchBox,
	sketchGuide,
	sketchSelfArrow,
} from '@/shared/sketch';
import type { SketchLayer, SketchStep } from '@/types/sketch';

const WIDTH = 528;
const TOP = 92;
const ROW = 40;
const columns = { browser: 62, system: 252, accounts: 436 } as const;

const heads: [keyof typeof columns, string, number][] = [
	['browser', 'Browser', 110],
	['system', 'Your system', 130],
	['accounts', 'Rockfeller Accounts', 176],
];

// [from, to, short label on the arrow, note under the drawing]
const flow: [keyof typeof columns, keyof typeof columns, string, string][] = [
	[
		'browser',
		'system',
		'opens a protected page',
		'Someone opens a page the system protects.',
	],
	[
		'system',
		'system',
		'state, nonce, verifier',
		'The system generates state, nonce and the PKCE code_verifier.',
	],
	[
		'system',
		'browser',
		'redirect + code_challenge',
		'It redirects to /authorize with the code_challenge.',
	],
	[
		'browser',
		'accounts',
		'/authorize',
		'The browser asks Rockfeller Accounts to authorize.',
	],
	[
		'accounts',
		'accounts',
		'central session?',
		'Is there a central session? If not, the person signs in.',
	],
	[
		'accounts',
		'accounts',
		'access policy',
		"The system's access policy decides whether this person may enter.",
	],
	[
		'accounts',
		'browser',
		'redirect back with code',
		'Rockfeller Accounts redirects back with a one-time code.',
	],
	[
		'browser',
		'system',
		'/callback?code=…',
		'The browser lands on the system callback with the code.',
	],
	[
		'system',
		'accounts',
		'/token + code_verifier',
		'The system trades code + code_verifier for tokens.',
	],
	[
		'accounts',
		'system',
		'id, access, refresh tokens',
		'It gets the id_token, access_token and refresh_token.',
	],
	[
		'system',
		'system',
		'check sig, iss, aud, nonce',
		'The system validates signature, iss, aud and nonce.',
	],
	[
		'system',
		'browser',
		'local session',
		'And creates its own local session. Done.',
	],
];

const HEIGHT = TOP + flow.length * ROW + 16;

const base: SketchLayer = mergeLayers(
	...heads.map(([column, label, width], index) =>
		sketchBox({
			x: columns[column] - width / 2,
			y: 14,
			w: width,
			h: 36,
			label,
			seed: 10 + index,
		})
	),
	...heads.map(([column]) =>
		sketchGuide(
			{ x: columns[column], y: 58 },
			{ x: columns[column], y: HEIGHT - 8 }
		)
	)
);

const steps: SketchStep[] = flow.map(([from, to, label, note], index) => {
	const y = TOP + index * ROW;
	const seed = 100 + index * 3;
	if (from === to) {
		return {
			note,
			layer: sketchSelfArrow({
				at: { x: columns[from], y },
				seed,
				label,
				labelSide: from === 'accounts' ? 'left' : 'right',
			}),
		};
	}
	const direction = columns[to] > columns[from] ? 1 : -1;
	return {
		note,
		layer: sketchArrow({
			from: { x: columns[from] + direction * 4, y },
			to: { x: columns[to] - direction * 4, y },
			seed,
			label,
		}),
	};
});

/** Authorization Code with PKCE, one message at a time. */
export const AuthFlow = () => (
	<SketchFigure caption="Authorization Code flow with PKCE between the browser, the system and Rockfeller Accounts">
		<SketchSteps
			base={base}
			height={HEIGHT}
			label="Authorization Code flow with PKCE, drawn as a sequence of messages"
			steps={steps}
			width={WIDTH}
		/>
	</SketchFigure>
);
