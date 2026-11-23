import type { Project } from '@/types/project';

/** Where a project row links to: its case study first, then live, then source. */
export const projectHref = (
	project: Project
): { href: string; external: boolean } | undefined => {
	if (project.hasCaseStudy) {
		return { href: `/projects/${project.slug}`, external: false };
	}
	const external = project.links.live ?? project.links.repo;
	return external ? { href: external, external: true } : undefined;
};
