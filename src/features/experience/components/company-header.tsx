import { PageHeader } from '@/components/page-header';
import { ScribbleLink } from '@/components/scribble-link';
import { formatMonthRange } from '@/shared/format';
import type { CompanyHeaderProps } from '@/types/experience';

/** Company name, its one-line story and a strip of facts. */
export const CompanyHeader = ({ company, caseStudy }: CompanyHeaderProps) => (
	<PageHeader description={company.summary} title={company.company}>
		<dl className="border-divider grid grid-cols-2 gap-x-9 gap-y-4 border-y py-4 sm:flex sm:flex-wrap">
			<div>
				<dt className="meta-label">Role</dt>
				<dd className="meta-value">{company.role}</dd>
			</div>
			<div>
				<dt className="meta-label">When</dt>
				<dd className="meta-value tabular-nums">
					{formatMonthRange(company.start, company.end)}
				</dd>
			</div>
			{company.location ? (
				<div>
					<dt className="meta-label">Where</dt>
					<dd className="meta-value">{company.location}</dd>
				</div>
			) : null}
			{company.href || caseStudy ? (
				<div>
					<dt className="meta-label">Links</dt>
					<dd className="meta-value flex gap-4">
						{company.href ? (
							<ScribbleLink href={company.href}>
								Site
							</ScribbleLink>
						) : null}
						{caseStudy ? (
							<ScribbleLink href={caseStudy.href}>
								Case study
							</ScribbleLink>
						) : null}
					</dd>
				</div>
			) : null}
		</dl>
	</PageHeader>
);
