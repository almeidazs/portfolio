import { THEME_COLOR } from '@/shared/head-script';
import { signatureLetters } from '@/shared/signature';
import type { IconMarkProps } from '@/types/seo';

// The "a" of the signature, framed square around its bounding box
// (x 7.6–48.3, y 62.6–99.1 in signature units) with some air.
const [LETTER] = signatureLetters;
const VIEWBOX = '-1.6 51.3 59 59';
const INK = '#f2f2f2';

/** Favicon artwork for `next/og`: the signature's "a" on the graphite ground. */
export const IconMark = ({ radius }: IconMarkProps) => (
	<div
		style={{
			alignItems: 'center',
			background: THEME_COLOR,
			borderRadius: radius,
			display: 'flex',
			height: '100%',
			justifyContent: 'center',
			width: '100%',
		}}
	>
		<svg height="100%" viewBox={VIEWBOX} width="100%">
			<path d={LETTER} fill={INK} stroke={INK} strokeWidth={0.8} />
		</svg>
	</div>
);
