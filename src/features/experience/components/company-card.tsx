import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';

import { formatMonthRange } from '@/shared/format';
import type { CompanyCardProps } from '@/types/experience';

/** One company on /experience: the whole block opens its story. */
export const CompanyCard = ({ company }: CompanyCardProps) => (
	<Link className="company-card group" href={`/experience/${company.slug}`}>
		<span className="flex items-baseline justify-between gap-4">
			<span className="text-strong text-[1.25rem] leading-7 font-semibold tracking-[-0.015em]">
				{company.company}
			</span>
			<span className="text-label text-muted shrink-0 font-mono tabular-nums">
				{formatMonthRange(company.start, company.end)}
			</span>
		</span>
		<span className="text-muted mt-0.5 block">
			{company.role}
			{company.location ? ` · ${company.location}` : null}
		</span>
		<span className="mt-3 block">{company.summary}</span>
		<span className="text-label text-muted group-hover:text-strong mt-4 inline-flex items-center gap-1.5 font-mono transition-colors duration-150">
			Read the story · {company.chapters.length} chapters
			<ArrowRightIcon
				aria-hidden
				className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
			/>
		</span>
	</Link>
);
