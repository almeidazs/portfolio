import 'react';

declare module 'react' {
	interface CSSProperties {
		// Allow CSS custom properties (`--i`) in `style` without casts.
		// Interface merging needs an index signature; a Record cannot merge.
		// oxlint-disable-next-line typescript/consistent-indexed-object-style
		[key: `--${string}`]: number | string | undefined;
	}
}
