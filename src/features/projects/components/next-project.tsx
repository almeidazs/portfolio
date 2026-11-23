import { NextUp } from '@/components/next-up';
import type { NextProjectProps } from '@/types/project';

export const NextProject = ({ project }: NextProjectProps) => (
	<NextUp
		href={`/projects/${project.slug}`}
		label="Next project"
		title={project.name}
	/>
);
