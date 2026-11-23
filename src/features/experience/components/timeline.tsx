import { formatMonth } from '@/shared/format';
import { toParagraphs } from '@/shared/paragraphs';
import type { TimelineItemProps, TimelineProps } from '@/types/experience';

import { buildTimeline } from '../lib/timeline';
import { InlineCodeText } from './inline-code-text';

const TimelineItem = ({ entry }: TimelineItemProps) => {
	const { chapter } = entry;
	return (
		<li className="timeline-item" id={entry.id}>
			{/* The rail and its marker are drawn by hand and trace in on scroll. */}
			<span aria-hidden className="timeline-rail">
				<svg className="sketch timeline-marker" viewBox="0 0 16 16">
					<path
						className="sketch-stroke"
						d={entry.marker}
						pathLength={1}
					/>
				</svg>
				{entry.last ? null : (
					<svg
						className="sketch timeline-line"
						preserveAspectRatio="none"
						viewBox="0 0 10 100"
					>
						<path
							className="sketch-stroke sketch-muted"
							d={entry.rail}
							pathLength={1}
						/>
					</svg>
				)}
			</span>
			<div className="pb-12">
				{chapter.at ? (
					<time
						className="text-label text-muted font-mono tracking-[0.08em] uppercase"
						dateTime={chapter.at}
					>
						{formatMonth(chapter.at)}
					</time>
				) : null}
				<h2 className="text-strong mt-1 text-[1.1875rem] leading-7 font-semibold tracking-[-0.01em] text-balance">
					<a className="timeline-anchor" href={`#${entry.id}`}>
						{chapter.title}
					</a>
				</h2>
				<div className="mt-2 flex flex-col gap-3 text-[0.9375rem] leading-[1.7]">
					{toParagraphs(chapter.description).map((paragraph) => (
						<p className="text-pretty" key={paragraph}>
							<InlineCodeText text={paragraph} />
						</p>
					))}
				</div>
				{chapter.tech.length > 0 ? (
					<p className="text-muted mt-3 font-mono text-[0.75rem] leading-[1.125rem]">
						<span className="sr-only">Built with: </span>
						{chapter.tech.join(' · ')}
					</p>
				) : null}
			</div>
		</li>
	);
};

/** A company's chapters, oldest first, on a hand-drawn rail. */
export const Timeline = ({ company }: TimelineProps) => (
	<ol aria-label={`${company.company}, chapter by chapter`} className="mt-4">
		{buildTimeline(company).map((entry) => (
			<TimelineItem entry={entry} key={entry.id} />
		))}
	</ol>
);
