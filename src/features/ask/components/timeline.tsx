import { ScribbleLink } from '@/components/scribble-link';
import type { TimelineProps } from '@/types/ask';

/** "2026 - now" reads better with an en dash. */
const dashed = (period: string): string => period.replace(' - ', ' – ');

/** Roles in order, newest first: a rail of dots, the current one filled. */
export const Timeline = ({ entries }: TimelineProps) => (
	<ol className="border-divider mb-1 flex flex-col gap-5 border-t pt-5">
		{entries.map((entry, index) => (
			<li
				className="relative pl-6"
				key={`${entry.company}:${entry.period}`}
			>
				{index < entries.length - 1 ? (
					<span
						aria-hidden
						className="bg-divider absolute top-[1.15rem] -bottom-5 left-[3.5px] w-px"
					/>
				) : null}
				<span
					aria-hidden
					className={
						index === 0
							? 'bg-strong absolute top-[0.55rem] left-0 size-2 rounded-full'
							: 'bg-surface absolute top-[0.55rem] left-0 size-2 rounded-full shadow-[inset_0_0_0_1.5px_var(--color-muted)]'
					}
				/>
				<div className="flex items-baseline justify-between gap-4">
					<p className="text-text">
						<span className="text-strong font-medium">
							{entry.role}
						</span>
						<span className="text-muted"> at </span>
						{entry.href ? (
							<ScribbleLink href={entry.href}>
								{entry.company}
							</ScribbleLink>
						) : (
							<span className="text-strong">{entry.company}</span>
						)}
					</p>
					{entry.period ? (
						<span className="text-muted shrink-0 font-mono text-[0.75rem]">
							{dashed(entry.period)}
						</span>
					) : null}
				</div>
				{entry.summary ? (
					<p className="text-muted text-small mt-0.5">
						{entry.summary}
					</p>
				) : null}
			</li>
		))}
	</ol>
);
