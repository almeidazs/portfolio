import Link from 'next/link';

import type { SiteHeaderProps } from '@/types/ui';

/** Inner pages: the way back to their parent. The home has no header. */
export const SiteHeader = ({ back }: SiteHeaderProps) => (
	<header className="flex h-24 items-center">
		<Link
			className="group text-label text-muted hover:text-strong -mx-2 inline-flex items-center gap-2 rounded-md px-2 py-1.5 font-mono transition-colors duration-150"
			href={back.href as never}
		>
			<span
				aria-hidden
				className="transition-transform duration-150 group-hover:-translate-x-0.5"
			>
				←
			</span>
			{back.label}
		</Link>
	</header>
);
