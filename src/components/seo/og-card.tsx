import { THEME_COLOR } from '@/shared/head-script';
import { site } from '@/shared/site';
import type { OgCardProps } from '@/types/seo';

// The site's graphite palette (OG images can't read CSS variables).
const ink = '#f2f2f2';
const muted = '#a1a1a1';
const rule = '#3a3a3a';

/**
 * Open Graph card rendered by `next/og` (Satori), so it only uses inline
 * styles and flexbox. `next/og` ships Geist as its default font.
 */
export const OgCard = ({ title, eyebrow = site.name }: OgCardProps) => (
	<div
		style={{
			background: THEME_COLOR,
			color: ink,
			display: 'flex',
			flexDirection: 'column',
			height: '100%',
			justifyContent: 'space-between',
			padding: 80,
			width: '100%',
		}}
	>
		<div
			style={{
				alignItems: 'center',
				display: 'flex',
				fontSize: 30,
				gap: 16,
			}}
		>
			<span style={{ color: muted }}>{eyebrow}</span>
		</div>
		<div
			style={{
				fontSize: title.length > 40 ? 64 : 84,
				fontWeight: 600,
				letterSpacing: '-0.04em',
				lineHeight: 1.05,
				maxWidth: 980,
			}}
		>
			{title}
		</div>
		<div
			style={{
				borderTop: `2px solid ${rule}`,
				color: muted,
				display: 'flex',
				fontSize: 28,
				justifyContent: 'space-between',
				paddingTop: 28,
			}}
		>
			<span>{site.author.name}</span>
			<span>{new URL(site.url).host}</span>
		</div>
	</div>
);
