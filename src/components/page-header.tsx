import type { PageHeaderProps } from '@/types/ui';

/** Title block for inner pages: big heading, a muted line, optional extras. */
export const PageHeader = ({
	title,
	description,
	children,
}: PageHeaderProps) => (
	<header className="pt-10 pb-12 sm:pt-16">
		<h1 className="text-display text-strong font-semibold tracking-[-0.035em] text-pretty">
			{title}
		</h1>
		{description ? (
			<p className="text-muted mt-4 max-w-[52ch] text-pretty">
				{description}
			</p>
		) : null}
		{children ? <div className="mt-6">{children}</div> : null}
	</header>
);
