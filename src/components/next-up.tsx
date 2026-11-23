import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';

import type { NextUpProps } from '@/types/ui';

/**
 * The closing link of a detail page, one quiet line: "Next company ·
 * AbacatePay →". The whole line is the link.
 */
export const NextUp = ({ label, href, title }: NextUpProps) => (
	<div className="border-divider mt-16 border-t pt-3">
		<Link className="next-up group" href={href as never}>
			<span className="text-label text-muted font-mono">{label}</span>
			<span className="text-small text-strong flex items-center gap-1.5 font-medium">
				{title}
				<ArrowRightIcon
					aria-hidden
					className="text-muted group-hover:text-strong size-3.5 transition-[transform,color] duration-150 group-hover:translate-x-0.5"
				/>
			</span>
		</Link>
	</div>
);
