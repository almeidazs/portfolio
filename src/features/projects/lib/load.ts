import 'server-only';
import { caseStudies, projects as rawProjects } from '@content/projects';
import type { MDXContent } from 'mdx/types';

import type { Project, WorkItem } from '@/types/project';

import { projectSchema } from '../schema';
import { getStarCount } from './stars';

const caseStudyLoaders = new Map(Object.entries(caseStudies));

// Parsed once at module scope: the data is static, so invalid content fails
// the build instead of a request.
const projects: readonly Project[] = projectSchema
	.array()
	.parse(rawProjects)
	.map((project) => ({
		...project,
		hasCaseStudy: caseStudyLoaders.has(project.slug),
	}))
	.toSorted((a, b) => b.year - a.year);

export const getProjects = (): readonly Project[] => projects;

export const getFeaturedProjects = (): readonly Project[] =>
	projects.filter((project) => project.featured);

export const getStars = (project: Project): Promise<number | undefined> =>
	project.stars ? getStarCount(project.stars) : Promise.resolve(undefined);

const withStars = (list: readonly Project[]): Promise<WorkItem[]> =>
	Promise.all(
		list.map(async (project) => ({
			project,
			stars: await getStars(project),
		}))
	);

/** Featured projects with their live star counts resolved. */
export const getFeaturedWork = (): Promise<WorkItem[]> =>
	withStars(getFeaturedProjects());

/** Every project with its live star count resolved. */
export const getWork = (): Promise<WorkItem[]> => withStars(projects);

/** The case study after this one, wrapping around to the first. */
export const getNextCaseStudy = (slug: string): Project | undefined => {
	const studies = projects.filter((project) => project.hasCaseStudy);
	const index = studies.findIndex((project) => project.slug === slug);
	return index === -1 ? undefined : studies[(index + 1) % studies.length];
};

export const getProject = (slug: string): Project | undefined =>
	projects.find((project) => project.slug === slug);

export const getCaseStudyParams = (): { slug: string }[] =>
	projects
		.filter((project) => project.hasCaseStudy)
		.map((project) => ({ slug: project.slug }));

export const getCaseStudyContent = async (
	slug: string
): Promise<MDXContent | undefined> => {
	const load = caseStudyLoaders.get(slug);
	if (!load) {
		return;
	}
	const mod = await load();
	return mod.default;
};
