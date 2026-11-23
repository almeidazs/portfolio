import { signatureLetters, signatureViewBox } from '@/shared/signature';
import { cn } from '@/shared/utils';
import type { SignatureProps } from '@/types/ui';

/** The handwritten "almeidazs", as outlines (no font is loaded). */
export const Signature = ({ className }: SignatureProps) => (
	<svg
		aria-label="almeidazs"
		className={cn('signature', className)}
		role="img"
		viewBox={signatureViewBox}
	>
		{signatureLetters.map((d) => (
			<path d={d} key={d} />
		))}
	</svg>
);
