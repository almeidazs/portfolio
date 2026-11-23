import { StarIcon } from 'lucide-react';

import { IndexRow } from '@/components/index-row';
import type { WorkListProps } from '@/types/project';

import { projectHref } from '../lib/href';

const starFormat = new Intl.NumberFormat('en-US', { notation: 'compact' });

/** Selected work on the home: name, one line, and a star count or the year. */
export const WorkList = ({ items }: WorkListProps) =>
	items.map(({ project, stars }) => {
		const target = projectHref(project);
		return (
			<IndexRow
				description={project.summary}
				external={target?.external}
				href={target?.href}
				key={project.slug}
				meta={
					stars === undefined ? (
						project.year
					) : (
						<>
							<StarIcon
								aria-hidden
								className="size-3 fill-current"
							/>
							<span className="sr-only">GitHub stars:</span>
							{starFormat.format(stars)}
						</>
					)
				}
				title={project.name}
			/>
		);
	});
