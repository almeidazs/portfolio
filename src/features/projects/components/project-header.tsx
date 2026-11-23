import { PageHeader } from '@/components/page-header';
import { ScribbleLink } from '@/components/scribble-link';
import type { ProjectHeaderProps } from '@/types/project';

const starFormat = new Intl.NumberFormat('en-US');

/** Case study title plus a strip of facts: role, year, status, links. */
export const ProjectHeader = ({ project, stars }: ProjectHeaderProps) => (
	<PageHeader description={project.summary} title={project.name}>
		<dl className="border-divider grid grid-cols-2 gap-x-9 gap-y-4 border-y py-4 sm:flex sm:flex-wrap">
			<div>
				<dt className="meta-label">Role</dt>
				<dd className="meta-value">{project.role}</dd>
			</div>
			<div>
				<dt className="meta-label">Year</dt>
				<dd className="meta-value tabular-nums">{project.year}</dd>
			</div>
			<div>
				<dt className="meta-label">Status</dt>
				<dd className="meta-value">
					{project.status}
					{stars === undefined ? null : (
						<span className="tabular-nums">
							{' '}
							· ★ {starFormat.format(stars)}
						</span>
					)}
				</dd>
			</div>
			{project.links.live || project.links.repo ? (
				<div>
					<dt className="meta-label">Links</dt>
					<dd className="meta-value flex gap-4">
						{project.links.live ? (
							<ScribbleLink href={project.links.live}>
								Site
							</ScribbleLink>
						) : null}
						{project.links.repo ? (
							<ScribbleLink href={project.links.repo}>
								Source
							</ScribbleLink>
						) : null}
					</dd>
				</div>
			) : null}
		</dl>
	</PageHeader>
);
