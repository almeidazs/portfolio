import type { SectionProps } from '@/types/ui';

export const Section = ({ label, id, action, children }: SectionProps) => {
	const headingId = id ? `${id}-heading` : undefined;
	return (
		<section aria-labelledby={headingId} id={id}>
			<h2
				className="text-label text-muted font-mono tracking-[0.08em] uppercase"
				id={headingId}
			>
				{label}
			</h2>
			<div className="divide-divider border-divider mt-3 divide-y border-y">
				{children}
			</div>
			{action ? <div className="mt-3">{action}</div> : null}
		</section>
	);
};
