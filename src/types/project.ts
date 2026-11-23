import type { MdxLoader } from './mdx';

export interface ProjectLinks {
	live?: string;
	repo?: string;
}

/** Live GitHub star count, with the last known value as a fallback. */
export interface ProjectStars {
	/** `owner/name` */
	repo: string;
	fallback: number;
}

export type ProjectStatus = 'Open source' | 'Sold';

/** A project as authored in `content/projects/index.ts`. */
export interface ProjectData {
	slug: string;
	name: string;
	summary: string;
	year: number;
	/** What I was on it, shown in the case study header. */
	role: string;
	status: ProjectStatus;
	stack: string[];
	links: ProjectLinks;
	featured: boolean;
	stars?: ProjectStars;
	/** Matching company in `content/experience.ts`, when there is one. */
	experience?: string;
}

export type ProjectInput = Pick<
	ProjectData,
	'name' | 'role' | 'slug' | 'status' | 'summary' | 'year'
> &
	Partial<
		Pick<
			ProjectData,
			'experience' | 'featured' | 'links' | 'stack' | 'stars'
		>
	>;

export interface Project extends ProjectData {
	/** True when `content/projects/<slug>.mdx` is registered. */
	hasCaseStudy: boolean;
}

/** A project ready to list: its star count already resolved. */
export interface WorkItem {
	project: Project;
	stars?: number;
}

/** `content/projects/index.ts`: slug → lazy case study import. */
export type CaseStudyRegistry = Record<string, MdxLoader>;

/** The part of GitHub's repository response we read. */
export interface GitHubRepoResponse {
	stargazers_count?: number;
}

export interface WorkListProps {
	items: readonly WorkItem[];
}

export interface ProjectHeaderProps {
	project: Project;
	stars?: number;
}

export type StarCountProps = ProjectStars;

export interface NextProjectProps {
	project: Project;
}
