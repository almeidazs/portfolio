import Link from 'next/link';

import type { IndexRowProps } from '@/types/ui';

const Body = ({ title, description, meta }: IndexRowProps) => (
	<>
		<span className="flex items-baseline justify-between gap-4">
			<span className="text-strong font-medium">{title}</span>
			{meta ? (
				<span className="text-label text-muted flex shrink-0 items-center gap-1 font-mono tabular-nums">
					{meta}
				</span>
			) : null}
		</span>
		{description ? (
			<span className="text-muted mt-0.5 block text-[0.9375rem] leading-[1.375rem]">
				{description}
			</span>
		) : null}
	</>
);

// The row bleeds 12px each side so the hover tint has room, while the
// wrapper keeps dividers aligned with the column.
const rowClass =
	'-mx-3 block rounded-md px-3 py-3 transition-colors duration-150';

/** One row of a list on the home and index pages. Borderless: hover tints. */
export const IndexRow = (props: IndexRowProps) => {
	const { href, external } = props;
	if (!href) {
		return (
			<div>
				<div className={rowClass}>
					<Body {...props} />
				</div>
			</div>
		);
	}
	if (external) {
		return (
			<div>
				<a
					className={`${rowClass} hover:bg-tint-hover`}
					href={href}
					rel="noopener noreferrer"
					target="_blank"
				>
					<Body {...props} />
				</a>
			</div>
		);
	}
	return (
		<div>
			<Link
				className={`${rowClass} hover:bg-tint-hover`}
				href={href as never}
			>
				<Body {...props} />
			</Link>
		</div>
	);
};
